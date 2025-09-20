// dirham-ma/app/layout.tsx

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
// Importer les styles globaux supplémentaires que vous pourriez avoir

// Configuration de la police Inter de Google Fonts
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter', // Utilisation comme variable CSS
});

// Métadonnées par défaut pour le site (SEO)
export const metadata: Metadata = {
  title: {
    default: 'Dirham.ma - L\'Écosystème Économique Maroc-Émirats',
    template: '%s | Dirham.ma',
  },
  description: 'Votre plateforme de référence pour l\'intelligence économique, les opportunités de carrière et les connexions d\'affaires entre le Maroc et les EAU.',
  icons: {
    icon: '/icons/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  // ... autres métadonnées globales comme les balises Open Graph, Twitter Cards, etc.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans antialiased">
        {/*
          Ici, vous pourriez envelopper `children` avec des fournisseurs de contexte global,
          par exemple :
          <AuthProvider>
            <ThemeProvider>
              {children}
            </ThemeProvider>
          </AuthProvider>
          Pour l'instant, nous le gardons simple.
        */}
        {children}
      </body>
    </html>
  );
}