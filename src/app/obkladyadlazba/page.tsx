const ObkladyPage = () => {
  return (
    <div>
      <h1 className="text-5xl font-bold text-accent mb-8 font-serif">Luxusní keramické obklady a dlažba</h1>
      <p className="text-lg mb-4">
        Hledáte luxusní keramické obklady a dlažbu přímo od výrobce? Existuje několik špičkových značek, které nabízejí prvotřídní design, vysokou kvalitu a odolnost. Nově vám díky spolupráci s <a href="https://top-tiles.cz/" target="_blank" rel="noopener noreferrer" className="text-accent underline">Tiles Studio Jičín</a> umíme vyhovět.
      </p>
      <p className="text-lg mb-8">
        Tiles Studio Jičín je profesionální koupelnové studio, kde se specializují na prodej kvalitních obkladů a dlažeb pro široké spektrum projektů – od soukromých koupelen po velké komerční zakázky.
      </p>

      <div className="bg-gray-800 p-6 rounded-lg mb-8">
        <h2 className="text-3xl font-bold mb-4 font-serif">Co nabízí Tiles Studio Jičín:</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>3D návrhy – možnost vidět, jak budou obklady vypadat v prostoru ještě před realizací.</li>
          <li>Odborné poradenství – pomoc s výběrem správného materiálu, barev, a technických parametrů.</li>
          <li>Profesionální zaměření prostoru – přesné měření pro eliminaci chyb a optimalizaci řešení.</li>
          <li>Výběr – spolupráce přímo s výrobci, díky čemuž vám můžeme nabídnout špičkovou kvalitu za skvělé ceny.</li>
        </ul>
      </div>

      <div className="text-center bg-accent text-background p-6 rounded-lg">
        <h2 className="text-3xl font-bold mb-2 font-serif">Speciální nabídka!</h2>
        <p className="text-lg">
          Pokud při objednávce použijete kód <span className="font-bold">"PITRIK"</span>, čeká na vás speciální nabídka!
        </p>
      </div>
    </div>
  );
};

export default ObkladyPage;
