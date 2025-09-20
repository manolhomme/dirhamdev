// services/billingService.ts

import { createServerClient } from '@/lib/supabase/server';
import { stripe } from '@/lib/stripe';
import { SITE_URL } from '@/lib/constants';

export const billingService = {
  /**
   * Récupère l'état de l'abonnement de l'utilisateur connecté.
   */
  async getUserSubscription(userId: string) {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('user_subscriptions')
      .select('*, subscription_plans(*)')
      .eq('user_id', userId)
      .in('status', ['trialing', 'active'])
      .single();

    if (error) {
      // Pas d'abonnement actif, ce n'est pas une erreur.
      return null;
    }
    return data;
  },

  /**
   * Crée une session de checkout Stripe pour un utilisateur et un plan.
   */
  async createCheckoutSession(userId: string, userEmail: string, priceId: string) {
    // La logique pour récupérer/créer un client Stripe serait ici.
    const customerId = '...'; // getOrCreateStripeCustomer(userId, userEmail);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${SITE_URL}/dashboard/settings/subscription?success=true`,
      cancel_url: `${SITE_URL}/dashboard/settings/subscription?canceled=true`,
    });

    return { sessionId: session.id, url: session.url };
  },
};