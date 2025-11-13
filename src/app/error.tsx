'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto p-8">
        <h1 className="text-6xl font-bold text-accent mb-4 font-serif">500</h1>
        <h2 className="text-3xl font-bold mb-8 font-serif">Nastala chyba</h2>
        <p className="text-lg mb-8">
          Omlouváme se, ale došlo k neočekávané chybě. Naši technici byli informováni.
        </p>

        <div className="space-y-4">
          <button
            onClick={reset}
            className="w-full bg-accent text-background font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition-colors"
          >
            Zkusit znovu
          </button>

          <div className="flex space-x-4 justify-center">
            <Link
              href="/"
              className="bg-gray-700 text-white font-bold py-2 px-4 rounded hover:bg-gray-600 transition-colors"
            >
              Domů
            </Link>
            <Link
              href="/kontakty"
              className="bg-gray-700 text-white font-bold py-2 px-4 rounded hover:bg-gray-600 transition-colors"
            >
              Kontakt
            </Link>
          </div>
        </div>

        {process.env.NODE_ENV === 'development' && (
          <details className="mt-8 text-left">
            <summary className="cursor-pointer text-sm text-gray-400 hover:text-white">
              Technické detaily (pouze pro vývoj)
            </summary>
            <pre className="mt-2 p-4 bg-gray-800 rounded text-xs text-red-400 overflow-auto">
              {error.message}
              {error.stack && `\n\n${error.stack}`}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
