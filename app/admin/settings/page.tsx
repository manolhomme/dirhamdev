// dirham-ma/app/(admin)/settings/page.tsx

'use client';
import { useState } from 'react';

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        site_name: 'Dirham.ma',
        site_tagline: 'L\'Écosystème Économique et Financier Maroc-Émirats',
        maintenance_mode: false,
    });
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Paramètres sauvegardés (simulation).');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Paramètres Généraux</h1>
                <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    Sauvegarder
                </button>
            </div>

            <div className="space-y-6 max-w-2xl">
                <div className="p-6 bg-white border rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Identité du site</h3>
                     <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nom du site</label>
                            <input type="text" value={settings.site_name} onChange={e => setSettings({...settings, site_name: e.target.value})} className="w-full mt-1 border-gray-300 rounded-md" />
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700">Slogan / Tagline</label>
                            <input type="text" value={settings.site_tagline} onChange={e => setSettings({...settings, site_tagline: e.target.value})} className="w-full mt-1 border-gray-300 rounded-md" />
                        </div>
                    </div>
                </div>

                 <div className="p-6 bg-white border rounded-lg shadow-sm">
                     <h3 className="text-lg font-semibold mb-4">Maintenance</h3>
                     <div className="flex items-start">
                        <div className="flex items-center h-5">
                            <input id="maintenance_mode" name="maintenance_mode" type="checkbox" checked={settings.maintenance_mode} onChange={e => setSettings({...settings, maintenance_mode: e.target.checked})} className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="maintenance_mode" className="font-medium text-gray-700">Activer le mode maintenance</b-label>
                            <p className="text-gray-500">Si activé, seuls les administrateurs pourront accéder au site.</p>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}