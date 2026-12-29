window.DANIELE = {
  intro:
    "Appunti del corso micologico novembre/dicembre 2026. Servono a studiare. Per l’esame restano le fotografie e le schede ufficiali. L’etichetta velenoso, tossico o commestibile viene dall’allegato.",
  glossario: [
    { term: "Volva", def: "Sacco o resto di velo alla base del gambo. Nelle Amanita va sempre guardata, anche scavando un poco il terreno." },
    { term: "Anello", def: "Collare sul gambo, resto del velo che copriva le lamelle. Può essere doppio, a gonnella, scorrevole o fragile e caduco." },
    { term: "Lamelle", def: "Foglioline sotto il cappello. Possono essere libere, attaccate o decorrenti lungo il gambo." },
    { term: "Pori", def: "Aperture dei tubuli sotto il cappello dei boleti. Il colore dei pori aiuta a distinguere porcini, porcinelli e boleti a pori rossi." },
    { term: "Reticolo", def: "Disegno a rete sul gambo. Nei porcini del gruppo edulis c’è; in Hemileccinum impolitum manca." },
    { term: "Cuticola", def: "Pelle del cappello. Può essere viscida, secca, vellutata o asportabile, come nei Suillus." },
    { term: "Simbionte", def: "Fungo che vive in rapporto con una pianta, spesso un albero: quercia, castagno, faggio, pino, leccio." },
    { term: "Saprofita", def: "Fungo che si nutre di materia morta: legno, lettiera, terreno ricco." },
    { term: "Leucosporeo", def: "A spore bianche. Il colore delle lamelle può essere diverso dal colore delle spore: Amanita caesarea ha lamelle gialle e spore bianche." },
    { term: "Carne cassante", def: "Carne fragile, che si spezza come un gessetto. È tipica di Russula e Lactarius." },
    { term: "Cespitoso", def: "Che cresce a ciuffi, più esemplari uniti alla base. Chiodino e falsi chiodini crescono così sul legno." },
    { term: "Sindrome", def: "Insieme dei disturbi di un avvelenamento. Falloidea: fegato, lunga incubazione. Orellanica: reni. Panterinica: sistema nervoso. Muscarinica: sudore e saliva. Gastroenterica: stomaco e intestino." },
  ],
  gruppi: [
    {
      id: "Amanita",
      nome: "Amanita",
      regola:
        "Genere che comprende sia funghi ottimi commestibili, sia tossici, sia velenosi mortali. Hanno volva e, di regola, anello.",
      ids: ["s01", "s02", "s03", "s04", "s15", "s16", "s40"],
    },
    {
      id: "Cortinarius",
      nome: "Cortinarius",
      regola: "Annovera specie mortali. Nell’esame Cortinarius orellanus e Cortinarius speciosissimus sono allegato 2a, velenosi.",
      ids: ["s05", "s06"],
    },
    {
      id: "Galerina",
      nome: "Galerina",
      regola: "Funghi piccoli, anello effimero, lignicoli, parassiti o saprofiti. Galerina marginata è allegato 2a, velenoso.",
      ids: ["s07"],
    },
    {
      id: "Gyromitra",
      nome: "Gyromitra",
      regola: "Aspetto cerebriforme o lobato. Il cappello è detto mitra, odore spermatico, saprofita. Gyromitra esculenta è allegato 2a, velenoso.",
      ids: ["s08"],
    },
    {
      id: "Lepiota",
      nome: "Lepiota",
      regola:
        "Genere che comprende sia funghi tossici sia velenosi mortali. Alcuni odorano di gomma, altri non hanno odore, altri odorano di frutta. Piccoli, gambo cilindrico, spesso fioccoso, anello fugace: come si tocca il fungo l’anello cade e sembra non esserci.",
      ids: ["s09", "s10", "s11", "s24"],
    },
    {
      id: "Tricholoma",
      nome: "Tricholoma",
      regola:
        "Simbionti, carne fibrosa, lamelle uncinate o smarginate al gambo. Comprende sia funghi commestibili, sia tossici, sia mortali. Gruppo molto numeroso.",
      ids: ["s12", "s33", "s34", "s35", "s81", "s82"],
    },
    {
      id: "Agaricus",
      nome: "Agaricus",
      regola:
        "Quando si tocca sul cappello diventa giallo, più si tocca più ingiallisce. Odore gradevole di anice e mandorle amare. Funghi saprofiti. Genere molto complesso. Eterogenei, stanno un po’ ovunque, anche in città. Detti prataioli: ci sono commestibili e tossici. Se scalfisco la carne e diventa giallo oro e sa di acido fenico: tossico. Se per errore lo raccolgo e lo cuocio, la puzza riempie casa. Se hanno radichette alla base: tossico. Se hanno odore di pesce, salmastro, e sono rossi in sezione: non commestibile. Se hanno odore fungino e la carne in sezione diventa rossa: commestibile.",
      avviso:
        "Il giallo da solo non basta: Agaricus arvensis e Agaricus crocodilinus ingialliscono e sono commestibili; Agaricus xanthodermus ingiallisce oro ed è tossico. Per l’esame valgono le specie e le schede ufficiali.",
      ids: ["s13", "s14", "s36", "s37", "s38", "s39"],
    },
    {
      id: "Clitocybe",
      nome: "Clitocybe",
      regola: "Comprende specie sia tossiche sia commestibili. Clitocybe dealbata è allegato 2b, tossico.",
      ids: ["s17"],
    },
    {
      id: "Infundibulicybe",
      nome: "Infundibulicybe",
      regola: "Infundibulicybe geotropa è detta anche Clitocybe geotropa. Nell’esame è allegato 2c, commestibile.",
      ids: ["s60"],
    },
    {
      id: "Entoloma",
      nome: "Entoloma",
      regola: "Entoloma sinuatum, detto anche Entoloma lividum, è allegato 2b, tossico. Spesso scambiato per i Tricholoma grigi.",
      ids: ["s18"],
    },
    {
      id: "Hebeloma",
      nome: "Hebeloma",
      regola: "Cappello color crosta di pane, lamelle ocra, odore di ravanello, o di cacao, o di Amaretto di Saronno, o di sapone.",
      ids: ["s19"],
    },
    {
      id: "Hypholoma",
      nome: "Hypholoma",
      regola: "Funghi a carne amara, crescita cespitosa, detti falsi chiodini.",
      ids: ["s20", "s21"],
    },
    {
      id: "Inocybe",
      nome: "Inocybe",
      regola: "Ocrosporei, senza anello, piccolo bulbo alla base, odore spermatico, cappello pettinato (fastigiato), campanulato.",
      ids: ["s22"],
    },
    {
      id: "Russula",
      nome: "Russula",
      regola:
        "Funghi leucosporei, carne cassante, cioè fragile come un gessetto, simbionti. Nell’appunto: se la lamella sulla lingua è dolce, il fungo è detto commestibile sempre previa cottura; se la lamella sulla lingua è piccante, acre, il fungo è detto tossico.",
      avviso:
        "Questa regola di assaggio non basta per riconoscere una Russula. Nell’esame contano le specie e le schede ufficiali. Russula luteotacta e Russula torulosa sono allegato 2b, tossici.",
      ids: ["s31", "s32", "s73", "s74", "s75", "s76", "s77", "s78"],
    },
    {
      id: "Lactarius",
      nome: "Lactarius",
      regola:
        "Emettono lattice tra gambo e lamelle, carne sempre cassante. Nell’appunto: si mangiano solo quelli a lattice rosso o arancione, detti sanguinelli; gli altri non si mangiano.",
      avviso:
        "Nell’esame i Lactarius commestibili dell’allegato 2c sono Lactarius deliciosus e Lactarius sanguifluus. Lactarius piperatus è allegato 2b, tossico. La regola del lattice non sostituisce la scheda.",
      ids: ["s23", "s61", "s62"],
    },
    {
      id: "Mycena",
      nome: "Mycena",
      regola: "Cappello da convesso a conico, saprofiti, lignicoli o terricoli. Nell’appunto: nessuno è commestibile, funghi da studio.",
      ids: ["s25"],
    },
    {
      id: "Omphalotus",
      nome: "Omphalotus",
      regola: "Funghi a struttura fibrosa, bio-luminescenti, giallastri, parassiti e saprofiti. Simili ai finferli, ma hanno le lamelle. Spesso su ceppaia di castagno o di quercia.",
      ids: ["s26"],
    },
    {
      id: "Paxillus",
      nome: "Paxillus",
      regola: "Nell’appunto: saprofiti, elevata attività di decomposizione dei tronchi.",
      ids: ["s27"],
    },
    {
      id: "Ramaria",
      nome: "Ramaria",
      regola: "Dette manine o ditole, aspetto coralloide, ramificato, saprofiti.",
      ids: ["s28"],
    },
    {
      id: "Boletus",
      nome: "Porcini",
      regola:
        "Il gruppo dell’edulis comprende 4 specie con queste caratteristiche comuni: pori dapprima bianchi, poi giallognoli, infine verdi a fungo molto maturo; tutti hanno il reticolo sul gambo; la carne è sempre bianca immutabile; sapore dolce, mite. Da non confondere con Tylopilus felleus, detto boleto del fiele.",
      ids: ["s43", "s44", "s45", "s46"],
    },
    {
      id: "Butyriboletus",
      nome: "Boleto regio",
      regola: "Boletus regius, detto anche Butyriboletus regius. Ha reticolo, pori gialli poi verdi, carne che può virare leggermente all’azzurro.",
      ids: ["s47"],
    },
    {
      id: "Hemileccinum",
      nome: "Hemileccinum",
      regola: "Boleto a pori gialli, poi giallo-verdi. Nell’esame Hemileccinum impolitum è allegato 2c. Non ha reticolo.",
      ids: ["s54"],
    },
    {
      id: "Rubroboletus",
      nome: "Rubroboletus",
      regola: "Boleti a pori rossi. Nell’esame Rubroboletus lupinus e Rubroboletus satanas sono allegato 2b, tossici. Nell’appunto erano sotto il genere Boletus.",
      ids: ["s29", "s30"],
    },
    {
      id: "Armillaria",
      nome: "Armillaria",
      regola: "Funghi saprofiti o parassiti. Armillaria mellea è il chiodino, allegato 2c.",
      ids: ["s41"],
    },
    {
      id: "Auricularia",
      nome: "Auricularia",
      regola: "Fungo a coppa, a orecchio, gelatinoso. Nell’appunto stava sotto Armillaria; qui sta da solo. Nell’esame è Auricularia auricola-judae, allegato 2c.",
      ids: ["s42"],
    },
    {
      id: "Calocybe",
      nome: "Calocybe",
      regola: "Nell’appunto: simbionte di specie erbacee e piante spinose. Fungo a lamelle.",
      ids: ["s48"],
    },
    {
      id: "Cantharellus",
      nome: "Finferli",
      regola:
        "Nell’appunto: tutti commestibili, ottimi, simbionti, hanno pseudolamelle, o pliche, o pieghe della carne, odore gradevole, fruttato, cappello irregolare, lobato, frastagliato.",
      avviso: "Nell’esame le specie dell’allegato 2c sono Cantharellus cibarius e Cantharellus lutescens. Il sosia a lamelle da non confondere è Omphalotus olearius.",
      ids: ["s49", "s50"],
    },
    {
      id: "Craterellus",
      nome: "Craterellus",
      regola: "Craterellus cornucopioides è la trombetta dei morti, allegato 2c.",
      ids: ["s51"],
    },
    {
      id: "Cuphophyllus",
      nome: "Cuphophyllus",
      regola: "Cuphophyllus pratensis nasce su prati alti di montagna.",
      ids: ["s52"],
    },
    {
      id: "Cyclocybe",
      nome: "Cyclocybe",
      regola: "Cyclocybe aegerita, detta anche Agrocybe aegerita, è il pioppino.",
      ids: ["s53"],
    },
    {
      id: "Hydnum",
      nome: "Steccherini",
      regola:
        "Imenoforo costituito da aculei, da aghetti, che vanno tolti prima della cottura. Nell’appunto: funghi saprofiti, crescono in gruppi numerosi, carne molto fragile, cassante.",
      ids: ["s55", "s56", "s57"],
    },
    {
      id: "Hygrophorus",
      nome: "Hygrophorus",
      regola: "Funghi simbionti di querce e di lecci. Lamelle spesse e spaziate.",
      ids: ["s58", "s59"],
    },
    {
      id: "Leccinum",
      nome: "Porcinelli",
      regola:
        "Famiglia delle Boletacee. Nell’appunto: tutti commestibili. Leccinum a pori bianchi, Leccinellum a pori gialli. Tubuli molto allungati, squamette lungo il gambo che tendono a diventare nerastre; se tagliati virano al nerastro; dopo cottura diventano nerastri; poco saporiti; gambo legnoso da scartare.",
      avviso: "Nell’esame le specie dell’allegato 2c sono quelle delle schede ufficiali. La frase «tutti commestibili» non sostituisce il riconoscimento della specie.",
      ids: ["s63", "s64", "s65", "s66"],
    },
    {
      id: "Macrolepiota",
      nome: "Macrolepiota",
      regola:
        "Famiglia delle Lepiotacee. Si chiama così non perché sono grandi, ma perché al microscopio hanno le spore grandi. Hanno tutte un bulbo alla base e un anello membranoso, non effimero. Nell’appunto: quelle tossiche hanno sempre gambo liscio e carne che arrossa; se manca una delle due caratteristiche allora è commestibile.",
      avviso:
        "Questa regola non basta per decidere in bosco. Le Lepiota piccole possono essere mortali anche quando l’anello è caduto. Per l’esame valgono le schede di Macrolepiota e di Lepiota.",
      ids: ["s67", "s68"],
    },
    {
      id: "Marasmius",
      nome: "Marasmius",
      regola: "Piccolini, saprotrofi, gambo tenace filiforme, molto comuni.",
      ids: ["s69"],
    },
    {
      id: "Morchella",
      nome: "Spugnole",
      regola:
        "Cappello (mitra) costituito da cavità alveolari, dette spugnole. Nell’appunto: ottimi funghi commestibili purché cotti a lungo; odore spermatico da crudo; una volta cotto odore fungino intenso. Nell’appunto Morchella esculenta è detta simbionte. Amano luoghi umidi. Nascono a primavera, dopo piogge abbondanti. Se poco cotte sono tossiche.",
      ids: ["s70", "s71"],
    },
    {
      id: "Pleurotus",
      nome: "Pleurotus",
      regola: "Detti geloni o orecchioni, parassiti e saprofiti.",
      ids: ["s72"],
    },
    {
      id: "Suillus",
      nome: "Suillus",
      regola:
        "Detti pinaroli. Nell’appunto: tutti commestibili, famiglia delle Boletacee, simbionti del pino, con o senza anello, granulazioni sul gambo, cuticola da separare dal cappello. Vanno raccolti solo se molto freschi, possibilmente con gocce di lattice sul gambo, scese dall’imenoforo. Cappello vischioso.",
      avviso: "Nell’esame Suillus granulatus e Suillus luteus sono allegato 2c. Suillus granulatus: nell’appunto la cuticola va tolta perché provoca diarrea.",
      ids: ["s79", "s80"],
    },
    {
      id: "Xerocomus",
      nome: "Xerocomus",
      regola: "Famiglia delle Boletacee. Nell’appunto: tutti commestibili. Cuticola secca, asciutta. Costolature sul gambo.",
      avviso: "Nell’esame Xerocomus subtomentosus è allegato 2c. Imleria badia è citata come specie vicina, fuori dalle 83 specie della prova.",
      ids: ["s83"],
    },
  ],
  note: {
    s01: {
      testo:
        "Velenoso mortale. Simbionte con tantissime piante. Colore verde/giallognolo, ma anche bianco, ma anche marrone. Sul cappello sempre piccole fibrille. Lamelle bianche, gambo screziato fistoloso (cavo all’interno), volva membranosa, anello a gonnella pendulo, inodore poi puzza cadaverica quando è vecchia. Ha tossine mortali a lunga incubazione, organo bersaglio il fegato.",
      comuni: ["tignosa verdognola"],
      cerca: "amanita phalloides tignosa verdognola morte",
    },
    s02: {
      testo:
        "Velenoso mortale. Grande. Colore bianco, fibrille sul cappello, con volva e anello, inodore. Si trova in autunno. Dopo qualche giorno odora di putrescina, di cadaverina.",
      cerca: "amanita phalloides alba bianca",
      confronti: [
        { appunto: "Inodore.", scheda: "Odore non significativo; a maturità la specie tipo odora di putrescina." },
      ],
    },
    s03: {
      testo: "Velenoso mortale. Piccola, bianca, simbionte con querce. Nasce a primavera.",
      cerca: "amanita verna bianca primavera",
    },
    s04: {
      testo: "Velenoso mortale. Nasce in ambiente alpino, gambo completamente squamettato e fioccoso, lungo perché deve uscire dal muschio. Bianca, simbionte di abete rosso.",
      cerca: "amanita virosa bianca alpino abete",
      confronti: [{ appunto: "Simbionte di abete rosso, ambiente alpino.", scheda: "Cresce in autunno su peccete alpine in presenza di sfagni." }],
    },
    s05: {
      testo: "Simbionte di castagno e faggio, cuticola rosso mattone, mai viscida, lamelle dello stesso colore del cappello, odore rafanoide, presente nelle Marche in maniera diffusa.",
      cerca: "cortinarius orellanus marche",
      confronti: [
        { appunto: "Specie mortale; l’appunto non nomina i reni.", scheda: "Insufficienza renale acuta (sindrome orellanica). Allegato 2a, velenoso." },
      ],
    },
    s06: {
      testo: "Detto anche Cortinarius rubellus. Nasce in ambiente alpino, umbone acuto sul cappello, simile a Cortinarius orellanus.",
      cerca: "cortinarius speciosissimus rubellus alpino",
      confronti: [
        { appunto: "Specie mortale; l’appunto non nomina i reni.", scheda: "Insufficienza renale acuta (sindrome orellanica). Allegato 2a, velenoso. Nasce sotto conifere, pecceta alpina." },
      ],
    },
    s07: {
      testo: "Cappello color miele, molto piccolo, comunissimo, su ceppaie di pino, tracce di anello sul gambo, margine del cappello screziato.",
      cerca: "galerina marginata chiodino legno",
      confronti: [
        { appunto: "L’appunto non scrive che è velenoso.", scheda: "Allegato 2a, velenoso. Insufficienza epatica (sindrome falloidea)." },
      ],
    },
    s08: {
      testo: "Vive in ambiente alpino, pesante, cavo all’interno, detta falsa spugnola, velenoso mortale.",
      comuni: ["falsa spugnola"],
      cerca: "gyromitra esculenta falsa spugnola cervello",
    },
    s09: {
      testo: "Molto comune, gambo e cappello totalmente squamettati, ha un anello effimero, cresce d’autunno anche nei parchi delle scuole. Nell’appunto è detta simbionte.",
      cerca: "lepiota brunneoincarnata parchi",
      confronti: [{ appunto: "Simbionte.", scheda: "Nasce in parchi e giardini durante il periodo autunnale. Allegato 2a, velenoso." }],
    },
    s10: {
      testo: "Simile a Lepiota brunneoincarnata, anche questa vive in ambiente antropizzato. Nell’appunto è detta simbionte.",
      cerca: "lepiota helveola",
      confronti: [{ appunto: "Simbionte.", scheda: "Nasce in ambiente ruderale: prati, giardini e margini dei boschi. Allegato 2a, velenoso." }],
    },
    s11: {
      testo: "Squame sul cappello colore rosa incarnato, molto comune, piccolo, odore fruttato-acidulo.",
      cerca: "lepiota subincarnata rosa",
    },
    s12: {
      testo: "Completamente giallo con squamette sull’umbone, odore gradevole di farina fresca, velenoso-mortale, in passato consumato spesso, raro.",
      cerca: "tricholoma equestre giallo",
    },
    s13: {
      testo: "Presenta caratteristiche radichette alla base (rizomorfe). Odore o fungino o fenolico. Tossico.",
      cerca: "agaricus bresadolanus bresadolanus radichette",
    },
    s14: {
      testo: "Odore di fenolo, di inchiostro. Se lo taglio o lo scalfisco la carne diventa giallo oro per pochi secondi, poi con l’ossidazione diventa brunastra. Tossico.",
      cerca: "agaricus xanthodermus fenolo giallo",
    },
    s15: {
      testo: "Tossico, sindrome panterinica (allucinazioni, disorientamento, visioni). Fungo delle favole, cappello rosso con verruche bianche, anello e gambo bianco. Spia dei porcini. Molto rara nelle Marche. Simbionte di querce, faggi, abeti di vario tipo.",
      comuni: ["ovolo malefico"],
      cerca: "amanita muscaria favole pois marche",
    },
    s16: {
      testo: "Tossico, cappello grigiastro-marrone con margine striato, verruche bianche, volva circoncisa e dissociata in anelli, comune nelle Marche, spia dei porcini, inodore, sindrome panterinica.",
      cerca: "amanita pantherina marche",
    },
    s17: {
      testo: "Piccolo, bianco, gambo sottile, comunissimo, tossico, sindrome muscarinica (salivazione, sudorazione, disidratazione). Nell’appunto è detto simbionte. Odore farinaceo, senza volva, senza anello, consistenza elastica.",
      cerca: "clitocybe dealbata prati",
      confronti: [{ appunto: "Simbionte.", scheda: "Zone erbose e boschi di latifoglie e conifere. Allegato 2b, tossico." }],
    },
    s18: {
      testo: "Molto tossico, detto anche Entoloma lividum, sindrome para-falloidea, spesso scambiato per i grigiotti. Fare attenzione. Gambo obeso tipo porcino, carne fibrosa, odore gradevolissimo di farina, lamelle dapprima gialle, poi rosa, cappello con fibrille.",
      comuni: ["entoloma lividum"],
      cerca: "entoloma sinuatum lividum grigiotti",
    },
    s19: {
      testo: "Comune, gambo con squame. Cappello color crosta di pane, lamelle ocra, odore di ravanello.",
      cerca: "hebeloma sinapizans ravanello",
    },
    s20: {
      testo: "Non ha le escrescenze sul cappello tipiche del chiodino, colore miele, tossico a sindrome gastroenterica, cappello viscido, lamelle grigiastre.",
      comuni: ["falso chiodino"],
      cerca: "hypholoma fasciculare falso chiodino",
      confronti: [{ appunto: "Colore miele, lamelle grigiastre.", scheda: "Color giallo zolfo; lamelle gialle prima e poi olivastro-grigiastre; sapore amaro." }],
    },
    s21: {
      testo: "Cappello rosso mattone, rosso laterizio, cuticola rossastra. Falso chiodino.",
      comuni: ["falso chiodino"],
      cerca: "hypholoma lateritium falso chiodino laterizio",
    },
    s22: {
      testo: "Detto anche Inocybe rimosa. Lamelle dapprima bianche poi ocra, piccolo, sindrome muscarinica (sudorazione abnorme).",
      cerca: "inocybe fastigiata rimosa",
    },
    s23: {
      testo: "Lattice bianco, detta pizzicarola, piccante, tossico, molto comune sotto quercia, colore bianco, lamelle molto fitte.",
      comuni: ["pizzicarola"],
      cerca: "lactarius piperatus pizzicarola lattice bianco",
    },
    s24: {
      testo: "Umbone al centro non dissociato, squame sul cappello, anello fragile, odore di caucciù.",
      cerca: "lepiota cristata caucciù gomma",
    },
    s25: {
      testo: "Nasce sotto latifoglie, faggi, odore di ravanello, molto fragile, molto comune, allucinogeno, gambo più o meno lungo a seconda dell’habitat, cappello chiaro/biancastro, gambo violaceo.",
      cerca: "mycena pura ravanello",
      confronti: [{ appunto: "Cappello chiaro/biancastro, gambo violaceo.", scheda: "Cappello bianco violaceo; gambo e lamelle concolori al cappello." }],
    },
    s26: {
      testo: "Cappello imbutiforme, giallo/rossastro, crescita cespitosa su legno, lamelle decorrenti sul gambo, comunissimo, detto fungo dell’olivo, detto anche Clitocybe olearia, lamelle gialle.",
      comuni: ["fungo dell'olivo"],
      cerca: "omphalotus olearius finferlo olivo",
    },
    s27: {
      testo: "Sindrome paxillica (anemia emolitica in caso di allergia), può manifestarsi anche dopo 20 anni dal primo consumo. Lamelle molto fitte che si macchiano di bruno al tocco. Giallastro/aranciato.",
      cerca: "paxillus involutus",
      confronti: [{ appunto: "Saprofita.", scheda: "Fungo simbionte." }],
    },
    s28: {
      testo: "Tronco biancastro, rami rosati, punte gialle, grande. Detta Ramaria dei 3 colori. Sindrome gastroenterica.",
      comuni: ["manine", "ditole", "ramaria dei tre colori"],
      cerca: "ramaria formosa manine ditole",
    },
    s29: {
      testo: "Detto anche Boletus lupinus. Vira al tocco, gambo giallastro senza reticolo, cappello rosaceo/rossastro, pori rossi.",
      cerca: "rubroboletus lupinus boletus pori rossi",
    },
    s30: {
      testo: "Detto anche Boletus satanas. Gambo rosso alla base e giallo sopra con reticolo, cappello bianco sporco, tagliato vira al blu, pori rossi.",
      comuni: ["porcino malefico"],
      cerca: "rubroboletus satanas boletus pori rossi",
    },
    s31: {
      testo: "Sapore molto acre, toccata si macchia di giallo.",
      cerca: "russula luteotacta giallo acre",
    },
    s32: {
      testo: "Colore viola, lamelle gialle, gambo con colore simile al cappello.",
      cerca: "russula torulosa viola",
      confronti: [{ appunto: "Lamelle gialle.", scheda: "Lamelle color crema; sapore acre; odore fruttato di mela; pineta." }],
    },
    s33: {
      testo: "Cappello e gambo squamettato che fanno apparire il fungo come se fosse sporco, moretta tossica, colore grigio più o meno scuro.",
      comuni: ["moretta tossica"],
      cerca: "tricholoma bresadolanum bresadolanus moretta",
    },
    s34: {
      testo: "Fa parte dei Tricholoma grigi, cappello completamente squamettato, tigrato, odore gradevole di farina, simbionte. Gambo pieno, lamelle bianche. Fungo non piccolo, pesante. Sindrome gastroenterica.",
      comuni: ["moretta tigrata"],
      cerca: "tricholoma pardinum tigrato moretta",
    },
    s35: {
      testo: "Odore forte di zolfo, completamente giallo, molto comune.",
      cerca: "tricholoma sulphureum zolfo giallo",
    },
    s36: {
      testo: "Molto buono, odore di anice, cuticola bianca, anello a doppio strato a forma di ruota dentata, lamelle rosa che virano al viola, se toccato diventa giallo in superficie.",
      cerca: "agaricus arvensis anice prataiolo",
      confronti: [{ appunto: "Nome comune non indicato in questa riga.", scheda: "Nella scheda ufficiale Agaricus arvensis è detto turrino." }],
    },
    s37: {
      testo: "Molto carnoso e pesante, odore fungino, ottimo, nasce anche in posti apparentemente non idonei, è in grado di spaccare anche l’asfalto, lamelle rosacee, carne che tagliata diventa rossa.",
      cerca: "agaricus bitorquis asfalto",
    },
    s38: {
      testo: "Piccolo, nasce in ambienti antropizzati, lamelle rosate, odore fungino, anello sfrangiato, rosso/rosato in sezione, commestibile, ottimo.",
      comuni: ["prataiolo"],
      cerca: "agaricus campestris prataiolo",
    },
    s39: {
      testo: "Molto buono, gambo con squame come la pelle di un coccodrillo, detto anche urinascens perché quando è vecchio puzza di urina, odore di mandorle amare, cuticola fotosensibile come tutti gli Agaricus, quindi col bel tempo e il sole può virare sul beige, il cappello può raggiungere anche i 50 cm di diametro. Nell’appunto il nome comune è turino.",
      comuni: ["turino", "urinascens"],
      cerca: "agaricus crocodilinus urinascens turino turrino",
      confronti: [{ appunto: "Nome comune: turino.", scheda: "Nella scheda ufficiale Agaricus crocodilinus e Agaricus arvensis sono detti turrino." }],
    },
    s40: {
      testo: "Detto ovolo buono. Ottimo, vietato raccoglierlo allo stadio di ovolo chiuso, simbionte con castagno/quercia. Cappello aranciato con margine striato, lamelle gialle ma leucosporeo, cioè spore bianche, gambo e anello giallo, volva bianca tenace che va sempre scartata. Quando è vecchio puzza di uova marce. Nell’appunto: può essere consumato anche crudo.",
      comuni: ["ovolo", "ovolo buono"],
      cerca: "amanita caesarea cesarea ovolo",
    },
    s41: {
      testo: "Commestibile. Comunemente detto chiodino. Non si coltiva, nasce a ceppi sulle latifoglie (fungo cespitoso). Carne bianca con anello giallastro molto evidente sul gambo. Cappello con squamette, dal colore estremamente variabile, convesso poi appianato, con umbone. Odore fungino (in realtà fetido nauseabondo) che perde dopo la cottura. Si mangia solo il cappello, il gambo si butta. Quando è freddo non va raccolto perché ha una crio-tossina che rimane anche dopo cottura. Per questo motivo non va neanche messo in frigo. Evitare di mangiarlo al ristorante. Unico fungo che va pre-bollito per 5 minuti poi trifolato per 15. Si può commercializzare.",
      comuni: ["chiodino"],
      cerca: "armillaria mellea chiodino",
      confronti: [{ appunto: "Odore fungino (in realtà fetido nauseabondo).", scheda: "Odore nauseoso (fungino ? sui quiz). La scheda ufficiale riporta anche: non va conservato crudo in frigorifero, non va raccolto nel periodo delle gelate, va prebollito eliminando l’acqua." }],
    },
    s42: {
      testo: "Commestibile. Tipicamente a coppa, a orecchio, gelatinoso, di poco pregio. Nell’appunto compare anche come Auricularia e come Auricularia giudae, commestibile di scarsissimo pregio.",
      comuni: ["orecchio di giuda"],
      cerca: "auricularia auricola judae giudae orecchio",
    },
    s43: {
      testo: "Cuticola nera e giallo-ocracea, gambo marroncino, ottimo.",
      comuni: ["porcino nero"],
      cerca: "boletus aereus porcino nero",
    },
    s44: {
      testo: "Detto anche Boletus reticulatus. Da maggio a ottobre, ottimo, simbionte di quercia, castagno e faggio. Si trova nelle Marche.",
      comuni: ["porcino estivo", "reticulatus"],
      cerca: "boletus aestivalis reticulatus porcino estivo marche",
    },
    s45: {
      testo: "Cuticola viscida, untuosa, raro nelle Marche, comune in zona Alpi.",
      comuni: ["porcino"],
      cerca: "boletus edulis porcino marche alpi",
    },
    s46: {
      testo: "Cappello rossastro, ottimo, simbionte di pino, faggio e abete. Raro nelle Marche.",
      comuni: ["porcino rosso"],
      cerca: "boletus pinophilus porcino rosso marche",
    },
    s47: {
      testo: "Detto anche Butyriboletus regius. Reticolo sul gambo, carne che vira leggermente all’azzurro, cappello rossastro, gambo giallo, pori gialli, poi verdi, cuticola un po’ burrosa.",
      comuni: ["boleto regio"],
      cerca: "boletus regius butyriboletus boleto regio",
    },
    s48: {
      testo: "Detta anche Tricholoma georgii. Nomi comuni: spignolo, spugnolo, spinarolo. Sapore intensissimo, farinaceo. Nell’appunto: si mangia crudo. Nasce sui prati a primavera, forma disegni geometrici sui prati (cerchi delle streghe, spignolare), spesso nasce sotto le piante spinose e per raccoglierli ci si punge. Talvolta si trova anche d’autunno. Cappello dapprima convesso poi appianato, fungo molto carnoso, gambo cilindrico, fibroso, cappello beige/marroncino ma anche giallo intenso. Fungo molto ricercato. Nell’appunto: si mangia crudo tagliato con affetta-tartufi; se si cuoce è meno buono, da usare come il tartufo. Cresce in gruppi numerosi, si può confondere con la Melanoleuca, che puzza di sapone.",
      comuni: ["spignolo", "spugnolo", "spinarolo"],
      cerca: "calocybe gambosa spignolo spugnolo spinarolo prugnolo",
    },
    s49: {
      testo: "Detto galletto, gialletto, finferlo. Mai attaccato da larve, ottimo, molto carnoso, sotto leccio.",
      comuni: ["galletto", "gialletto", "finferlo"],
      cerca: "cantharellus cibarius galletto finferlo gialletto",
    },
    s50: {
      testo: "Detto anche Craterellus lutescens. Nome comune: finferla. Autunnale, sotto pino nero, ottimo, pregiato, più scuro di Cantharellus cibarius, si può essiccare o trifolare, fungo senza carne, ha solo gambo e cappello.",
      comuni: ["finferla"],
      cerca: "cantharellus lutescens craterellus finferla",
    },
    s51: {
      testo: "Detta trombetta dei morti. Eccellente, non ha carne, ha pseudolamelle, dal grigio al nero, nasce sotto faggio, castagno, quercia. Se prende acqua inizia a puzzare, diversamente se fresco ha odore gradevole fruttato, fenolato. Ottimo fungo, fragile, cresce in gruppo.",
      comuni: ["trombetta dei morti"],
      cerca: "craterellus cornucopioides cratherellus trombetta",
    },
    s52: {
      testo: "Nasce su prati alti di montagna, cuticola color albicocca, lamelle spesse e spaziate decorrenti lungo il gambo, autunno/inverno.",
      comuni: ["galletto dei prati"],
      cerca: "cuphophyllus pratensis galletto prati",
    },
    s53: {
      testo: "Detta anche Agrocybe aegerita. Nomi comuni: pioppino, piopparello. Ottimo, parassita e saprofita, odore di mosto di vino rosso, odore fungino, cespitoso, con anello.",
      comuni: ["pioppino", "piopparello"],
      cerca: "cyclocybe aegerita agrocybe pioppino",
    },
    s54: {
      testo: "Detto anche Boletus impolitus, famiglia Boletacee, genere Hemileccinum. Cappello marroncino, gambo bianco con assenza di reticolo, odore di fenolo alla base del gambo. Pori gialli, poi giallo/verdi.",
      cerca: "hemileccinum impolitum boletus fenolo",
    },
    s55: {
      testo: "Detto carpinella, steccherino bianco o pelosello, cappello vellutato bianco così come il gambo, buono.",
      comuni: ["carpinella", "steccherino bianco", "pelosello"],
      cerca: "hydnum albidum carpinella steccherino pelosello",
      confronti: [{ appunto: "Saprofita.", scheda: "Idnacea, simbionte di latifoglie e conifere." }],
    },
    s56: {
      testo: "Colorazione giallastra, detto steccherino dorato, ottimo, carne bianca, leggermente amaro.",
      comuni: ["steccherino dorato"],
      cerca: "hydnum repandum steccherino dorato",
      confronti: [{ appunto: "Saprofita.", scheda: "Idnacea, simbionte di latifoglie e conifere." }],
    },
    s57: {
      testo: "Cappello aranciato, più piccolo degli altri due, ottimo.",
      comuni: ["steccherino"],
      cerca: "hydnum rufescens steccherino",
      confronti: [{ appunto: "Saprofita.", scheda: "Idnacea, simbionte di latifoglie e conifere." }],
    },
    s58: {
      testo: "Tutto bianco, lamelle spesse e spaziate che, se sollecitate, odorano di latte bollito. Diventano anche molto grandi, odore gradevole, detto galletto bianco, ottimo.",
      comuni: ["galletto bianco"],
      cerca: "hygrophorus penarioides galletto bianco",
    },
    s59: {
      testo: "Cuticola e gambo bianchi macchiati di rosso, non ha odore, ottimo, simbionte del leccio, carnoso, detto lirgio (lercio). Al taglio anche la carne è rosseggiante, quando invecchia tende a diventare giallo.",
      comuni: ["lirgio", "lercio", "lirgiu"],
      cerca: "hygrophorus russula lirgio lercio lirgiu russula",
    },
    s60: {
      testo: "Detta anche Clitocybe geotropa. Nome comune nell’appunto: spignolo d’inverno. Ottimo, odore di mandorle amare molto forte, si trova sui prati ma anche nel bosco, fungo grande, aspetto slanciato, cappello più piccolo del gambo, con umbone ottuso, da novembre a gennaio.",
      comuni: ["spignolo d'inverno", "imbutone"],
      cerca: "infundibulicybe geotropa clitocybe spignolo inverno imbutone",
    },
    s61: {
      testo: "Detto delizioso, lattice arancione, sotto pino, ottimo.",
      comuni: ["delizioso", "sanguinello"],
      cerca: "lactarius deliciosus delizioso sanguinello",
    },
    s62: {
      testo: "Cappello con zonature concentriche e piccole fossette chiamate scrobicoli, lattice rosso, su pineta, sapore di resina.",
      comuni: ["sanguinello"],
      cerca: "lactarius sanguifluus sanguinello lattice rosso",
    },
    s63: {
      testo: "Cappello giallastro, vira al rossastro/grigiastro. Nell’appunto è sotto Leccinellum.",
      comuni: ["porcinello"],
      cerca: "leccinellum crocipodium porcinello",
    },
    s64: {
      testo: "Nell’appunto è scritto Leccinellum aurantiacum. Gambo molto carnoso, cappello più piccolo del gambo, aranciato.",
      comuni: ["porcinello rosso"],
      cerca: "leccinum aurantiacum leccinellum porcinello",
      confronti: [{ appunto: "Leccinellum aurantiacum.", scheda: "Nella scheda ufficiale il nome è Leccinum aurantiacum." }],
    },
    s65: {
      testo: "Simile a un porcino, simbionte del pioppo. Nell’appunto il nome è scritto Diurisculum.",
      comuni: ["porcinello"],
      cerca: "leccinum durisculum duriusculum diurisculum porcinello pioppo",
      confronti: [{ appunto: "Nome scritto Diurisculum; simile a un porcino.", scheda: "Nella scheda ufficiale il nome è Leccinum durisculum. Gambo con squamette nerastre in rilievo." }],
    },
    s66: {
      testo: "Come si tocca, le squamette diventano nere, cappello aranciato.",
      comuni: ["porcinello"],
      cerca: "leccinum quercinum porcinello quercia",
    },
    s67: {
      testo: "Piccola, con umbone acuto sul cappello, vive nel bosco, molto più piccola di Macrolepiota procera, squame sul cappello e sul gambo.",
      cerca: "macrolepiota mastoidea mazza",
    },
    s68: {
      testo: "Detta ombrellone, parasole. Ottimo sia trifolato (quando è ancora chiuso, a mazza di tamburo) sia alla griglia sia impanato e fritto (quando è aperto, appianato). Il gambo va scartato. Cappello squamettato, come pure il gambo, odore forte di nocciola. Fungo ubiquitario, nasce su prato e in bosco. Carne bianca, anello scorrevole, non attaccato al gambo in un punto, doppio.",
      comuni: ["mazza di tamburo", "ombrellone", "parasole"],
      cerca: "macrolepiota procera mazza tamburo ombrellone parasole",
    },
    s69: {
      testo: "Detta gambesecca. Nasce sui prati, nei cerchi delle streghe: dove cresce non ci sono altri funghi. Cappello nocciola, color crosta di pane, lamelle molto spaziate intervallate da lamellule, gambo elastico che si butta. Nell’appunto: odore gradevole (sui quiz; in realtà di mandorle amare/anice). Reviviscente: se è quasi secco, quando prende acqua rinviene. Molto piccolo, umbone sul cappello, non ha carne.",
      comuni: ["gambesecca", "gambasecca"],
      cerca: "marasmius oreades gambesecca gambasecca",
      confronti: [{ appunto: "Odore gradevole (sui quiz; in realtà di mandorle amare/anice).", scheda: "Odore forte di mandorle amare." }],
    },
    s70: {
      testo: "Colore grigiastro, si può anche coltivare. Nell’appunto è detta saprofita.",
      comuni: ["spugnola"],
      cerca: "morchella conica spugnola",
    },
    s71: {
      testo: "Colore giallognolo, non è coltivabile. Nell’appunto è detta simbionte.",
      comuni: ["spugnola"],
      cerca: "morchella esculenta spugnola",
      confronti: [{ appunto: "Simbionte.", scheda: "Saprofita, ascomicete a forma alveolata, detta spugnola." }],
    },
    s72: {
      testo: "Su ceppaia di faggio, castagno, il gambo si scarta, crescita cespitosa, eccellente in tantissimi modi, può essere grigio ma anche bianco.",
      comuni: ["gelone", "orecchione"],
      cerca: "pleurotus ostreatus plerotus gelone orecchione",
    },
    s73: {
      testo: "Cappello rossastro ma dorato al centro, lamella bianca con filo color oro, gambo bianco. Molto comune. Ottima.",
      cerca: "russula aurea oro",
    },
    s74: {
      testo: "Comune, simbionte del faggio, cuticola violacea talvolta verdastra, untuosa, lamelle bianche lardacee, untuose. Ottima.",
      cerca: "russula cyanoxantha viola faggio",
    },
    s75: {
      testo: "Meno pregiata delle precedenti, molto sporca perché infossata nel terreno, lamelle biancastre, odore di pesce, di aringa. Detta durello o durame. Si abbina a piatti di pesce. Frequentissima.",
      comuni: ["durello", "durame"],
      cerca: "russula delica durello durame",
    },
    s76: {
      testo: "Cappello verdastro, lamelle biancastre. Sotto latifoglie, comune, sapore dolce, gradevole. Ottima.",
      cerca: "russula heterophylla verde",
    },
    s77: {
      testo: "Sotto latifoglie, cappello color carne, lamelle chiare poi con macchie di ruggine, mostra i denti, sapore di nocciola. Ottima.",
      cerca: "russula vesca nocciola denti",
    },
    s78: {
      testo: "Cappello verde opaco, con rotture e areolature (piccole chiazzette) sulla cuticola, come fosse una rete. Eccellente. Nell’appunto: anche da cruda.",
      cerca: "russula virescens verde",
    },
    s79: {
      testo: "Buon fungo commestibile, togliere la cuticola perché provoca diarrea. Senza anello.",
      comuni: ["pinarolo"],
      cerca: "suillus granulatus pinarolo",
    },
    s80: {
      testo: "Ottimo, solo su pino nero, presente nelle Marche. Con anello.",
      comuni: ["pinarolo con anello"],
      cerca: "suillus luteus pinarolo anello marche",
    },
    s81: {
      testo: "Il margine del cappello si ritira su se stesso, involuto, odore di farina, leggermente amarognolo, molto comune, chiamato fungo a giro per la forma del cappello, colore bianco, autunnale, simbionte della quercia.",
      comuni: ["fungo a giro"],
      cerca: "tricholoma acerbum fungo a giro",
    },
    s82: {
      testo: "Grigio, moretta per eccellenza, simbionte del pino. Inodore, cappello vellutato, lamelle bianche, gambo fragile.",
      comuni: ["moretta"],
      cerca: "tricholoma terreum moretta",
    },
    s83: {
      testo: "Molto comune, gambo e imenoforo giallognolo, cappello beige/rossastro, senza anello.",
      comuni: ["porcinello"],
      cerca: "xerocomus subtomentosus porcinello",
    },
  },
  extra: [
    {
      id: "tylopilus",
      nome: "Tylopilus felleus",
      allegato: "",
      etichetta: "Fuori dalle 83 specie d’esame",
      testo:
        "Detto boleto del fiele, famiglia delle Boletacee, genere Tylopilus, molto amaro. Spugna che vira col tempo dal bianco iniziale al rosa/rossiccio, comune in Trentino e Toscana, non commestibile. Nell’appunto è il sosia dei porcini. Non ci sono le fotografie ufficiali del corso.",
      comuni: ["boleto del fiele"],
      cerca: "tylopilus felleus boleto fiele porcino amaro",
    },
    {
      id: "imleria",
      nome: "Imleria badia",
      allegato: "",
      etichetta: "Fuori dalle 83 specie d’esame",
      testo:
        "Detto anche Xerocomus badius. Cappello marrone scuro, gambo come il cappello, pori verdi che al tatto virano in azzurro, simbionte di latifoglie, ottimo, si scarta il gambo perché legnoso. Non ci sono le fotografie ufficiali del corso.",
      comuni: ["badius"],
      cerca: "imleria badia xerocomus badius",
    },
  ],
  confronti: [
    {
      id: "chiodino",
      titolo: "Chiodino e sosia sul legno",
      testo: "Il chiodino cresce a cespi sul legno, con squamette sul cappello e anello giallastro. I falsi chiodini sono amari. Galerina marginata è piccola, sul legno, e nell’esame è velenosa.",
      ids: ["s41", "s20", "s21", "s07"],
      differenze: [
        "Armillaria mellea: squamette sul cappello, anello evidente, allegato 2c.",
        "Hypholoma fasciculare: niente squamette da chiodino, sapore amaro, allegato 2b.",
        "Hypholoma lateritium: cappello rosso laterizio, allegato 2b.",
        "Galerina marginata: piccola, color miele, tracce di anello, allegato 2a.",
      ],
    },
    {
      id: "porcini",
      titolo: "Porcini e boleti simili",
      testo: "I quattro porcini hanno pori prima bianchi, poi gialli, poi verdi, reticolo e carne bianca. Gli altri boleti dell’elenco d’esame si distinguono da pori, reticolo, carne e gambo.",
      ids: ["s45", "s43", "s44", "s46", "s47", "s54", "s29", "s30", "s65"],
      extra: ["tylopilus"],
      differenze: [
        "Porcini: reticolo, carne bianca immutabile, pori che diventano verdi.",
        "Tylopilus felleus: molto amaro, pori dal bianco al rosa; fuori esame, senza foto del corso.",
        "Boletus regius: pori già gialli, gambo giallo, carne che può virare.",
        "Hemileccinum impolitum: niente reticolo, odore di fenolo alla base.",
        "Rubroboletus lupinus e satanas: pori rossi, allegato 2b.",
        "Leccinum durisculum: squamette sul gambo, non reticolo da porcino.",
      ],
    },
    {
      id: "amanita",
      titolo: "Ovolo, tignosa e Amanita bianche",
      testo: "Amanita caesarea ha cappello arancio, lamelle gialle, gambo e anello gialli. Amanita phalloides ha volva a sacco e può essere verde, bianca o marrone. Le tre Amanita bianche mortali si distinguono per stagione, fibrille e ambiente.",
      ids: ["s40", "s01", "s02", "s03", "s04", "s15"],
      differenze: [
        "Amanita caesarea: lamelle, gambo e anello gialli; volva bianca; allegato 2c.",
        "Amanita phalloides: fibrille sul cappello, anello a gonnella, volva a sacco; allegato 2a.",
        "Amanita phalloides var. alba: bianca, fibrille, autunno; allegato 2a.",
        "Amanita verna: piccola, bianca, primavera, querce; allegato 2a.",
        "Amanita virosa: bianca, gambo fioccoso, ambiente alpino; allegato 2a.",
        "Amanita muscaria: cappello rosso con verruche bianche; allegato 2b.",
      ],
    },
    {
      id: "lepiota",
      titolo: "Mazza di tamburo e Lepiota",
      testo: "Macrolepiota procera è grande, con gambo zebrato e anello scorrevole. Le Lepiota d’esame sono piccole; l’anello è fragile e può cadere.",
      ids: ["s68", "s67", "s09", "s10", "s11", "s24"],
      differenze: [
        "Macrolepiota procera: grande, gambo zebrato, anello doppio scorrevole, allegato 2c.",
        "Macrolepiota mastoidea: più piccola, umbone acuto, allegato 2c.",
        "Lepiota brunneoincarnata, helveola e subincarnata: piccole, allegato 2a.",
        "Lepiota cristata: odore di caucciù, allegato 2b.",
      ],
    },
    {
      id: "morette",
      titolo: "Moretta e Tricholoma grigi",
      testo: "Tricholoma terreum è la moretta commestibile, grigia e vellutata, sotto pino. Bresadolanum e pardinum sono grigi e tossici.",
      ids: ["s82", "s33", "s34", "s18"],
      differenze: [
        "Tricholoma terreum: cappello vellutato, inodore, pineta, allegato 2c.",
        "Tricholoma bresadolanum: cappello e gambo squamettati, sapore amaro, allegato 2b.",
        "Tricholoma pardinum: più grosso, tigrato, gambo pieno, odore di farina, allegato 2b.",
        "Entoloma sinuatum: lamelle da gialle a rosa, gambo obeso, odore di farina, allegato 2b.",
      ],
    },
    {
      id: "finferlo",
      titolo: "Finferlo, Omphalotus e altri galletti",
      testo: "Il finferlo ha pieghe sotto il cappello. Omphalotus olearius ha lamelle vere e cresce sul legno. Galletto è un nome usato anche per altri due funghi.",
      ids: ["s49", "s26", "s52", "s58"],
      differenze: [
        "Cantharellus cibarius: pseudolamelle, allegato 2c.",
        "Omphalotus olearius: lamelle decorrenti, cespi sul legno, allegato 2b.",
        "Cuphophyllus pratensis: galletto dei prati, lamelle vere, prati di montagna, allegato 2c.",
        "Hygrophorus penarioides: galletto bianco, odore di latte bollito, allegato 2c.",
      ],
    },
    {
      id: "spugnole",
      titolo: "Spugnole, falsa spugnola e spignolo",
      testo: "Le Morchella hanno la mitra a nido d’ape. Gyromitra esculenta ha aspetto di cervello ed è velenosa. Spignolo e spugnolo sono nomi vicini, ma Calocybe gambosa è un altro fungo.",
      ids: ["s71", "s70", "s08", "s48", "s60"],
      differenze: [
        "Morchella esculenta e Morchella conica: alveoli, primavera, allegato 2c.",
        "Gyromitra esculenta: aspetto cerebriforme, allegato 2a.",
        "Calocybe gambosa: spignolo, lamelle, prati a primavera, allegato 2c.",
        "Infundibulicybe geotropa: spignolo d’inverno, imbuto, allegato 2c.",
      ],
    },
    {
      id: "russule",
      titolo: "Russule simili e lattari bianchi",
      testo: "Cyanoxantha e torulosa possono essere violacee. Heterophylla e virescens sono verdastre. Russula delica e Lactarius piperatus sono bianche e grandi.",
      ids: ["s74", "s32", "s76", "s78", "s75", "s23"],
      differenze: [
        "Russula cyanoxantha: lamelle lardacee, allegato 2c.",
        "Russula torulosa: gambo violaceo, sapore acre, pineta, allegato 2b.",
        "Russula heterophylla: verde giallastro, sapore dolce, allegato 2c.",
        "Russula virescens: verde opaco, cuticola a rete, allegato 2c.",
        "Russula delica: odore di pesce, allegato 2c.",
        "Lactarius piperatus: lattice bianco, lamelle fittissime, allegato 2b.",
      ],
    },
    {
      id: "prati",
      titolo: "Funghi dei prati che si somigliano",
      testo: "Calocybe gambosa, Marasmius oreades e Clitocybe dealbata possono comparire sull’erba. Solo dealbata è tossica.",
      ids: ["s48", "s69", "s17"],
      differenze: [
        "Calocybe gambosa: carnoso, odore di farina, primavera, allegato 2c.",
        "Marasmius oreades: piccolo, gambo elastico, cerchi delle streghe, allegato 2c.",
        "Clitocybe dealbata: piccolo, bianco, sindrome muscarinica, allegato 2b.",
      ],
    },
    {
      id: "agaricus",
      titolo: "Prataioli gialli e prataioli rossi",
      testo: "L’ingiallimento da solo non dice se un Agaricus è commestibile. Contano odore, colore in sezione e radichette.",
      ids: ["s36", "s39", "s14", "s38", "s37", "s13"],
      differenze: [
        "Agaricus arvensis: anice, anello a ruota dentata, ingiallisce, allegato 2c.",
        "Agaricus crocodilinus: squame da coccodrillo, mandorle amare, allegato 2c.",
        "Agaricus xanthodermus: fenolo, giallo oro, allegato 2b.",
        "Agaricus campestris e bitorquis: carne che arrossa, odore fungino, allegato 2c.",
        "Agaricus bresadolanus: radichette alla base, allegato 2b.",
      ],
    },
    {
      id: "gialli",
      titolo: "Tricholoma gialli",
      testo: "Tricholoma sulphureum e Tricholoma equestre sono tutti e due gialli. L’odore e l’allegato li separano.",
      ids: ["s35", "s12"],
      differenze: [
        "Tricholoma sulphureum: odore forte di zolfo, allegato 2b.",
        "Tricholoma equestre: odore di farina, squamette sull’umbone, allegato 2a.",
      ],
    },
  ],
  percorso: [
    {
      id: "velenosi",
      titolo: "Prima i 12 velenosi",
      testo: "Allegato 2a. Sono le specie da riconoscere per prime.",
      ids: ["s01", "s02", "s03", "s04", "s05", "s06", "s07", "s08", "s09", "s10", "s11", "s12"],
    },
    {
      id: "somiglianze",
      titolo: "Poi le somiglianze",
      testo: "I funghi che si raccolgono di più, messi accanto ai sosia.",
      confronti: ["chiodino", "porcini", "amanita", "lepiota", "morette", "finferlo", "spugnole"],
    },
    {
      id: "generi",
      titolo: "Poi i generi",
      testo: "Il resto degli appunti, genere per genere.",
    },
  ],
};
