import Link from 'next/link';

const Header = () => {
  const menuItems = [
    { name: 'Úvod', href: '/' },
    { name: 'Služby', href: '/sluzby' },
    { name: 'Kuchyně na míru', href: '/kuchynenamiru' },
    { name: 'Obklady a dlažba', href: '/obkladyadlazba' },
    { name: 'Galerie', href: '/galerie' },
    { name: 'Reference', href: '/reference' },
    { name: 'Kontakty', href: '/kontakty' },
  ];

  return (
    <header className="bg-background shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold font-serif text-accent">
          <Link href="/">Lukáš Pitřík</Link>
        </div>
        <nav>
          <ul className="flex space-x-4">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent transition-colors">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
