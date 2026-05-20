import { MapPin, Phone, UserCircle } from 'lucide-react';
import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="flex justify-between items-center p-5 shadow-md bg-white sticky top-0 z-50">
          <Link href="/" className="text-2xl font-bold text-blue-600">RealEstatePK</Link>
          <div className="space-x-6 hidden md:flex font-medium">
            <Link href="/properties">Properties</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="px-4 py-2 text-blue-600">Login</Link>
            <Link href="/dashboard/add" className="bg-blue-600 text-white px-4 py-2 rounded-lg">Post Ad</Link>
          </div>
        </nav>
        
        <main className="min-h-screen">{children}</main>

        <footer className="bg-gray-900 text-white p-10 mt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div><h3 className="text-xl font-bold">RealEstatePK</h3><p className="text-gray-400 mt-2">Find your dream property in Pakistan.</p></div>
            <div><h3 className="text-lg font-semibold">Links</h3><p className="mt-2 text-gray-400">Terms | Privacy | Help</p></div>
            <div><h3 className="text-lg font-semibold">Contact</h3><p className="mt-2 text-gray-400">info@realestate.pk</p></div>
          </div>
        </footer>
      </body>
    </html>
  );
}