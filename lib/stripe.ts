// lib/stripe.ts

import Stripe from 'stripe';

export const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY ?? '',
  {
    apiVersion: '2024-04-10',
    appInfo: {
      name: 'Dirham.ma',
      version: '0.1.0',
    },
    typescript: true,
  }
);

/**
 * Crée ou récupère un client Stripe pour un utilisateur.
 * @param {string} userId - L'UUID de l'utilisateur dans Supabase.
 * @param {string} userEmail - L'email de l'utilisateur.
 * @returns {Promise<string>} L'ID du client Stripe.
 */
export async function getOrCreateStripeCustomer(userId: string, userEmail: string): Promise<string> {
  // Ici, vous devriez d'abord vérifier dans votre DB si un `stripe_customer_id` existe déjà.
  // Pour la simulation, nous créons/récupérons directement depuis Stripe.
  
  const { data: customers } = await stripe.customers.list({
    email: userEmail,
  });

  if (customers.length > 0) {
    return customers[0].id;
  }

  const customer = await stripe.customers.create({
    email: userEmail,
    metadata: {
      supabaseUserId: userId,
    },
  });

  // Mettre à jour votre table `users` ou `profiles` avec le `customer.id`
  console.log(`Nouveau client Stripe créé: ${customer.id} pour l'utilisateur ${userId}`);

  return customer.id;
}