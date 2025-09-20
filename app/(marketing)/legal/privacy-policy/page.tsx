// dirham-ma/app/(marketing)/legal/privacy-policy/page.tsx
export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto px-4 py-12 prose">
            <h1>Politique de Confidentialité</h1><p>Date d'entrée en vigueur : 21 Mai 2024</p>
            <h2>1. Collecte des informations</h2><p>Nous collectons des informations lorsque vous vous inscrivez sur notre site...</p>
            {/* ... More legal text ... */}
        </div>
    );
}

// dirham-ma/app/(marketing)/legal/terms-of-service/page.tsx
export default function TermsPage() {
    return (
        <div className="container mx-auto px-4 py-12 prose">
            <h1>Conditions d'Utilisation</h1>
            <h2>1. Acceptation des conditions</h2><p>En accédant et en utilisant Dirham.ma, vous acceptez d'être lié par ces conditions...</p>
            {/* ... More legal text ... */}
        </div>
    );
}