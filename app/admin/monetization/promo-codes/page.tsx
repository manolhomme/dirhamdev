// dirham-ma/app/(admin)/monetization/promo-codes/page.tsx

'use client';
import { useState, useEffect } from 'react';
import { Tag, Trash2, PlusCircle } from 'lucide-react';

export default function PromoCodesPage() {
    const [codes, setCodes] = useState([
        { id: 1, code: 'WELCOME20', discount_percent: 20, max_uses: 100, current_uses: 45 },
        { id: 2, code: 'EID2024', discount_percent: 15, max_uses: 50, current_uses: 50 },
    ]);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Codes Promotionnels</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white border rounded-lg shadow-sm">
                    <div className="p-6 border-b"><h2 className="text-xl font-semibold flex items-center gap-2"><Tag /> Codes Actifs</h2></div>
                    <ul className="divide-y">
                        {codes.map(code => (
                            <li key={code.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                                <div>
                                    <p className="font-mono font-semibold text-gray-800">{code.code}</p>
                                    <p className="text-sm text-gray-500">{code.discount_percent}% de réduction</p>
                                    <p className="text-xs text-gray-400 mt-1">Utilisations: {code.current_uses} / {code.max_uses}</p>
                                </div>
                                <button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-white border rounded-lg shadow-sm h-fit">
                    <div className="p-6 border-b"><h2 className="text-xl font-semibold flex items-center gap-2"><PlusCircle /> Créer un code</h2></div>
                    <form className="p-6 space-y-4">
                        <input type="text" placeholder="Code (ex: LAUNCH50)" required className="w-full border-gray-300 rounded-md" />
                        <input type="number" placeholder="Pourcentage de réduction" required className="w-full border-gray-300 rounded-md" />
                        <input type="number" placeholder="Utilisations max" required className="w-full border-gray-300 rounded-md" />
                        <input type="date" placeholder="Date d'expiration" className="w-full border-gray-300 rounded-md text-gray-500" />
                        <button type="submit" className="w-full py-2 px-4 text-sm font-medium text-white bg-blue-600 rounded-md">Créer</button>
                    </form>
                </div>
            </div>
        </div>
    );
}