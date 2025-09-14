const KontaktyPage = () => {
  return (
    <div>
      <h1 className="text-5xl font-bold text-accent mb-8 font-serif text-center">Kontakty</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-800 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 font-serif">Kontaktní údaje</h2>
          <p className="text-lg mb-2"><strong>Adresa:</strong> Jugoslávská 2535, 4105 01 Teplice</p>
          <p className="text-lg mb-2"><strong>Telefon:</strong> +420 775 336 651</p>
          <p className="text-lg mb-2"><strong>Email:</strong> pitrik.lukas90@gmail.com</p>
          <p className="text-lg"><strong>Pracovní doba:</strong> Po-Pá 8:00-16:00</p>
        </div>
        <div className="bg-gray-800 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 font-serif">Napište nám</h2>
          <form>
            <div className="mb-4">
              <label htmlFor="name" className="block mb-2">Jméno</label>
              <input type="text" id="name" className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-accent" />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block mb-2">Email</label>
              <input type="email" id="email" className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-accent" />
            </div>
            <div className="mb-4">
              <label htmlFor="message" className="block mb-2">Zpráva</label>
              <textarea id="message" rows={4} className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-accent"></textarea>
            </div>
            <button type="submit" className="bg-accent text-background font-bold py-2 px-4 rounded hover:bg-yellow-600 transition-colors">
              Odeslat
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default KontaktyPage;
