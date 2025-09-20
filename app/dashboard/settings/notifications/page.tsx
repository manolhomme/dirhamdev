// dirham-ma/app/(dashboard)/settings/notifications/page.tsx

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SettingsTabs = () => { /* ... Collez le code du composant SettingsTabs ici ... */ };

export default function NotificationSettingsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Paramètres</h1>
            <SettingsTabs />
            <form className="max-w-2xl p-6 bg-white border rounded-lg">
                <h3 className="text-lg font-semibold">Notifications par Email</h3>
                <fieldset className="mt-4 space-y-4">
                    <div className="relative flex items-start">
                        <div className="flex items-center h-5"><input id="newsletter" type="checkbox" defaultChecked className="h-4 w-4 text-blue-600 border-gray-300 rounded"/></div>
                        <div className="ml-3 text-sm"><label htmlFor="newsletter" className="font-medium text-gray-700">"Le Brief du Matin"</label><p className="text-gray-500">L'actualité quotidienne Maroc-EAU.</p></div>
                    </div>
                     <div className="relative flex items-start">
                        <div className="flex items-center h-5"><input id="job-alerts" type="checkbox" defaultChecked className="h-4 w-4 text-blue-600 border-gray-300 rounded"/></div>
                        <div className="ml-3 text-sm"><label htmlFor="job-alerts" className="font-medium text-gray-700">Alertes Emploi</p><p className="text-gray-500">Recevez les nouvelles offres correspondant à votre profil.</p></div>
                    </div>
                    <div className="relative flex items-start">
                        <div className="flex items-center h-5"><input id="messages" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded"/></div>
                        <div className="ml-3 text-sm"><label htmlFor="messages" className="font-medium text-gray-700">Nouveaux Messages</label><p className="text-gray-500">Soyez notifié quand un recruteur vous contacte.</p></div>
                    </div>
                </fieldset>
                <div className="mt-6 text-right">
                    <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white">Enregistrer</button>
                </div>
            </form>
        </div>
    );
}