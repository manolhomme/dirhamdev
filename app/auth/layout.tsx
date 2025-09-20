// dirham-ma/app/(auth)/layout.tsx

import Link from 'next/link';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Link href="/">
            <Image
              src="/images/logo.svg" // Assurez-vous que ce logo existe dans /public/images
              alt="Dirham.ma Logo"
              width={150}
              height={40}
            />
          </Link>
        </div>
        <div className="rounded-lg border bg-white p-6 shadow-sm sm:p-8">
          {children}
        </div>
      </div>
    </main>
  );
}