const ReferencePage = () => {
  return (
    <div>
      <h1 className="text-5xl font-bold text-accent mb-8 font-serif text-center">Reference</h1>
      <div className="bg-gray-800 p-8 rounded-lg max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 font-serif">Vybudování nadstandardních pokojů v rehabilitačním zařízení</h2>
        <blockquote className="border-l-4 border-accent pl-4 italic text-lg mb-4">
          "Pan Pitřík nám byl vybrán majitelem zařízení pro přestavbu a vybudování dvou nadstandardních pokojů. Celá přestavba probíhala podle nastaveného harmonogramu. V průběhu prací jsme se mohli domluvit i na některých neplánovaných stavebních úpravách, což nám velmi pomohlo. Po celou dobu nám vycházel p. Pitřík vstříc, tak abychom nemuseli omezovat provoz našeho zařízení."
        </blockquote>
        <div className="text-right">
          <p className="font-bold">Vrchní sestra Bc. Blanka Liebigová</p>
          <p>AHC Rehabilitační centrum Meziboří s.r.o.</p>
          <p>květen 2023</p>
        </div>
      </div>
    </div>
  );
};

export default ReferencePage;
