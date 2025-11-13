import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-accent mb-4 font-serif">404</h1>
        <h2 className="text-3xl font-bold mb-8 font-serif">Stránka nenalezena</h2>
        <p className="text-lg mb-8 max-w-md mx-auto">
          Omlouváme se, ale stránka kterou hledáte neexistuje nebo byla přesunuta.
        </p>
        <div className="space-x-4">
          <Link
            href="/"
            className="inline-block bg-accent text-background font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition-colors"
          >
            Domů
          </Link>
          <Link
            href="/kontakty"
            className="inline-block bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Kontakt
          </Link>
        </div>
      </div>
    </div>
  );
}
