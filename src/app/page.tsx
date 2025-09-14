import Image from 'next/image';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-96 rounded-lg overflow-hidden mb-8">
        <Image
          src="/8dd9cc_b34201b611b0439b998d121241aea18b~mv2.jpg" // A nice-looking construction image
          alt="Stavební práce"
          layout="fill"
          objectFit="cover"
          className="opacity-50"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white font-serif">...pevná půda pro Váš projekt.</h1>
        </div>
      </div>

      {/* About Us Section */}
      <section className="mb-12">
        <h2 className="text-4xl font-bold text-accent mb-4 font-serif">O nás</h2>
        <p className="text-lg leading-relaxed">
          Jsme rodinná firma zaměřená na stavební práce v oblasti Severních Čech. Jsme tým zkušených profesionálů, kteří řeší vše od menších zakázek až po projekty většího rozsahu. Poháněni naším závazkem k dokonalosti jdeme ještě dál, abychom zajistili, že klienti budou s naší prací naprosto spokojeni. Zavolejte nám ještě dnes a domluvte si konzultaci.
        </p>
      </section>

      {/* Services Section */}
      <section>
        <h2 className="text-4xl font-bold text-accent mb-8 text-center font-serif">Naše Služby</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Sádrokartonářské práce</h3>
            <ul className="list-disc list-inside">
              <li>podhledy</li>
              <li>stěny, předstěny</li>
              <li>kastlíky</li>
              <li>půdní vestavby</li>
            </ul>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Obkladačské práce</h3>
            <ul className="list-disc list-inside">
              <li>malé i velké formáty</li>
              <li>sprchové kouty na míru</li>
              <li>jolly edge</li>
              <li>řežeme i na vodní pile</li>
            </ul>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Betonářské práce</h3>
            <ul className="list-disc list-inside">
              <li>základové desky</li>
              <li>podkladní betony</li>
              <li>pohledové betony</li>
              <li>opěrné zdi</li>
              <li>betonové ploty a zídky</li>
            </ul>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Stavební práce</h3>
            <ul className="list-disc list-inside">
              <li>úpravy povrchů vnitřní</li>
              <li>úpravy povrchů vnější</li>
              <li>podlahy</li>
              <li>kompletní rekonstrukce</li>
              <li>výstavba</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;