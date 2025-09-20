// lib/validators/index.ts

import { z } from 'zod';

// Schéma de validation pour le formulaire de connexion
export const signInSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse email valide." }),
  password: z.string().min(1, { message: "Le mot de passe ne peut pas être vide." }),
});

// Schéma de validation pour la création d'un article
export const articleSchema = z.object({
  title: z.string().min(10, { message: "Le titre doit contenir au moins 10 caractères." }).max(150, { message: "Le titre ne peut pas dépasser 150 caractères." }),
  content: z.string().min(100, { message: "Le contenu de l'article est trop court." }),
  status: z.enum(['draft', 'published', 'archived']),
  is_premium: z.boolean().default(false),
});

// Schéma pour le formulaire de contact
export const contactFormSchema = z.object({
    name: z.string().min(2, "Le nom est requis."),
    email: z.string().email("L'adresse email est invalide."),
    message: z.string().min(10, "Le message doit contenir au moins 10 caractères."),
});