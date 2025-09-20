// dirham-ma/app/(dashboard)/settings/page.tsx

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SettingsTabs = () => { /* ... Collez le code du composant SettingsTabs ici ... */ };

export default function AccountSettingsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Paramètres</h1>
            <SettingsTabs />
            <div className="max-w-2xl space-y-8">
                <form className="p-6 bg-white border rounded-lg">
                    <h3 className="text-lg font-semibold">Changer le mot de passe</h3>
                    <div className="mt-4 space-y-4">
                        <div>
                            <label className="block text-sm font-medium">Mot de passe actuel</label>
                            <input type="password" name="current_password" required className="mt-1 w-full rounded-md border-gray-300"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Nouveau mot de passe</label>
                            <input type="password" name="new_password" required className="mt-1 w-full rounded-md border-gray-300"/>
                        </div>
                    </div>
                    <div className="mt-6 text-right">
                        <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white">Mettre à jour</button>
                    </div>
                </form>
                <div className="p-6 bg-white border border-red-300 rounded-lg">
                    <h3 className="text-lg font-semibold text-red-700">Zone de Danger</h3>
                    <p className="mt-2 text-sm text-gray-600">La suppression de votre compte est une action irréversible. Toutes vos données seront définitivement effacées.</p>
                    <div className="mt-4 text-right">
                        <button type="button" onClick={() => alert('Action de suppression déclenchée (simulation)')} className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white">Supprimer mon compte</button>
                    </div>
                </div>
            </div>
        </div>
    );
}