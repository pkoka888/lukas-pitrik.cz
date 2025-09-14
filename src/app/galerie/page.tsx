import Image from 'next/image';

const galleryItems = [
  {
    title: 'Koupelny v RD',
    description: 'Rekonstrukce dvou menších koupelen v rodinném domě s kompletním předěláním rozvodů vody, topení a kanalizace.',
    image: '/8dd9cc_ed572cc3605445cead31e33b50e9d1a3~mv2.jpg',
  },
  {
    title: 'Kamenný obklad',
    description: 'Obložení fasády na horské chatě přírodním kamenem včetně nové klempířiny.',
    image: '/8dd9cc_e2d5a03121b346adbf8902afa387c9ce~mv2.jpg',
  },
  {
    title: 'Rekonstrukce kamenného schodiště',
    description: 'Jedna velice zajímavá zakázka, kde si zákazník přál zachovat stávající vzhled zahrady. Úkol byl jasný.',
    image: '/8dd9cc_ed096fe0568146e8b8e8d5b0aa4727f4~mv2.jpg',
  },
  {
    title: 'Rekonstrukce SPA',
    description: 'Kompletní výměna SPA, včetně úpravy dispozic, přípravy pro technologii a nakonec nový obklad.',
    image: '/8dd9cc_2fbc2824d1d7402697349ba8da04e1e3~mv2.jpg',
  },
  {
    title: 'Pergola',
    description: 'Pergola zhotovena z kvalitních, hoblovaných a namořených KVH hranolů v rozměru 100x100mm.',
    image: '/8dd9cc_3576c97541b1499b8a862fb339e00738~mv2.jpg',
  },
  {
    title: 'Venkovní dlažba',
    description: 'Zde jsme realizovali pokládku venkovní dlažby, včetně podkladu a obrubníků po obvodu RD.',
    image: '/8dd9cc_ed063af3d4fb4116ba20f800b86e7d0d~mv2.jpg',
  },
];

const GaleriePage = () => {
  return (
    <div>
      <h1 className="text-5xl font-bold text-accent mb-8 font-serif text-center">Galerie</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryItems.map((item, index) => (
          <div key={index} className="bg-gray-800 rounded-lg overflow-hidden">
            <div className="relative h-64">
              <Image src={item.image} alt={item.title} layout="fill" objectFit="cover" />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2 font-serif">{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GaleriePage;
