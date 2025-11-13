'use client';

import Link from 'next/link';

const SluzbyPage = () => {
  const handleServiceRequest = (serviceType: string) => {
    // In a real app, this could open a modal or redirect with pre-filled form
    const message = `Dobrý den, zajímá mě ${serviceType}. Rád bych si objednal konzultaci.`;
    const encodedMessage = encodeURIComponent(message);

    // For now, redirect to contact page with service type in URL
    window.location.href = `/kontakty?service=${encodeURIComponent(serviceType)}`;
  };

  return (
    <div>
      <h1 className="text-5xl font-bold text-accent mb-8 font-serif">Naše služby</h1>
      <div className="space-y-8">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-3xl font-bold mb-2 font-serif">ZAMĚŘENÍ STAVBY + CENOVÁ NABÍDKA</h2>
          <p className="text-lg">Zaměříme vaši stavbu a zdarma vytvoříme nezávaznou cenovou nabídku.</p>
          <button
            onClick={() => handleServiceRequest('Zaměření stavby + cenová nabídka')}
            className="mt-4 bg-accent text-background font-bold py-2 px-4 rounded hover:bg-yellow-600 transition-colors"
          >
            Objednat
          </button>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-3xl font-bold mb-2 font-serif">CENOVÁ NABÍDKA</h2>
          <p className="text-lg">Na základě vámi zaslaných podkladů, zhotovíme zdarma nezávaznou cenovou nabídku.</p>
          <button
            onClick={() => handleServiceRequest('Cenová nabídka')}
            className="mt-4 bg-accent text-background font-bold py-2 px-4 rounded hover:bg-yellow-600 transition-colors"
          >
            Objednat
          </button>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-3xl font-bold mb-2 font-serif">ZAMĚŘENÍ KUCHYNĚ</h2>
          <p className="text-lg">Zamluvte si termín na zaměření kuchyňské linky. Zaměření včetně návrhu a kalkulace je zdarma.</p>
          <button
            onClick={() => handleServiceRequest('Zaměření kuchyně')}
            className="mt-4 bg-accent text-background font-bold py-2 px-4 rounded hover:bg-yellow-600 transition-colors"
          >
            Objednat
          </button>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-lg mb-4">Máte otázky nebo potřebujete poradit?</p>
        <Link
          href="/kontakty"
          className="inline-block bg-accent text-background font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition-colors"
        >
          Kontaktujte nás
        </Link>
      </div>
    </div>
  );
};

export default SluzbyPage;
