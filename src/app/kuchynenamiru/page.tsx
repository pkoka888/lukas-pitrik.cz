import Image from 'next/image';

const KuchyneNaMiruPage = () => {
  return (
    <div>
      <h1 className="text-5xl font-bold text-accent mb-4 font-serif text-center">
        🔥 Novinka! Kuchyně na míru přesně podle vašich představ! 🔥
      </h1>
      <p className="text-lg text-center mb-8">
        Hledáte kuchyň, která bude dokonale ladit s vaším interiérem? Nabízíme zakázkovou výrobu kuchyňských linek, kde si můžete vybrat materiály, barvy i detaily přesně podle svého vkusu.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
        <div>
          <h2 className="text-3xl font-bold text-accent mb-4 font-serif">🔹 Plánujete novou kuchyň? Nechte to na nás! 🔹</h2>
          <p className="mb-4">
            Náš zkušený technik přijede až k vám, provede zaměření kuchyně a pomůže vám s výběrem materiálů, vzhledu i optimálního uspořádání. Aby byla kuchyň nejen krásná, ale i praktická.
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Profesionální přístup – od návrhu až po montáž</li>
            <li>Vzorníky materiálů – široký výběr dekorů a povrchů</li>
            <li>Spolupráce s truhlářskou dílnou – precizní řemeslné zpracování</li>
            <li>Funkčnost & design – kuchyně, která nejen skvěle vypadá, ale i perfektně slouží</li>
          </ul>
        </div>
        <div>
          <Image src="/8dd9cc_c61f2e3d46d94a7e99a5f853e70a4eee~mv2.jpg" alt="Moderní kuchyně" width={500} height={300} className="rounded-lg" />
        </div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-accent mb-4 font-serif">📞 Kontaktujte nás a společně navrhneme vaši vysněnou kuchyň! 😊✨</h2>
        <button className="bg-accent text-background font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition-colors text-xl">
          Poptávka
        </button>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-accent mb-8 text-center font-serif">Inspirace</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Moderní šedá kuchyň se dřevem</h3>
            <p>Kombinace šedé barvy a přírodního dřeva je v moderním designu kuchyní velmi oblíbená. Tento styl působí elegantně, minimalisticky a zároveň přidává prostoru teplý a útulný nádech.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Moderní bílá kuchyň se dřevem</h3>
            <p>Bílá dodává interiéru pocit čistoty, světlosti a vzdušnosti, zatímco dřevěné prvky vnášejí teplo a útulnost. Tento kontrast vytváří harmonický a nadčasový vzhled.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Industriální elegance</h3>
            <p>Kombinace šedé v imitaci betonu s přírodními dřevěnými prvky přináší do kuchyně surový industriální vzhled, který je vyvážený teplým, přírodním charakterem dřeva.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 font-serif">Minimalistická elegance</h3>
            <p>Beton dodává prostoru surový, moderní vzhled, zatímco bílá barva přidává svěžest, lehkost a opticky zvětšuje prostor. Ideální pro minimalistické i moderní interiéry.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KuchyneNaMiruPage;
