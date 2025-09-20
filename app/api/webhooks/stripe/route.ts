// dirham-ma/app/api/webhooks/stripe/route.ts

import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { Pool } from 'pg';

// Initialisation de Stripe et de la connexion DB
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const pool = new Pool({ /* ... vos identifiants DB ... */ });
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

// =================================================================================
// FONCTIONS HELPER POUR INTERAGIR AVEC LA DB
// =================================================================================

// Gère la création ou la mise à jour d'un abonnement dans votre DB
const manageSubscriptionStatusChange = async (subscriptionId: string, customerId: string, createAction = false) => {
    const client = await pool.connect();
    try {
        // Récupérer les détails de l'abonnement depuis Stripe
        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        // Récupérer l'ID utilisateur à partir de l'ID client Stripe
        const { rows } = await client.query('SELECT id FROM public.users WHERE stripe_customer_id = $1', [customerId]);
        const userId = rows[0]?.id;

        if (!userId) throw new Error('Utilisateur non trouvé pour ce customer_id Stripe.');

        const planResult = await client.query('SELECT id FROM public.subscription_plans WHERE stripe_price_id = $1', [subscription.items.data[0].price.id]);
        const planId = planResult.rows[0]?.id;

        if (!planId) throw new Error('Plan non trouvé pour ce price_id Stripe.');

        const subscriptionData = {
            userId: userId,
            planId: planId,
            stripeSubscriptionId: subscription.id,
            status: subscription.status,
            currentPeriodEnd: new Date(subscription.current_period_end * 1000),
        };

        // Mettre à jour ou insérer l'abonnement dans votre table `user_subscriptions`
        await client.query(
            `INSERT INTO public.user_subscriptions (user_id, plan_id, stripe_subscription_id, status, current_period_end)
             VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (user_id) DO UPDATE SET
             plan_id = EXCLUDED.plan_id,
             stripe_subscription_id = EXCLUDED.stripe_subscription_id,
             status = EXCLUDED.status,
             current_period_end = EXCLUDED.current_period_end;`,
            [subscriptionData.userId, subscriptionData.planId, subscriptionData.stripeSubscriptionId, subscriptionData.status, subscriptionData.currentPeriodEnd]
        );

        console.log(`Abonnement ${createAction ? 'créé' : 'mis à jour'} pour l'utilisateur ${userId}`);

    } catch (error) {
        console.error('Erreur lors de la gestion de l\'abonnement:', error);
        throw error;
    } finally {
        client.release();
    }
};


// =================================================================================
// HANDLER DU WEBHOOK
// =================================================================================

export async function POST(req: Request) {
    const body = await req.text();
    const signature = headers().get('Stripe-Signature') as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(body, signature, stripeWebhookSecret);
    } catch (err: any) {
        console.error(`❌ Erreur de validation du webhook Stripe: ${err.message}`);
        return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
    }

    const session = event.data.object as Stripe.Checkout.Session;

    // Gérer les différents types d'événements
    switch (event.type) {
        case 'checkout.session.completed':
            console.log('✅ checkout.session.completed reçu');
            const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
            await manageSubscriptionStatusChange(subscription.id, session.customer as string, true);
            break;

        case 'invoice.payment_succeeded':
            console.log('✅ invoice.payment_succeeded reçu');
            const subscriptionId = session.subscription as string;
            await manageSubscriptionStatusChange(subscriptionId, session.customer as string);
            break;
            
        case 'customer.subscription.deleted':
        case 'customer.subscription.updated':
            console.log(`✅ ${event.type} reçu`);
            const sub = event.data.object as Stripe.Subscription;
            await manageSubscriptionStatusChange(sub.id, sub.customer as string);
            break;

        default:
            console.log(`🤷‍♀️ Événement Stripe non géré: ${event.type}`);
    }

    return NextResponse.json({ received: true });
}