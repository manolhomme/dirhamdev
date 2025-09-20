// dirham-ma/app/(marketing)/contact/page.tsx
'use client';
import { Mail, Phone } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-center">Contactez-nous</h1>
            <div className="mt-12 grid md:grid-cols-2 gap-12">
                <form className="space-y-4"> {/* Form logic would be added here */}
                    <input type="text" placeholder="Votre nom" className="w-full rounded-md border-gray-300"/>
                    <input type="email" placeholder="Votre email" className="w-full rounded-md border-gray-300"/>
                    <textarea placeholder="Votre message" rows={5} className="w-full rounded-md border-gray-300"></textarea>
                    <button type="submit" className="rounded-md bg-blue-600 px-6 py-2 text-white font-medium">Envoyer</button>
                </form>
                <div className="space-y-6">
                    <div className="flex gap-4"><Mail/><p>contact@dirham.ma</p></div>
                    <div className="flex gap-4"><Phone/><p>+212 5 00 00 00 00</p></div>
                </div>
            </div>
        </div>
    );
}