// dirham-ma/app/api/auth/[...nextauth]/route.ts

import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { Pool } from 'pg';
import { PgAdapter } from '@auth/pg-adapter';
import * as bcrypt from 'bcrypt';
import { User } from 'next-auth';

// Configuration de la connexion à la base de données PostgreSQL
// Ces variables doivent être dans votre fichier .env.local
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const authOptions: NextAuthOptions = {
  // Utilise l'adaptateur PostgreSQL pour stocker les sessions, utilisateurs, etc.
  // Note : Cela nécessite les tables `users`, `accounts`, `sessions` que NextAuth crée.
  // Notre table `users` personnalisée est gérée séparément dans la logique d'autorisation.
  adapter: PgAdapter(pool),

  // Définition des fournisseurs d'authentification
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials.password) {
          throw new Error('Email et mot de passe requis.');
        }

        const client = await pool.connect();
        try {
          // Rechercher l'utilisateur dans notre table `users` personnalisée
          const { rows } = await client.query(
            'SELECT id, email, hashed_password, role FROM public.users WHERE email = $1',
            [credentials.email.toLowerCase()]
          );
          
          const user = rows[0];

          if (!user || !user.hashed_password) {
            console.error("Aucun utilisateur trouvé ou mot de passe manquant pour:", credentials.email);
            return null; // NextAuth gérera l'erreur
          }

          // Comparer le mot de passe fourni avec le hash stocké
          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.hashed_password
          );

          if (!isPasswordValid) {
            console.warn("Tentative de connexion échouée (mot de passe invalide) pour:", credentials.email);
            return null;
          }
          
          console.log("Connexion réussie pour:", user.email);
          
          // Mise à jour de la dernière date de connexion (asynchrone, ne bloque pas la réponse)
          client.query('UPDATE public.users SET last_login_at = NOW() WHERE id = $1', [user.id]);
          
          // Retourner l'objet utilisateur que NextAuth utilisera pour créer la session
          return {
            id: user.id,
            email: user.email,
            role: user.role, // Rôle personnalisé
          };
        } catch (error) {
          console.error('Erreur lors de l\'autorisation :', error);
          return null;
        } finally {
          client.release();
        }
      }
    })
    // ... Vous pourriez ajouter d'autres fournisseurs ici (Google, LinkedIn, etc.)
  ],

  // Configuration des pages
  pages: {
    signIn: '/sign-in',
    // signOut: '/auth/signout',
    // error: '/auth/error', // Page pour afficher les erreurs
    // verifyRequest: '/auth/verify-request', // Pour la connexion par email "magique"
    // newUser: '/sign-up' // Rediriger les nouveaux utilisateurs ici
  },

  // Stratégie de session
  session: {
    strategy: 'jwt', // Utilisation de JSON Web Tokens pour la gestion de session
  },

  // Callbacks pour enrichir le token et la session avec des données personnalisées
  callbacks: {
    // Le token JWT est enrichi avec le rôle de l'utilisateur lors de la connexion
    async jwt({ token, user }) {
      if (user) {
        // Le type 'User' de NextAuth n'inclut pas 'role', nous devons le caster
        token.role = (user as any).role;
      }
      return token;
    },
    // La session client est enrichie avec les données du token
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.sub; // l'ID de l'utilisateur est dans `token.sub`
      }
      return session;
    },
  },

  // Secrets et configuration de sécurité
  secret: process.env.NEXTAUTH_SECRET, // DOIT être défini dans .env.local

  // Activer le mode debug en développement
  debug: process.env.NODE_ENV === 'development',
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };