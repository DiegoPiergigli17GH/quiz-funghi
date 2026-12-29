(function () {
  const SPECIES = window.SPECIES || [];
  const { grade, shuffle, pickQuiz, pickHint } = window.Valuta;

  const DOMANDE = window.DOMANDE || [];
  const AMBIGUE = window.AMBIGUE || [];
  const DANIELE = window.DANIELE || { intro: "", glossario: [], gruppi: [], note: {}, extra: [], confronti: [], percorso: [] };
  const GRUPPI = [
    { id: "A", short: "Biologia", name: "Gruppo A, biologia ed ecologia" },
    { id: "B", short: "Morfologia", name: "Gruppo B, morfologia e specie fungine" },
    { id: "C", short: "Tossicologia", name: "Gruppo C, tossicologia e ispettorato" },
    { id: "D", short: "Normativa", name: "Gruppo D, normativa sulla raccolta" },
    { id: "E", short: "Ambiente", name: "Gruppo E, tutela della flora e dell’ambiente" },
  ];
  const gruppiKey = "funghi-gruppi";
  const ambigueKey = "funghi-ambigue";
  const ambiguePoolKey = "funghi-ambigue-pool";
  const storicoKey = "funghi-specie-storico";
  const teoriaStoricoKey = "funghi-teoria-storico";
  const sessioniKey = "funghi-sessioni";
  let ambigueOn = localStorage.getItem(ambigueKey) === "1";
  const FAMIGLIE = [
    { id: "Be", short: "Porcini", words: "porcini porcino boletus boleti boletacee boletaceae edulis", quick: true },
    { id: "Lg", short: "Porcinelli", words: "porcinelli porcinello leccinum leccinellum hemileccinum boleti boletacee boletaceae", quick: true },
    { id: "Sg", short: "Suillus", words: "suillus pinaroli pinarolo boleti boletacee boletaceae", quick: true },
    { id: "Xb", short: "Xerocomus", words: "xerocomus porcinello boleti boletacee boletaceae boletus subtomentosus", quick: true },
    { id: "Bu", short: "Boleto regio", words: "boleto regio boletus butyriboletus boleti boletacee boletaceae", quick: true },
    { id: "RL", short: "Russule e lattari", words: "russula russule lactarius lattari", quick: true },
    { id: "Cc", short: "Finferli", words: "finferli cantharellus giallino", quick: true },
    { id: "Am", short: "Chiodino", words: "chiodino armillaria", quick: true },
    { id: "Ac", short: "Ovolo", words: "ovolo amanita caesarea", quick: true },
    { id: "Ag", short: "Prataioli", words: "prataioli agaricus", quick: true },
    { id: "Mp", short: "Mazze di tamburo", words: "mazze tamburo macrolepiota", quick: true },
    { id: "Mg", short: "Spugnole", words: "spugnole morchella morchelle", quick: true },
    { id: "Tr", short: "Tricholoma", words: "tricholoma morette", quick: true },
    { id: "Hr", short: "Steccherini", words: "steccherini hydnum", quick: false },
    { id: "Cr", short: "Trombetta", words: "trombetta craterellus", quick: false },
    { id: "Mo", short: "Gambasecca", words: "gambasecca marasmius", quick: false },
    { id: "Au", short: "Orecchio di Giuda", words: "orecchio giuda auricularia", quick: false },
    { id: "Ca", short: "Spignolo", words: "spignolo calocybe", quick: false },
    { id: "Cu", short: "Galletto", words: "galletto cuphophyllus", quick: false },
    { id: "Cy", short: "Pioppino", words: "pioppino cyclocybe agrocybe", quick: false },
    { id: "Hy", short: "Igrofori", words: "igrofori hygrophorus", quick: false },
    { id: "Pl", short: "Orecchione", words: "orecchione pleurotus", quick: false },
    { id: "Amanita", short: "Amanita", words: "amanita", quick: false },
    { id: "Cortinarius", short: "Cortinarius", words: "cortinarius", quick: false },
    { id: "Galerina", short: "Galerina", words: "galerina", quick: false },
    { id: "Gyromitra", short: "Gyromitra", words: "gyromitra", quick: false },
    { id: "Lepiota", short: "Lepiota", words: "lepiota", quick: false },
    { id: "Clitocybe", short: "Clitocybe", words: "clitocybe", quick: false },
    { id: "Entoloma", short: "Entoloma", words: "entoloma", quick: false },
    { id: "Hebeloma", short: "Hebeloma", words: "hebeloma", quick: false },
    { id: "Hypholoma", short: "Hypholoma", words: "hypholoma falsi chiodini", quick: false },
    { id: "Inocybe", short: "Inocybe", words: "inocybe", quick: false },
    { id: "Mycena", short: "Mycena", words: "mycena", quick: false },
    { id: "Omphalotus", short: "Omphalotus", words: "omphalotus", quick: false },
    { id: "Paxillus", short: "Paxillus", words: "paxillus", quick: false },
    { id: "Ramaria", short: "Ramaria", words: "ramaria", quick: false },
    { id: "Rubroboletus", short: "Rubroboletus", words: "rubroboletus boletus boleti boletacee boletaceae satanas lupinus", quick: false },
    { id: "Infundibulicybe", short: "Infundibulicybe", words: "infundibulicybe clitocybe geotropa imbutone", quick: false },
  ];
  const famiglieKey = "funghi-famiglie";
  let famiglieScelte = readFamiglie();
  let famiglieAperte = true;
  let famigliaCerca = "";
  let famigliaCercaFocus = false;
  let gruppiScelti = readGruppi();
  const storeKey = "funghi-allegato";
  const levelKey = "funghi-livello";
  let showAllegato = localStorage.getItem(storeKey) !== "0";
  const allegatoKey = "funghi-allegati";
  const savedLevel = localStorage.getItem(levelKey);
  let livello = savedLevel === "studio" || savedLevel === "base" ? savedLevel : "esame";
  let allegatiScelti = readAllegati();
  let session = null;
  const studioAllegatiKey = "funghi-studio-allegati";
  let studioCerca = "";
  let studioCercaFocus = false;
  let studioAllegati = readStudioAllegati();
  let studioVista = null;
  const app = document.getElementById("app");

  const modeCopy = {
    continuo: { title: "Riconoscimento" },
    nove: { title: "Riconoscimento" },
    cinquanta: { title: "Riconoscimento" },
    errori: { title: "Specie da rivedere" },
  };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char]));
  }

  function conto(n, one, many) {
    return n + " " + (n === 1 ? one : many);
  }

  function setAllegato(on) {
    showAllegato = on;
    localStorage.setItem(storeKey, on ? "1" : "0");
    const badge = document.querySelector(".badge");
    if (badge) badge.hidden = !on;
  }

  function readFamiglie() {
    const known = FAMIGLIE.map((item) => item.id);
    const saved = localStorage.getItem(famiglieKey);
    if (saved == null || saved === "" || saved === "*") return known.slice();
    if (saved === "-") return [];
    return saved.split(",").filter((id) => known.indexOf(id) >= 0);
  }

  function famiglieTutte() {
    return FAMIGLIE.every((item) => famiglieScelte.indexOf(item.id) >= 0);
  }

  function saveFamiglie() {
    const value = !famiglieScelte.length ? "-" : famiglieTutte() ? "*" : famiglieScelte.join(",");
    localStorage.setItem(famiglieKey, value);
  }

  function readGruppi() {
    const saved = localStorage.getItem(gruppiKey);
    const known = ["A", "B", "C", "D", "E"];
    if (!saved) return known.slice();
    const chosen = saved.split(",").filter((id) => known.indexOf(id) >= 0);
    return chosen.length ? chosen : known.slice();
  }

  function readAmbiguePool() {
    const known = {};
    DOMANDE.forEach((item) => {
      known[item.id] = true;
    });
    const saved = localStorage.getItem(ambiguePoolKey);
    if (saved == null) return AMBIGUE.filter((id) => known[id]);
    if (saved === "-") return [];
    return saved.split(",").filter((id) => known[id]);
  }

  function saveAmbiguePool(ids) {
    localStorage.setItem(ambiguePoolKey, ids.length ? ids.join(",") : "-");
  }

  function toggleAmbiguo(id) {
    const pool = readAmbiguePool();
    const index = pool.indexOf(id);
    if (index >= 0) pool.splice(index, 1);
    else pool.push(id);
    saveAmbiguePool(pool);
    if (session && session.poolIds) {
      const at = session.poolIds.indexOf(id);
      if (index >= 0 && at >= 0) session.poolIds.splice(at, 1);
      else if (index < 0 && at < 0) session.poolIds.push(id);
    }
    paintAmbiguo();
  }

  function paintAmbiguo() {
    const button = document.getElementById("ambiguo");
    if (!button || !session || !session.question) return;
    const on = readAmbiguePool().indexOf(session.question.id) >= 0;
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.innerHTML = on ? 'Ambiguo <span class="tick" aria-hidden="true">✓</span>' : "Ambiguo";
  }

  function theoryPool() {
    if (ambigueOn) {
      const ids = readAmbiguePool();
      return DOMANDE.filter((item) => ids.indexOf(item.id) >= 0);
    }
    return DOMANDE.filter((item) => {
      if (gruppiScelti.indexOf(item.group) < 0) return false;
      if (item.group !== "B" || famiglieTutte()) return true;
      if (item.topic === "gen") return false;
      return famiglieScelte.indexOf(item.topic) >= 0;
    });
  }

  function saveGruppi() {
    localStorage.setItem(gruppiKey, gruppiScelti.join(","));
  }

  function groupLabel(id) {
    const found = GRUPPI.find((item) => item.id === id);
    return found ? found.name : id;
  }

  function readAllegati() {
    const saved = localStorage.getItem(allegatoKey);
    const known = ["2a", "2b", "2c"];
    if (!saved) return known.slice();
    const chosen = saved.split(",").filter((id) => known.indexOf(id) >= 0);
    return chosen.length ? chosen : known.slice();
  }

  function readStudioAllegati() {
    const saved = localStorage.getItem(studioAllegatiKey);
    const known = ["2a", "2b", "2c"];
    if (!saved) return known.slice();
    const chosen = saved.split(",").filter((id) => known.indexOf(id) >= 0);
    return chosen.length ? chosen : known.slice();
  }

  function saveStudioAllegati() {
    localStorage.setItem(studioAllegatiKey, studioAllegati.join(","));
  }

  function pool() {
    return SPECIES.filter(
      (item) =>
        allegatiScelti.indexOf(item.allegato) >= 0 &&
        famiglieScelte.indexOf(item.famiglia) >= 0
    );
  }

  function saveAllegati() {
    localStorage.setItem(allegatoKey, allegatiScelti.join(","));
  }

  function photoCount() {
    return SPECIES.reduce((sum, item) => sum + item.photos.length, 0);
  }

  function livelloNote() {
    if (livello === "base") return "Vedi le caratteristiche della scheda e puoi chiedere un indizio: genere o specie.";
    if (livello === "studio") return "Puoi chiedere un indizio: esce il genere oppure la specie.";
    return "Scrivi genere e specie, senza caratteristiche e senza indizio.";
  }

  function fotoNote() {
    const count = pool().length;
    if (!allegatiScelti.length) return "Scegli almeno un allegato.";
    if (!famiglieScelte.length) return "Scegli almeno un gruppo di specie.";
    if (!count) return "Nessuna specie con questa combinazione.";
    if (allegatiScelti.length === 3 && famiglieTutte()) return count + " specie.";
    if (famiglieTutte()) return count + " specie negli allegati scelti.";
    return count + " specie nei gruppi scelti.";
  }

  function readStorico() {
    const saved = localStorage.getItem(storicoKey);
    if (!saved) return {};
    try {
      const data = JSON.parse(saved);
      return data && typeof data === "object" ? data : {};
    } catch (error) {
      return {};
    }
  }

  function recordSpecies(id, correct) {
    const data = readStorico();
    const row = data[id] && data[id].length === 2 ? data[id] : [0, 0];
    if (correct) row[0] += 1;
    else row[1] += 1;
    data[id] = row;
    localStorage.setItem(storicoKey, JSON.stringify(data));
    noteSession();
  }

  function specieDeboli() {
    const data = readStorico();
    return Object.keys(data)
      .map((id) => {
        const species = SPECIES.find((item) => item.id === id);
        const row = data[id];
        if (!species || !row || row.length !== 2) return null;
        const ok = row[0] || 0;
        const bad = row[1] || 0;
        return { id: id, name: species.name, ok: ok, bad: bad, attempts: ok + bad };
      })
      .filter((item) => item && item.bad > 0)
      .sort((a, b) => b.bad - a.bad || b.bad / b.attempts - a.bad / a.attempts || a.name.localeCompare(b.name, "it"));
  }

  function readTeoriaStorico() {
    const saved = localStorage.getItem(teoriaStoricoKey);
    if (!saved) return {};
    try {
      const data = JSON.parse(saved);
      return data && typeof data === "object" ? data : {};
    } catch (error) {
      return {};
    }
  }

  function recordTheory(id, correct) {
    const data = readTeoriaStorico();
    const row = data[id] && data[id].length === 2 ? data[id] : [0, 0];
    if (correct) row[0] += 1;
    else row[1] += 1;
    data[id] = row;
    localStorage.setItem(teoriaStoricoKey, JSON.stringify(data));
    noteSession();
  }

  function domandeDeboli() {
    const data = readTeoriaStorico();
    return Object.keys(data)
      .map((id) => {
        const question = DOMANDE.find((item) => item.id === id);
        const row = data[id];
        if (!question || !row || row.length !== 2) return null;
        const ok = row[0] || 0;
        const bad = row[1] || 0;
        return { id: id, name: question.q, ok: ok, bad: bad, attempts: ok + bad };
      })
      .filter((item) => item && item.bad > 0)
      .sort((a, b) => b.bad - a.bad || b.bad / b.attempts - a.bad / a.attempts || a.name.localeCompare(b.name, "it"));
  }

  function readSessioni() {
    const saved = localStorage.getItem(sessioniKey);
    if (!saved) return { foto: 0, teoria: 0 };
    try {
      const data = JSON.parse(saved);
      return {
        foto: data && data.foto ? data.foto : 0,
        teoria: data && data.teoria ? data.teoria : 0,
      };
    } catch (error) {
      return { foto: 0, teoria: 0 };
    }
  }

  function noteSession() {
    if (!session || session.counted) return;
    session.counted = true;
    const data = readSessioni();
    if (session.kind === "teoria") data.teoria += 1;
    else data.foto += 1;
    localStorage.setItem(sessioniKey, JSON.stringify(data));
  }

  function sumRows(data) {
    let ok = 0;
    let bad = 0;
    Object.keys(data).forEach((id) => {
      const row = data[id];
      if (!row || row.length !== 2) return;
      ok += row[0] || 0;
      bad += row[1] || 0;
    });
    return { ok: ok, bad: bad, attempts: ok + bad };
  }

  function reviewButton(id, label) {
    return '<button class="review" type="button" id="' + id + '">' + esc(label) + "</button>";
  }

  function weakList(items) {
    if (!items.length) return "<p>Nessun errore salvato.</p>";
    return (
      '<ul class="weak-list">' +
      items
        .map(
          (item) =>
            "<li><b>" +
            esc(item.name) +
            "</b> " +
            esc((item.bad === 1 ? "1 sbagliata" : item.bad + " sbagliate") + " su " + item.attempts) +
            "</li>"
        )
        .join("") +
      "</ul>"
    );
  }

  function theoryExamReady() {
    return !ambigueOn && gruppiScelti.length === 5 && famiglieTutte() && theoryPool().length >= 30;
  }

  function theoryNote() {
    const count = theoryPool().length;
    if (ambigueOn) return count ? count + " domande ambigue." : "Non ci sono domande ambigue.";
    if (!gruppiScelti.length || !count) return "Scegli almeno un gruppo.";
    if (gruppiScelti.length === 5 && famiglieTutte()) return "523 domande, tutti i gruppi.";
    if (gruppiScelti.indexOf("B") >= 0 && !famiglieTutte()) {
      return count + " domande. Nel gruppo B restano solo i gruppi di specie scelti nel riconoscimento.";
    }
    if (count < 30) return count + " domande: la simulazione le comprende tutte.";
    return count + " domande nei gruppi scelti.";
  }

  function famNote() {
    if (famiglieTutte()) return "Tutti i gruppi di specie.";
    if (!famiglieScelte.length) return "Scegli almeno un gruppo di specie.";
    const names = FAMIGLIE.filter((item) => famiglieScelte.indexOf(item.id) >= 0).map((item) => item.short);
    if (names.length <= 3) return names.join(", ") + ".";
    return names.length + " gruppi di specie.";
  }

  function testoCerca(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function nomiDellaSpecie(species) {
    const bits = [species.name].concat(species.common || []);
    (species.answers || []).forEach((pair) => bits.push(pair.join(" ")));
    (species.traits || []).forEach((trait) => {
      const found = String(trait).match(/dett[oa]\s+[«“"]([^»”"]+)/i);
      if (found) bits.push(found[1]);
    });
    return bits;
  }

  function testoCorrisponde(text, query) {
    const hay = testoCerca(text);
    if (query.indexOf(" ") >= 0) return hay.indexOf(query) >= 0;
    return hay.split(/[^a-z0-9]+/).some((token) => token.indexOf(query) === 0);
  }

  function gruppoCorrisponde(item, query) {
    if (testoCorrisponde(item.short + " " + item.id + " " + (item.words || ""), query)) return true;
    return SPECIES.some((species) => {
      if (species.famiglia !== item.id) return false;
      return nomiDellaSpecie(species).some((name) => testoCorrisponde(name, query));
    });
  }

  function gruppiCercati() {
    const query = testoCerca(famigliaCerca).trim();
    if (!query) return [];
    return FAMIGLIE.filter((item) => gruppoCorrisponde(item, query));
  }

  function gruppiVisibili() {
    const query = testoCerca(famigliaCerca).trim();
    if (query) return gruppiCercati();
    return FAMIGLIE.filter((item) => item.quick || (!famiglieTutte() && famiglieScelte.indexOf(item.id) >= 0));
  }

  function etichettaGruppo(item) {
    if (item.id.length <= 2) return "<b>" + esc(item.id) + "</b> " + esc(item.short);
    return esc(item.short);
  }

  function goButton(attrs, title, sub, solid, enabled) {
    return (
      '<button class="start' +
      (solid ? " solid" : "") +
      '" type="button" ' +
      attrs +
      (enabled ? "" : " disabled") +
      ' aria-label="' +
      esc(title + ", " + sub) +
      '"><b>' +
      esc(title) +
      "</b><small>" +
      esc(sub) +
      "</small></button>"
    );
  }

  function renderHome() {
    const y = window.scrollY;
    const fotoCount = pool().length;
    const theoryCount = theoryPool().length;
    const nine = Math.min(9, fotoCount);
    const fifty = Math.min(50, fotoCount);
    const thirty = Math.min(30, theoryCount);
    app.innerHTML =
      '<header class="home-head">' +
      "<h1>Quiz funghi</h1>" +
      '<div class="home-sub"><p>Riconoscimento dalle fotografie, domande di teoria e appunti del corso.</p>' +
      '<button class="analytics-btn" type="button" id="open-analytics">Analytics</button></div>' +
      "</header>" +
      '<section class="sheet home-card" data-card="foto">' +
      '<h2>Riconoscimento</h2>' +
      '<p class="card-lead">Guardi le fotografie e scrivi il nome scientifico.</p>' +
      '<p class="field-label">Allegati</p>' +
      '<div class="chips">' +
      chipBox("allegato-scelta", "2a", "<b>2a</b> Velenosi", allegatiScelti.indexOf("2a") >= 0) +
      chipBox("allegato-scelta", "2b", "<b>2b</b> Tossici", allegatiScelti.indexOf("2b") >= 0) +
      chipBox("allegato-scelta", "2c", "<b>2c</b> Commestibili", allegatiScelti.indexOf("2c") >= 0) +
      "</div>" +
      '<p class="field-note" id="allegati-note">' + esc(fotoNote()) + "</p>" +
      '<div class="label-row"><p class="field-label">Gruppi di specie</p>' +
      '<button class="linkish" type="button" id="fam-toggle">' +
      (famiglieAperte ? "Chiudi" : "Scegli") +
      "</button></div>" +
      '<p class="field-note" id="fam-note">' + esc(famNote()) + "</p>" +
      (famiglieAperte
        ? '<div class="fam-search">' +
          '<input id="fam-cerca" type="search" autocomplete="off" placeholder="Cerca un gruppo, per esempio Suillus" value="' +
          esc(famigliaCerca) +
          '">' +
          '<button class="review fam-pick" type="button" id="fam-pick"' +
          (famigliaCerca.trim() ? "" : " disabled") +
          ">Seleziona questi</button></div>" +
          '<p class="field-note" id="fam-cerca-note">' +
          esc(
            famigliaCerca.trim()
              ? gruppiCercati().length
                ? gruppiCercati().length + (gruppiCercati().length === 1 ? " gruppo trovato." : " gruppi trovati.")
                : "Nessun gruppo con questo nome."
              : "Qui sotto ci sono i gruppi più usati. Gli altri si trovano con la ricerca."
          ) +
          "</p>" +
          '<div class="chips fam-chips">' +
          gruppiVisibili()
            .map((item) =>
              chipBox("famiglia-scelta", item.id, etichettaGruppo(item), famiglieScelte.indexOf(item.id) >= 0)
            )
            .join("") +
          '<button class="linkish" type="button" id="fam-all">Tutti</button>' +
          '<button class="linkish" type="button" id="fam-none">Nessuno</button></div>'
        : "") +
      '<p class="field-label">Livello</p>' +
      '<div class="seg">' +
      segRadio("base", "Base") +
      segRadio("studio", "Studio") +
      segRadio("esame", "Esame") +
      "</div>" +
      '<p class="field-note" id="livello-note">' + esc(livelloNote()) + "</p>" +
      '<label class="quiet"><input type="checkbox" id="allegato"' +
      (showAllegato ? " checked" : "") +
      "><span>Nella domanda indica se la specie è velenosa, tossica o commestibile.</span></label>" +
      '<div class="starts">' +
      goButton('data-mode="continuo"', "Libero", "finché vuoi", true, fotoCount > 0) +
      goButton('data-mode="nove"', String(nine || 9), fotoCount && fotoCount < 9 ? "tutte" : allegatiScelti.length === 3 ? "tre per allegato" : "domande", false, fotoCount > 0) +
      goButton('data-mode="cinquanta"', String(fifty || 50), fotoCount && fotoCount < 50 ? "tutte" : "domande", false, fotoCount > 0) +
      "</div>" +
      (specieDeboli().length ? reviewButton("ripassa-deboli", "Ripassa le specie che sbagli più spesso") : "") +
      "</section>" +
      '<section class="sheet home-card" data-card="teoria">' +
      "<h2>Teoria</h2>" +
      '<p class="card-lead">Ogni domanda ha tre risposte.</p>' +
      '<p class="field-label">Gruppi</p>' +
      '<div class="chips">' +
      GRUPPI.map((item) =>
        chipBox(
          "gruppo-scelta",
          item.id,
          "<b>" + item.id + "</b> " + esc(item.short),
          gruppiScelti.indexOf(item.id) >= 0,
          ambigueOn
        )
      ).join("") +
      chipBox("ambigua-scelta", "ambigue", "Ambigue", ambigueOn) +
      "</div>" +
      '<p class="field-note" id="gruppi-note">' + esc(theoryNote()) + "</p>" +
      '<div class="starts">' +
      goButton('data-theory="continuo"', "Libero", "finché vuoi", true, theoryCount > 0) +
      goButton('data-theory="trenta"', String(thirty || 30), theoryExamReady() ? "massimo 3 errori" : theoryCount && theoryCount < 30 ? "tutte" : "domande", false, theoryCount > 0) +
      "</div>" +
      (domandeDeboli().length ? reviewButton("ripassa-teoria", "Ripassa le domande che sbagli più spesso") : "") +
      "</section>" +
      '<section class="sheet home-card" data-card="studio">' +
      "<h2>Studia con Daniele</h2>" +
      '<p class="card-lead">Appunti del corso, genere per genere, con le fotografie e le schede ufficiali.</p>' +
      '<div class="starts studio-start">' +
      goButton('id="open-studio"', "Apri", "gli appunti", true, true) +
      "</div></section>";
    window.scrollTo(0, y);
    document.getElementById("allegato").addEventListener("change", (event) => {
      setAllegato(event.target.checked);
    });
    document.getElementById("open-analytics").addEventListener("click", renderAnalytics);
    document.getElementById("open-studio").addEventListener("click", () => {
      studioCerca = "";
      renderStudioHome();
    });
    const ripassa = document.getElementById("ripassa-deboli");
    if (ripassa) {
      ripassa.addEventListener("click", () => start("errori", specieDeboli().slice(0, 5).map((item) => item.id)));
    }
    const ripassaTeoria = document.getElementById("ripassa-teoria");
    if (ripassaTeoria) {
      ripassaTeoria.addEventListener("click", () =>
        startTheory("errori", domandeDeboli().slice(0, 5).map((item) => item.id))
      );
    }
    app.querySelectorAll("[data-mode]").forEach((button) => {
      button.addEventListener("click", () => start(button.dataset.mode));
    });
    app.querySelectorAll('input[name="livello"]').forEach((input) => {
      input.addEventListener("change", () => {
        if (!input.checked) return;
        livello = input.value === "studio" || input.value === "base" ? input.value : "esame";
        localStorage.setItem(levelKey, livello);
        document.getElementById("livello-note").textContent = livelloNote();
      });
    });
    app.querySelectorAll('input[name="allegato-scelta"]').forEach((input) => {
      input.addEventListener("change", () => {
        toggleList(allegatiScelti, input.value, input.checked);
        allegatiScelti.sort();
        saveAllegati();
        renderHome();
      });
    });
    app.querySelectorAll('input[name="gruppo-scelta"]').forEach((input) => {
      input.addEventListener("change", () => {
        toggleList(gruppiScelti, input.value, input.checked);
        gruppiScelti.sort();
        saveGruppi();
        renderHome();
      });
    });
    app.querySelectorAll('input[name="famiglia-scelta"]').forEach((input) => {
      input.addEventListener("change", () => {
        famiglieAperte = true;
        toggleList(famiglieScelte, input.value, input.checked);
        saveFamiglie();
        renderHome();
      });
    });
    const famToggle = document.getElementById("fam-toggle");
    if (famToggle) {
      famToggle.addEventListener("click", () => {
        famiglieAperte = !famiglieAperte;
        renderHome();
      });
    }
    const famCerca = document.getElementById("fam-cerca");
    if (famCerca) {
      famCerca.addEventListener("input", () => {
        famigliaCerca = famCerca.value;
        famigliaCercaFocus = true;
        renderHome();
      });
      famCerca.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        const found = gruppiCercati();
        if (!found.length) return;
        famiglieScelte = found.map((item) => item.id);
        saveFamiglie();
        renderHome();
      });
      if (famigliaCercaFocus) {
        famCerca.focus();
        const end = famCerca.value.length;
        famCerca.setSelectionRange(end, end);
        famigliaCercaFocus = false;
      }
    }
    const famPick = document.getElementById("fam-pick");
    if (famPick) {
      famPick.addEventListener("click", () => {
        const found = gruppiCercati();
        if (!found.length) return;
        famiglieScelte = found.map((item) => item.id);
        saveFamiglie();
        renderHome();
      });
    }
    const famAll = document.getElementById("fam-all");
    if (famAll) {
      famAll.addEventListener("click", () => {
        famiglieScelte = FAMIGLIE.map((item) => item.id);
        famigliaCerca = "";
        famiglieAperte = false;
        saveFamiglie();
        renderHome();
      });
    }
    const famNone = document.getElementById("fam-none");
    if (famNone) {
      famNone.addEventListener("click", () => {
        famiglieScelte = [];
        famiglieAperte = true;
        saveFamiglie();
        renderHome();
      });
    }
    const ambigua = app.querySelector('input[name="ambigua-scelta"]');
    if (ambigua) {
      ambigua.addEventListener("change", () => {
        ambigueOn = ambigua.checked;
        localStorage.setItem(ambigueKey, ambigueOn ? "1" : "0");
        renderHome();
      });
    }
    app.querySelectorAll("[data-theory]").forEach((button) => {
      button.addEventListener("click", () => startTheory(button.dataset.theory));
    });
  }

  function toggleList(list, id, on) {
    const index = list.indexOf(id);
    if (on && index < 0) list.push(id);
    if (!on && index >= 0) list.splice(index, 1);
  }

  function chipBox(name, value, html, on, disabled) {
    return (
      '<label class="chip"><input type="checkbox" name="' +
      name +
      '" value="' +
      value +
      '"' +
      (on ? " checked" : "") +
      (disabled ? " disabled" : "") +
      "><span>" +
      html +
      "</span></label>"
    );
  }

  function segRadio(value, label) {
    return (
      '<label><input type="radio" name="livello" value="' +
      value +
      '"' +
      (livello === value ? " checked" : "") +
      "><span>" +
      label +
      "</span></label>"
    );
  }

  function start(mode, ids) {
    if (!(ids && ids.length) && !pool().length) {
      const note = document.getElementById("allegati-note");
      if (note) note.textContent = fotoNote();
      return;
    }
    let queue;
    if (ids && ids.length) {
      const wanted = new Set(ids);
      queue = shuffle(SPECIES.filter((item) => wanted.has(item.id)));
      mode = "errori";
    } else {
      queue = pickQuiz(pool(), mode);
    }
    session = {
      mode,
      queue,
      cursor: 0,
      bag: mode === "continuo" ? queue.slice() : null,
      results: [],
      species: null,
      photo: 0,
      revealed: false,
      lastId: null,
      level: livello,
      currentHint: null,
      allegati: allegatiScelti.slice(),
      famiglie: famiglieScelte.slice(),
    };
    if (mode === "continuo") nextContinuous();
    else session.species = queue[0];
    preload(session.species);
    renderQuestion();
  }

  function nextContinuous() {
    const allowed = session.allegati || ["2a", "2b", "2c"];
    const families = session.famiglie || FAMIGLIE.map((item) => item.id);
    const source = () =>
      SPECIES.filter(
        (item) => allowed.indexOf(item.allegato) >= 0 && families.indexOf(item.famiglia) >= 0
      );
    if (!session.bag.length) {
      session.bag = shuffle(source().filter((item) => item.id !== session.lastId));
      if (!session.bag.length) session.bag = shuffle(source());
    }
    const next = session.bag.pop();
    session.species = next;
    session.lastId = next.id;
  }

  function preload(species) {
    if (!species) return;
    species.photos.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }

  function currentTotal() {
    if (session.mode === "continuo") return null;
    return session.queue.length;
  }

  function renderQuestion() {
    const species = session.species;
    const answered = session.results.length;
    const total = currentTotal();
    const position = session.mode === "continuo" ? answered + 1 : session.cursor + 1;
    const place = total ? "Domanda " + position + " di " + total : "Domanda " + position;
    const right = session.results.filter((item) => item.correct).length;
    const wrong = answered - right;
    app.innerHTML =
      '<section class="sheet">' +
      '<div class="top"><p>' +
      esc(modeCopy[session.mode].title) +
      "</p><p>" +
      esc(place) +
      "</p></div>" +
      '<p class="scoreline">' +
      esc(conto(right, "giusta", "giuste")) +
      " · " +
      esc(conto(wrong, "sbagliata", "sbagliate")) +
      "</p>" +
      '<label class="mini"><input type="checkbox" id="allegato-q"' +
      (showAllegato ? " checked" : "") +
      "> Mostra l’allegato</label>" +
      '<p class="badge" data-allegato="' +
      esc(species.allegato) +
      '"' +
      (showAllegato ? "" : " hidden") +
      ">" +
      esc(species.label) +
      "</p>" +
      '<h1 class="question-title">Che fungo è?</h1>' +
      '<div class="frame" id="frame">' +
      '<button class="nav prev" type="button" aria-label="Foto precedente">‹</button>' +
      '<img class="photo" alt="" draggable="false">' +
      '<button class="nav next" type="button" aria-label="Foto successiva">›</button>' +
      "</div>" +
      '<div class="film"><div class="dots" id="dots"></div><p class="count" id="count"></p></div>' +
      traitsDuringQuestion(species) +
      '<form id="answer">' +
      '<label for="nome">Nome scientifico</label>' +
      '<input id="nome" name="nome" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Amanita phalloides">' +
      '<p class="hint" id="hint"></p>' +
      '<p class="indizio" id="indizio" hidden></p>' +
      '<div class="row"><button class="primary" type="submit">Controlla</button>' +
      (conIndizio()
        ? '<button class="ghost" type="button" id="ask-hint">Indizio</button>'
        : "") +
      '<button class="texty" type="button" id="stop">Chiudi e vedi il resoconto</button></div>' +
      "</form>" +
      '<div id="after" hidden></div>' +
      "</section>";
    session.photoOrder = shuffle(species.photos.map((_, index) => index));
    session.photo = 0;
    session.revealed = false;
    session.currentHint = null;
    showPhoto();
    bindFrame();
    document.getElementById("answer").addEventListener("submit", onSubmit);
    document.getElementById("stop").addEventListener("click", () => finish(false));
    document.getElementById("allegato-q").addEventListener("change", (event) => {
      setAllegato(event.target.checked);
    });
    const ask = document.getElementById("ask-hint");
    if (ask) ask.addEventListener("click", askHint);
    document.getElementById("nome").focus();
  }

  function conIndizio() {
    return session.level === "base" || session.level === "studio";
  }

  function traitsDuringQuestion(species) {
    if (session.level !== "base") return "";
    const traits = species.traits || [];
    if (!traits.length) return "";
    return (
      "<h2>Caratteristiche</h2><ul class=\"traits\">" +
      traits.map((trait) => "<li>" + esc(trait) + "</li>").join("") +
      "</ul>"
    );
  }

  function askHint() {
    if (!session || session.revealed || !conIndizio() || session.currentHint) return;
    session.currentHint = pickHint(session.species);
    const box = document.getElementById("indizio");
    box.hidden = false;
    box.textContent = session.currentHint.text;
    const button = document.getElementById("ask-hint");
    button.disabled = true;
    button.textContent = "Indizio usato";
  }

  function showPhoto() {
    const species = session.species;
    const photos = session.photoOrder
      ? session.photoOrder.map((index) => species.photos[index])
      : species.photos;
    const photo = session.photo;
    const image = app.querySelector(".photo");
    image.src = photos[photo];
    const base = "Fotografia " + (photo + 1) + " di " + photos.length;
    image.alt = session.revealed ? base + ", " + species.name : base;
    const count = document.getElementById("count");
    count.textContent = photo + 1 + " di " + photos.length;
    const dots = document.getElementById("dots");
    if (photos.length > 1 && photos.length <= 12) {
      dots.innerHTML = photos
        .map((_, index) => '<i class="' + (index === photo ? "on" : "") + '"></i>')
        .join("");
    } else {
      dots.innerHTML = "";
    }
    app.querySelector(".prev").disabled = photo === 0;
    app.querySelector(".next").disabled = photo === photos.length - 1;
  }

  function movePhoto(delta) {
    const next = session.photo + delta;
    if (next < 0 || next >= session.species.photos.length) return;
    session.photo = next;
    showPhoto();
  }

  function bindFrame() {
    document.removeEventListener("keydown", onKey);
    const frame = document.getElementById("frame");
    let startX = null;
    let pointerId = null;
    frame.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      startX = event.clientX;
      pointerId = event.pointerId;
    });
    frame.addEventListener("pointerup", (event) => {
      if (startX == null || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      startX = null;
      if (dx <= -48) movePhoto(1);
      else if (dx >= 48) movePhoto(-1);
      else {
        const rect = frame.getBoundingClientRect();
        const x = event.clientX - rect.left;
        if (x < rect.width * 0.3) movePhoto(-1);
        else if (x > rect.width * 0.7) movePhoto(1);
      }
    });
    frame.addEventListener("pointercancel", () => {
      startX = null;
    });
    app.querySelector(".prev").addEventListener("click", () => movePhoto(-1));
    app.querySelector(".next").addEventListener("click", () => movePhoto(1));
    document.addEventListener("keydown", onKey);
  }

  function onKey(event) {
    if (!session || !session.species) return;
    const typing = event.target && event.target.id === "nome";
    if (event.key === "ArrowRight" && !typing) {
      event.preventDefault();
      movePhoto(1);
    } else if (event.key === "ArrowLeft" && !typing) {
      event.preventDefault();
      movePhoto(-1);
    }
  }

  function hintFor(result) {
    if (result.status === "empty") return "Scrivi il nome prima di controllare.";
    if (result.missing === "specie") return "Aggiungi la specie: il genere da solo non basta.";
    if (result.missing === "genere") return "Aggiungi il genere: la specie da sola non basta.";
    return "Completa il nome scientifico.";
  }

  function onSubmit(event) {
    event.preventDefault();
    if (session.revealed) return;
    const input = document.getElementById("nome");
    const written = input.value.trim();
    const result = grade(session.species, written);
    const hint = document.getElementById("hint");
    if (result.status === "empty" || result.status === "incomplete") {
      hint.textContent = hintFor(result);
      input.focus();
      return;
    }
    const correct = result.status === "correct";
    recordSpecies(session.species.id, correct);
    session.results.push({
      id: session.species.id,
      name: session.species.name,
      label: session.species.label,
      allegato: session.species.allegato,
      photos: session.species.photos,
      common: session.species.common || [],
      given: written,
      correct,
      hint: session.currentHint,
    });
    session.revealed = true;
    reveal(correct, written);
  }

  function commonSentence(names) {
    if (!names || !names.length) return "";
    if (names.length === 1) return "Nella dispensa compare anche come «" + esc(names[0]) + "».";
    const quoted = names.map((name) => "«" + esc(name) + "»");
    const last = quoted.pop();
    return "Nella dispensa compare anche come " + quoted.join(", ") + " e " + last + ".";
  }

  function paintScore() {
    const right = session.results.filter((item) => item.correct).length;
    const wrong = session.results.length - right;
    const line = document.querySelector(".scoreline");
    if (line) {
      line.textContent = conto(right, "giusta", "giuste") + " · " + conto(wrong, "sbagliata", "sbagliate");
    }
  }

  function reveal(correct, written) {
    document.removeEventListener("keydown", onKey);
    paintScore();
    const species = session.species;
    const form = document.getElementById("answer");
    form.hidden = true;
    const after = document.getElementById("after");
    const total = currentTotal();
    const last = total != null && session.cursor + 1 >= total;
    const nextLabel = last ? "Vedi il resoconto" : "Avanti";
    after.hidden = false;
    after.innerHTML =
      '<p class="verdict ' +
      (correct ? "ok" : "bad") +
      '">' +
      (correct ? "È " : "La specie è ") +
      "<strong>" +
      esc(species.name) +
      "</strong>.</p>" +
      (correct ? "" : '<p class="given">Hai scritto «' + esc(written) + "».</p>") +
      (species.common && species.common.length
        ? '<p class="common">' + commonSentence(species.common) + "</p>"
        : "") +
      '<div class="row"><button class="primary" type="button" id="next">' +
      nextLabel +
      '</button><button class="texty" type="button" id="stop2">Chiudi e vedi il resoconto</button></div>';
    showPhoto();
    after.scrollIntoView({ block: "nearest" });
    document.getElementById("next").addEventListener("click", advance);
    document.getElementById("next").focus();
    document.getElementById("stop2").addEventListener("click", () => finish(false));
    document.addEventListener("keydown", onKey);
  }

  function advance() {
    document.removeEventListener("keydown", onKey);
    if (session.mode === "continuo") {
      nextContinuous();
      preload(session.species);
      renderQuestion();
      return;
    }
    session.cursor += 1;
    if (session.cursor >= session.queue.length) {
      finish(true);
      return;
    }
    session.species = session.queue[session.cursor];
    preload(session.species);
    if (session.cursor + 1 < session.queue.length) preload(session.queue[session.cursor + 1]);
    renderQuestion();
  }

  function finish(completed) {
    clearTheoryTimer();
    document.removeEventListener("keydown", onKey);
    if (!session.results.length) {
      renderHome();
      return;
    }
    renderSummary(completed);
  }

  function renderSummary() {
    if (session && session.kind === "teoria") {
      renderTheorySummary();
      return;
    }
    const results = session.results;
    const right = results.filter((item) => item.correct).length;
    const wrong = results.filter((item) => !item.correct);
    const uniqueWrong = [];
    wrong.forEach((item) => {
      if (!uniqueWrong.includes(item.id)) uniqueWrong.push(item.id);
    });
    const hintsUsed = results.filter((item) => item.hint).length;
    const hintLine =
      conIndizio()
        ? " Hai usato " + esc(conto(hintsUsed, "indizio", "indizi")) + "."
        : "";
    const head =
      wrong.length === 0
        ? "<p>Hai riconosciuto tutte le specie di questa sessione: " +
          esc(conto(right, "risposta giusta", "risposte giuste")) +
          "." +
          hintLine +
          "</p>"
        : "<p>" +
          esc(conto(right, "risposta giusta", "risposte giuste")) +
          " su " +
          results.length +
          "." +
          hintLine +
          " Apri la scheda di una specie sbagliata: ci sono il nome, le fotografie e le caratteristiche della dispensa.</p>";
    app.innerHTML =
      '<section class="sheet"><p class="kicker">Resoconto</p><h1>' +
      esc(modeCopy[session.mode].title) +
      "</h1>" +
      head +
      '<div class="mistakes" id="mistakes"></div>' +
      weakSummaryHtml() +
      '<div class="row"><button class="ghost" type="button" id="home">Torna all’inizio</button>' +
      (uniqueWrong.length
        ? '<button class="primary" type="button" id="retry">Ripeti le specie sbagliate</button>'
        : "") +
      "</div></section>";
    const list = document.getElementById("mistakes");
    wrong.forEach((item, index) => {
      const article = document.createElement("article");
      article.className = "mistake";
      article.innerHTML =
        '<img src="' +
        esc(item.photos[0]) +
        '" alt="">' +
        "<div><h3>" +
        esc(item.name) +
        "</h3><p>" +
        esc(item.label) +
        '</p><p class="given">Hai scritto «' +
        esc(item.given) +
        "».</p>" +
        (item.hint
          ? '<p class="given">Indizio usato: ' +
            (item.hint.kind === "genere" ? "il genere" : "la specie") +
            ".</p>"
          : "") +
        '<button class="texty" type="button" data-open="' +
        index +
        '">Apri la scheda</button></div>';
      list.appendChild(article);
    });
    list.querySelectorAll("[data-open]").forEach((button) => {
      button.addEventListener("click", () => renderScheda(Number(button.dataset.open)));
    });
    document.getElementById("home").addEventListener("click", renderHome);
    const retry = document.getElementById("retry");
    if (retry) retry.addEventListener("click", () => start("errori", uniqueWrong));
    const practice = document.getElementById("ripassa-storico");
    if (practice) {
      practice.addEventListener("click", () => start("errori", specieDeboli().slice(0, 5).map((item) => item.id)));
    }
  }

  function weakSummaryHtml() {
    const weak = specieDeboli().slice(0, 5);
    if (!weak.length) return "";
    return (
      "<h2>Le specie che sbagli di più</h2>" +
      '<p class="field-note">Conteggio di questo dispositivo, da tutte le sessioni di riconoscimento.</p>' +
      weakList(weak) +
      reviewButton("ripassa-storico", "Ripassa le specie che sbagli più spesso")
    );
  }

  function wrongResults() {
    return session.results.filter((item) => !item.correct);
  }

  function renderScheda(index) {
    const wrong = wrongResults();
    const item = wrong[index];
    const species = SPECIES.find((entry) => entry.id === item.id) || item;
    const traits = species.traits || [];
    session.scheda = index;
    session.species = species;
    session.photo = 0;
    session.photoOrder = null;
    session.revealed = true;
    const cards =
      wrong.length > 1
        ? '<button class="ghost" type="button" id="prev-card">Scheda precedente</button><button class="primary" type="button" id="next-card">Scheda successiva</button>'
        : "";
    app.innerHTML =
      '<section class="sheet">' +
      '<div class="top"><p>Scheda ' +
      (index + 1) +
      " di " +
      wrong.length +
      "</p><p>" +
      esc(item.label) +
      "</p></div>" +
      "<h1>" +
      esc(species.name) +
      "</h1>" +
      '<p class="given">Hai scritto «' +
      esc(item.given) +
      "».</p>" +
      '<div class="frame" id="frame">' +
      '<button class="nav prev" type="button" aria-label="Foto precedente">‹</button>' +
      '<img class="photo" alt="" draggable="false">' +
      '<button class="nav next" type="button" aria-label="Foto successiva">›</button>' +
      "</div>" +
      '<div class="film"><div class="dots" id="dots"></div><p class="count" id="count"></p></div>' +
      "<h2>Caratteristiche</h2>" +
      '<ul class="traits">' +
      traits.map((trait) => "<li>" + esc(trait) + "</li>").join("") +
      "</ul>" +
      '<div class="row"><button class="ghost" type="button" id="back">Torna al resoconto</button>' +
      cards +
      "</div></section>";
    showPhoto();
    bindFrame();
    document.getElementById("back").addEventListener("click", () => {
      document.removeEventListener("keydown", onKey);
      renderSummary();
    });
    const previous = document.getElementById("prev-card");
    const next = document.getElementById("next-card");
    if (previous) {
      previous.disabled = index === 0;
      previous.addEventListener("click", () => renderScheda(index - 1));
    }
    if (next) {
      next.disabled = index === wrong.length - 1;
      next.addEventListener("click", () => renderScheda(index + 1));
    }
  }

  function theoryHeading() {
    if (session.mode === "teoria-trenta") return "Simulazione";
    if (session.mode === "teoria-errori") return "Domande da rivedere";
    return "Teoria";
  }

  function clearTheoryTimer() {
    if (!session) return;
    if (session.timer) {
      clearTimeout(session.timer);
      session.timer = null;
    }
    session.theoryStamp = 0;
  }

  function startTheory(mode, ids) {
    const fromMistakes = !!(ids && ids.length);
    const source = fromMistakes
      ? DOMANDE.filter((item) => ids.indexOf(item.id) >= 0)
      : theoryPool();
    if (!source.length) {
      const note = document.getElementById("gruppi-note");
      if (note) note.textContent = fromMistakes ? "Non ci sono domande da rifare." : "Spunta almeno un gruppo.";
      return;
    }
    const runMode = fromMistakes ? "errori" : mode;
    const queue =
      runMode === "trenta" ? shuffle(source).slice(0, Math.min(30, source.length)) : shuffle(source);
    session = {
      kind: "teoria",
      mode: runMode === "trenta" ? "teoria-trenta" : runMode === "errori" ? "teoria-errori" : "teoria-continuo",
      queue,
      cursor: 0,
      bag: runMode === "continuo" ? queue.slice() : null,
      results: [],
      question: null,
      revealed: false,
      lastId: null,
      gruppi: gruppiScelti.slice(),
      poolIds: source.map((item) => item.id),
      official: runMode === "trenta" && theoryExamReady() && source.length >= 30,
      timer: null,
      theoryStamp: 0,
    };
    if (runMode === "continuo") nextTheory();
    else session.question = queue[0];
    renderTheoryQuestion();
  }

  function nextTheory() {
    const allowed = session.poolIds || [];
    const source = () => DOMANDE.filter((item) => allowed.indexOf(item.id) >= 0);
    if (!session.bag.length) {
      session.bag = shuffle(source().filter((item) => item.id !== session.lastId));
      if (!session.bag.length) session.bag = shuffle(source());
    }
    session.question = session.bag.pop();
    session.lastId = session.question.id;
  }

  function renderTheoryQuestion() {
    const question = session.question;
    const answered = session.results.length;
    const total = session.mode === "teoria-continuo" ? null : session.queue.length;
    const position = session.mode === "teoria-continuo" ? answered + 1 : session.cursor + 1;
    const place = total ? "Domanda " + position + " di " + total : "Domanda " + position;
    const right = session.results.filter((item) => item.correct).length;
    const wrong = answered - right;
    const letters = ["A", "B", "C"];
    app.innerHTML =
      '<section class="sheet">' +
      '<div class="top"><p>' +
      esc(theoryHeading()) +
      "</p><p>" +
      esc(place) +
      "</p></div>" +
      '<p class="scoreline">' +
      esc(conto(right, "giusta", "giuste")) +
      " · " +
      esc(conto(wrong, "sbagliata", "sbagliate")) +
      "</p>" +
      '<p class="badge" data-allegato="2c">' +
      esc(groupLabel(question.group)) +
      "</p>" +
      '<h1 class="question-title">' +
      esc(question.q) +
      "</h1>" +
      '<div id="choices">' +
      question.options
        .map(
          (option, index) =>
            '<button class="choice" type="button" data-choice="' +
            index +
            '">' +
            letters[index] +
            ". " +
            esc(option) +
            "</button>"
        )
        .join("") +
      "</div>" +
      '<div class="row"><button class="ambiguo" type="button" id="ambiguo" aria-pressed="false">Ambiguo</button>' +
      '<button class="texty" type="button" id="stop">Chiudi e vedi il resoconto</button></div>' +
      "</section>";
    session.revealed = false;
    paintAmbiguo();
    document.getElementById("ambiguo").addEventListener("click", () => toggleAmbiguo(question.id));
    app.querySelectorAll("[data-choice]").forEach((button) => {
      button.addEventListener("click", () => chooseTheory(Number(button.dataset.choice)));
    });
    document.getElementById("stop").addEventListener("click", () => finish(false));
  }

  function chooseTheory(index) {
    if (!session || session.revealed || session.kind !== "teoria") return;
    const question = session.question;
    const correct = index === question.correct;
    recordTheory(question.id, correct);
    session.results.push({
      id: question.id,
      q: question.q,
      options: question.options,
      correctIndex: question.correct,
      givenIndex: index,
      group: question.group,
      correct,
    });
    session.revealed = true;
    app.querySelectorAll("[data-choice]").forEach((button) => {
      const choice = Number(button.dataset.choice);
      button.disabled = true;
      if (!correct && choice === question.correct) button.classList.add("ok");
      if (!correct && choice === index) button.classList.add("bad");
    });
    const right = session.results.filter((item) => item.correct).length;
    const wrong = session.results.length - right;
    document.querySelector(".scoreline").textContent =
      conto(right, "giusta", "giuste") + " · " + conto(wrong, "sbagliata", "sbagliate");
    const total = session.mode === "teoria-continuo" ? null : session.queue.length;
    const last = total != null && session.cursor + 1 >= total;
    if (correct) {
      if (last) finish(true);
      else advanceTheory();
      return;
    }
    const examOver = !!(session.official && wrong >= 4);
    const stamp = session.results.length;
    session.theoryStamp = stamp;
    if (session.timer) clearTimeout(session.timer);
    session.timer = setTimeout(() => {
      if (!session || session.kind !== "teoria" || session.theoryStamp !== stamp) return;
      session.timer = null;
      if (examOver || last) {
        finish(true);
        return;
      }
      advanceTheory();
    }, 1000);
  }

  function advanceTheory() {
    if (session.mode === "teoria-continuo") {
      nextTheory();
      renderTheoryQuestion();
      return;
    }
    session.cursor += 1;
    if (session.cursor >= session.queue.length) {
      finish(true);
      return;
    }
    session.question = session.queue[session.cursor];
    renderTheoryQuestion();
  }

  function renderTheorySummary() {
    const results = session.results;
    const right = results.filter((item) => item.correct).length;
    const wrong = results.filter((item) => !item.correct);
    const errors = wrong.length;
    let verdict = "";
    if (session.official && errors >= 4) {
      verdict = " Con " + errors + " errori il risultato non è idoneo: il massimo è 3.";
    } else if (session.official && results.length === 30) {
      verdict = " Con " + errors + " errori su 30 il risultato è idoneo.";
    }
    const head =
      wrong.length === 0
        ? "<p>Hai risposto bene a tutte le domande di questa sessione: " +
          esc(conto(right, "risposta giusta", "risposte giuste")) +
          "." +
          esc(verdict) +
          "</p>"
        : "<p>" +
          esc(conto(right, "risposta giusta", "risposte giuste")) +
          " su " +
          results.length +
          "." +
          esc(verdict) +
          " Qui sotto ci sono le domande sbagliate, con la risposta esatta.</p>";
    app.innerHTML =
      '<section class="sheet"><p class="kicker">Resoconto</p><h1>' +
      esc(theoryHeading()) +
      "</h1>" +
      head +
      '<div class="mistakes" id="mistakes"></div>' +
      weakTheoryHtml() +
      '<div class="row">' +
      (wrong.length ? '<button class="primary" type="button" id="retry">Rifai le sbagliate</button>' : "") +
      '<button class="ghost" type="button" id="home">Torna all’inizio</button></div></section>';
    const list = document.getElementById("mistakes");
    const letters = ["A", "B", "C"];
    wrong.forEach((item) => {
      const article = document.createElement("article");
      article.className = "mistake";
      article.style.gridTemplateColumns = "1fr";
      article.innerHTML =
        "<div><p>" +
        esc(groupLabel(item.group)) +
        "</p><h3>" +
        esc(item.q) +
        '</h3><p class="given">Hai scelto ' +
        letters[item.givenIndex] +
        ". " +
        esc(item.options[item.givenIndex]) +
        "</p><p>La risposta esatta è " +
        letters[item.correctIndex] +
        ". " +
        esc(item.options[item.correctIndex]) +
        ".</p></div>";
      list.appendChild(article);
    });
    const retry = document.getElementById("retry");
    if (retry) retry.addEventListener("click", () => startTheory("errori", wrong.map((item) => item.id)));
    const practice = document.getElementById("ripassa-teoria-storico");
    if (practice) {
      practice.addEventListener("click", () => startTheory("errori", domandeDeboli().slice(0, 5).map((item) => item.id)));
    }
    document.getElementById("home").addEventListener("click", renderHome);
  }

  function weakTheoryHtml() {
    const weak = domandeDeboli().slice(0, 5);
    if (!weak.length) return "";
    return (
      "<h2>Le domande che sbagli di più</h2>" +
      '<p class="field-note">Conteggio di questo dispositivo, da tutte le sessioni di teoria.</p>' +
      weakList(weak) +
      reviewButton("ripassa-teoria-storico", "Ripassa le domande che sbagli più spesso")
    );
  }

  function renderAnalytics() {
    const sessioni = readSessioni();
    const foto = sumRows(readStorico());
    const teoria = sumRows(readTeoriaStorico());
    const specie = specieDeboli().slice(0, 5);
    const domande = domandeDeboli().slice(0, 5);
    app.innerHTML =
      '<section class="sheet">' +
      '<p class="kicker">Questo dispositivo</p><h1>Analytics</h1>' +
      "<p>Hai fatto " +
      esc(conto(sessioni.foto, "quiz di riconoscimento", "quiz di riconoscimento")) +
      " e " +
      esc(conto(sessioni.teoria, "quiz di teoria", "quiz di teoria")) +
      ".</p>" +
      "<h2>Riconoscimento</h2>" +
      "<p>" +
      esc(conto(foto.attempts, "risposta", "risposte")) +
      ": " +
      esc(conto(foto.ok, "giusta", "giuste")) +
      " e " +
      esc(conto(foto.bad, "sbagliata", "sbagliate")) +
      ".</p>" +
      (specie.length ? "<p>Le specie che sbagli più spesso:</p>" + weakList(specie) + reviewButton("ripassa-deboli", "Ripassa le specie che sbagli più spesso") : "<p>Non hai ancora sbagliato una specie.</p>") +
      "<h2>Teoria</h2>" +
      "<p>" +
      esc(conto(teoria.attempts, "risposta", "risposte")) +
      ": " +
      esc(conto(teoria.ok, "giusta", "giuste")) +
      " e " +
      esc(conto(teoria.bad, "sbagliata", "sbagliate")) +
      ".</p>" +
      (domande.length ? "<p>Le domande che sbagli più spesso:</p>" + weakList(domande) + reviewButton("ripassa-teoria", "Ripassa le domande che sbagli più spesso") : "<p>Non hai ancora sbagliato una domanda.</p>") +
      '<div class="row"><button class="review" type="button" id="home">Torna all’inizio</button></div></section>';
    document.getElementById("home").addEventListener("click", renderHome);
    const ripassa = document.getElementById("ripassa-deboli");
    if (ripassa) ripassa.addEventListener("click", () => start("errori", specieDeboli().slice(0, 5).map((item) => item.id)));
    const ripassaTeoria = document.getElementById("ripassa-teoria");
    if (ripassaTeoria) {
      ripassaTeoria.addEventListener("click", () => startTheory("errori", domandeDeboli().slice(0, 5).map((item) => item.id)));
    }
  }

  function speciePerId(id) {
    return SPECIES.find((item) => item.id === id) || null;
  }

  function extraPerId(id) {
    return (DANIELE.extra || []).find((item) => item.id === id) || null;
  }

  function gruppoPerId(id) {
    return (DANIELE.gruppi || []).find((item) => item.id === id) || null;
  }

  function confrontoPerId(id) {
    return (DANIELE.confronti || []).find((item) => item.id === id) || null;
  }

  function notaDi(id) {
    return (DANIELE.note && DANIELE.note[id]) || { testo: "", comuni: [], cerca: "", confronti: [] };
  }

  function gruppoDiSpecie(id) {
    return (DANIELE.gruppi || []).find((item) => (item.ids || []).indexOf(id) >= 0) || null;
  }

  function etichettaEsame(species) {
    if (!species) return "";
    if (species.allegato === "2a") return "Allegato 2a · Velenoso";
    if (species.allegato === "2b") return "Allegato 2b · Tossico";
    return "Allegato 2c · Commestibile";
  }

  function nomiStudio(species) {
    const nota = notaDi(species.id);
    const gruppo = gruppoDiSpecie(species.id);
    return [species.name]
      .concat(species.common || [])
      .concat(nota.comuni || [])
      .concat([nota.cerca || "", gruppo ? gruppo.nome : ""]);
  }

  function studioCorrisponde(species, query) {
    if (!query) return true;
    return nomiStudio(species).some((name) => testoCorrisponde(name, query) || testoCerca(name).indexOf(query) >= 0);
  }

  function extraCorrisponde(item, query) {
    if (!query) return true;
    const bits = [item.nome].concat(item.comuni || []).concat([item.cerca || ""]);
    return bits.some((name) => testoCorrisponde(name, query) || testoCerca(name).indexOf(query) >= 0);
  }

  function specieStudioVisibili() {
    const query = testoCerca(studioCerca).trim();
    return SPECIES.filter(
      (item) => studioAllegati.indexOf(item.allegato) >= 0 && studioCorrisponde(item, query)
    );
  }

  function extraStudioVisibili() {
    const query = testoCerca(studioCerca).trim();
    if (!query) return [];
    return (DANIELE.extra || []).filter((item) => extraCorrisponde(item, query));
  }

  function gruppiStudioVisibili() {
    const visibili = specieStudioVisibili();
    const ids = visibili.map((item) => item.id);
    return (DANIELE.gruppi || []).filter((gruppo) => (gruppo.ids || []).some((id) => ids.indexOf(id) >= 0));
  }

  function studioTop(kicker, title) {
    return (
      '<div class="top"><p>' +
      esc(kicker) +
      '</p><button class="linkish" type="button" id="studio-back">Indietro</button></div>' +
      "<h1>" +
      esc(title) +
      "</h1>"
    );
  }

  function rigaSpecie(species) {
    const comuni = (species.common || []).concat(notaDi(species.id).comuni || []);
    const unico = [];
    comuni.forEach((name) => {
      if (name && unico.indexOf(name) < 0) unico.push(name);
    });
    return (
      '<button class="mode studio-item" type="button" data-studio-specie="' +
      esc(species.id) +
      '"><strong>' +
      esc(species.name) +
      "</strong><p class=\"mode-copy\">" +
      esc(etichettaEsame(species)) +
      (unico.length ? " · " + esc(unico.join(", ")) : "") +
      "</p></button>"
    );
  }

  function bindStudioBack(fn) {
    const back = document.getElementById("studio-back");
    if (back) back.addEventListener("click", fn);
  }

  function bindStudioSpecie() {
    app.querySelectorAll("[data-studio-specie]").forEach((button) => {
      button.addEventListener("click", () => renderStudioSpecie(button.dataset.studioSpecie));
    });
    app.querySelectorAll("[data-studio-extra]").forEach((button) => {
      button.addEventListener("click", () => renderStudioExtra(button.dataset.studioExtra));
    });
    app.querySelectorAll("[data-studio-gruppo]").forEach((button) => {
      button.addEventListener("click", () => renderStudioGruppo(button.dataset.studioGruppo));
    });
    app.querySelectorAll("[data-studio-confronto]").forEach((button) => {
      button.addEventListener("click", () => renderStudioConfronto(button.dataset.studioConfronto));
    });
  }

  function renderStudioHome() {
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("keydown", onStudioKey);
    studioVista = { tipo: "home" };
    const y = window.scrollY;
    const query = testoCerca(studioCerca).trim();
    const visibili = specieStudioVisibili();
    const extra = extraStudioVisibili();
    const gruppi = gruppiStudioVisibili();
    app.innerHTML =
      '<section class="sheet">' +
      studioTop("Studia con Daniele", "Appunti del corso") +
      '<p class="lead">' +
      esc(DANIELE.intro) +
      "</p>" +
      '<div class="fam-search">' +
      '<input id="studio-cerca" type="search" autocomplete="off" placeholder="Cerca una specie, per esempio chiodino" value="' +
      esc(studioCerca) +
      '"></div>' +
      '<p class="field-label">Allegati</p>' +
      '<div class="chips">' +
      chipBox("studio-allegato", "2a", "<b>2a</b> Velenosi", studioAllegati.indexOf("2a") >= 0) +
      chipBox("studio-allegato", "2b", "<b>2b</b> Tossici", studioAllegati.indexOf("2b") >= 0) +
      chipBox("studio-allegato", "2c", "<b>2c</b> Commestibili", studioAllegati.indexOf("2c") >= 0) +
      "</div>" +
      '<p class="field-note">' +
      esc(
        query
          ? visibili.length || extra.length
            ? visibili.length + extra.length + (visibili.length + extra.length === 1 ? " specie trovata." : " specie trovate.")
            : "Nessuna specie con questo nome."
          : visibili.length + " specie negli allegati scelti."
      ) +
      "</p>" +
      (query
        ? '<div class="modes studio-list">' +
          visibili.map(rigaSpecie).join("") +
          extra
            .map(
              (item) =>
                '<button class="mode studio-item" type="button" data-studio-extra="' +
                esc(item.id) +
                '"><strong>' +
                esc(item.nome) +
                '</strong><p class="mode-copy">' +
                esc(item.etichetta) +
                "</p></button>"
            )
            .join("") +
          "</div>"
        : "<h2>Per chi comincia</h2>" +
          '<div class="modes studio-list">' +
          '<button class="mode" type="button" id="studio-velenosi"><strong>Prima i 12 velenosi</strong><p class="mode-copy">Allegato 2a. Sono le specie da riconoscere per prime.</p></button>' +
          '<button class="mode" type="button" id="studio-somiglianze"><strong>Poi le somiglianze</strong><p class="mode-copy">Chiodino, porcino, ovolo, mazza di tamburo, moretta, finferlo, spugnola.</p></button>' +
          '<button class="mode" type="button" id="studio-glossario"><strong>Parole degli appunti</strong><p class="mode-copy">Volva, anello, lamelle, pori, reticolo e le altre parole del corso.</p></button>' +
          "</div>" +
          "<h2>Somiglianze</h2>" +
          '<div class="modes studio-list">' +
          (DANIELE.confronti || [])
            .map(
              (item) =>
                '<button class="mode" type="button" data-studio-confronto="' +
                esc(item.id) +
                '"><strong>' +
                esc(item.titolo) +
                '</strong><p class="mode-copy">' +
                esc(item.testo) +
                "</p></button>"
            )
            .join("") +
          "</div>" +
          "<h2>Generi</h2>" +
          '<div class="modes studio-list">' +
          gruppi
            .map((gruppo) => {
              const count = (gruppo.ids || []).filter((id) => visibili.some((item) => item.id === id)).length;
              return (
                '<button class="mode" type="button" data-studio-gruppo="' +
                esc(gruppo.id) +
                '"><strong>' +
                esc(gruppo.nome) +
                '</strong><p class="mode-copy">' +
                esc(gruppo.regola) +
                " " +
                esc(count + (count === 1 ? " specie." : " specie.")) +
                "</p></button>"
              );
            })
            .join("") +
          "</div>") +
      "</section>";
    window.scrollTo(0, y);
    bindStudioBack(renderHome);
    bindStudioSpecie();
    const cerca = document.getElementById("studio-cerca");
    cerca.addEventListener("input", () => {
      studioCerca = cerca.value;
      studioCercaFocus = true;
      renderStudioHome();
    });
    if (studioCercaFocus) {
      cerca.focus();
      const end = cerca.value.length;
      cerca.setSelectionRange(end, end);
      studioCercaFocus = false;
    }
    app.querySelectorAll('input[name="studio-allegato"]').forEach((input) => {
      input.addEventListener("change", () => {
        toggleList(studioAllegati, input.value, input.checked);
        studioAllegati.sort();
        if (!studioAllegati.length) studioAllegati = ["2a", "2b", "2c"];
        saveStudioAllegati();
        renderStudioHome();
      });
    });
    const velenosi = document.getElementById("studio-velenosi");
    if (velenosi) velenosi.addEventListener("click", renderStudioVelenosi);
    const somiglianze = document.getElementById("studio-somiglianze");
    if (somiglianze) somiglianze.addEventListener("click", renderStudioSomiglianze);
    const glossario = document.getElementById("studio-glossario");
    if (glossario) glossario.addEventListener("click", renderStudioGlossario);
  }

  function renderStudioVelenosi() {
    studioVista = { tipo: "velenosi" };
    const ids = ((DANIELE.percorso || []).find((item) => item.id === "velenosi") || {}).ids || [];
    app.innerHTML =
      '<section class="sheet">' +
      studioTop("Per chi comincia", "I 12 velenosi") +
      '<p class="lead">Allegato 2a. L’etichetta viene dalla scheda ufficiale.</p>' +
      '<div class="modes studio-list">' +
      ids
        .map((id) => speciePerId(id))
        .filter(Boolean)
        .map(rigaSpecie)
        .join("") +
      "</div></section>";
    bindStudioBack(renderStudioHome);
    bindStudioSpecie();
    window.scrollTo(0, 0);
  }

  function renderStudioSomiglianze() {
    studioVista = { tipo: "somiglianze" };
    const ids = ((DANIELE.percorso || []).find((item) => item.id === "somiglianze") || {}).confronti || [];
    app.innerHTML =
      '<section class="sheet">' +
      studioTop("Per chi comincia", "Le somiglianze") +
      '<p class="lead">Ogni pagina mette vicine le fotografie e le differenze da ricordare.</p>' +
      '<div class="modes studio-list">' +
      ids
        .map((id) => confrontoPerId(id))
        .filter(Boolean)
        .map(
          (item) =>
            '<button class="mode" type="button" data-studio-confronto="' +
            esc(item.id) +
            '"><strong>' +
            esc(item.titolo) +
            '</strong><p class="mode-copy">' +
            esc(item.testo) +
            "</p></button>"
        )
        .join("") +
      "</div></section>";
    bindStudioBack(renderStudioHome);
    bindStudioSpecie();
    window.scrollTo(0, 0);
  }

  function renderStudioGlossario() {
    studioVista = { tipo: "glossario" };
    app.innerHTML =
      '<section class="sheet">' +
      studioTop("Studia con Daniele", "Parole degli appunti") +
      '<ul class="traits">' +
      (DANIELE.glossario || [])
        .map((item) => "<li><b>" + esc(item.term) + ".</b> " + esc(item.def) + "</li>")
        .join("") +
      "</ul></section>";
    bindStudioBack(renderStudioHome);
    window.scrollTo(0, 0);
  }

  function renderStudioGruppo(id) {
    const gruppo = gruppoPerId(id);
    if (!gruppo) return renderStudioHome();
    studioVista = { tipo: "gruppo", id: id };
    const visibili = specieStudioVisibili();
    const specie = (gruppo.ids || [])
      .map((sid) => speciePerId(sid))
      .filter((item) => item && visibili.some((row) => row.id === item.id));
    const ordine = specie.slice().sort((a, b) => a.allegato.localeCompare(b.allegato) || a.name.localeCompare(b.name));
    app.innerHTML =
      '<section class="sheet">' +
      studioTop("Genere", gruppo.nome) +
      "<p>" +
      esc(gruppo.regola) +
      "</p>" +
      (gruppo.avviso ? '<p class="avviso">' + esc(gruppo.avviso) + "</p>" : "") +
      '<div class="modes studio-list">' +
      ordine.map(rigaSpecie).join("") +
      "</div></section>";
    bindStudioBack(renderStudioHome);
    bindStudioSpecie();
    window.scrollTo(0, 0);
  }

  function fotoStudioHtml() {
    return (
      '<div class="frame" id="frame">' +
      '<button class="nav prev" type="button" aria-label="Foto precedente">‹</button>' +
      '<img class="photo" alt="" draggable="false">' +
      '<button class="nav next" type="button" aria-label="Foto successiva">›</button>' +
      "</div>" +
      '<div class="film"><div class="dots" id="dots"></div><p class="count" id="count"></p></div>'
    );
  }

  function mostraFotoStudio() {
    if (!studioVista || !studioVista.species) return;
    const photos = studioVista.species.photos || [];
    const photo = studioVista.photo || 0;
    const image = app.querySelector(".photo");
    if (!image || !photos.length) return;
    image.src = photos[photo];
    image.alt = "Fotografia " + (photo + 1) + " di " + photos.length + ", " + studioVista.species.name;
    const count = document.getElementById("count");
    if (count) count.textContent = photo + 1 + " di " + photos.length;
    const dots = document.getElementById("dots");
    if (dots) {
      dots.innerHTML =
        photos.length > 1 && photos.length <= 12
          ? photos.map((_, index) => '<i class="' + (index === photo ? "on" : "") + '"></i>').join("")
          : "";
    }
    const prev = app.querySelector(".prev");
    const next = app.querySelector(".next");
    if (prev) prev.disabled = photo === 0;
    if (next) next.disabled = photo >= photos.length - 1;
  }

  function muoviFotoStudio(delta) {
    if (!studioVista || !studioVista.species) return;
    const next = (studioVista.photo || 0) + delta;
    if (next < 0 || next >= studioVista.species.photos.length) return;
    studioVista.photo = next;
    mostraFotoStudio();
  }

  function onStudioKey(event) {
    if (!studioVista || studioVista.tipo !== "specie") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      muoviFotoStudio(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      muoviFotoStudio(-1);
    }
  }

  function bindFotoStudio() {
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("keydown", onStudioKey);
    const frame = document.getElementById("frame");
    if (!frame) return;
    let startX = null;
    let pointerId = null;
    frame.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      startX = event.clientX;
      pointerId = event.pointerId;
    });
    frame.addEventListener("pointerup", (event) => {
      if (startX == null || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      startX = null;
      if (dx <= -48) muoviFotoStudio(1);
      else if (dx >= 48) muoviFotoStudio(-1);
    });
    frame.addEventListener("pointercancel", () => {
      startX = null;
    });
    app.querySelector(".prev").addEventListener("click", () => muoviFotoStudio(-1));
    app.querySelector(".next").addEventListener("click", () => muoviFotoStudio(1));
    document.addEventListener("keydown", onStudioKey);
    mostraFotoStudio();
  }

  function confrontiDellaSpecie(id) {
    return (DANIELE.confronti || []).filter((item) => (item.ids || []).indexOf(id) >= 0);
  }

  function renderStudioSpecie(id) {
    const species = speciePerId(id);
    if (!species) return renderStudioHome();
    const nota = notaDi(id);
    const gruppo = gruppoDiSpecie(id);
    studioVista = { tipo: "specie", id: id, species: species, photo: 0, from: gruppo ? gruppo.id : "" };
    const comuni = (species.common || []).concat(nota.comuni || []);
    const unico = [];
    comuni.forEach((name) => {
      if (name && unico.indexOf(name) < 0) unico.push(name);
    });
    app.innerHTML =
      '<section class="sheet">' +
      studioTop(gruppo ? gruppo.nome : "Specie", species.name) +
      '<p class="badge" data-allegato="' +
      esc(species.allegato) +
      '">' +
      esc(etichettaEsame(species)) +
      "</p>" +
      (unico.length ? '<p class="common">' + esc(unico.join(", ")) + "</p>" : "") +
      (species.photos && species.photos.length ? fotoStudioHtml() : "") +
      "<h2>Scheda ufficiale</h2>" +
      '<ul class="traits">' +
      (species.traits || []).map((trait) => "<li>" + esc(trait) + "</li>").join("") +
      "</ul>" +
      "<h2>Appunto di Daniele</h2>" +
      "<p>" +
      esc(nota.testo || "Per questa specie l’appunto non ha una riga propria.") +
      "</p>" +
      ((nota.confronti || []).length
        ? "<h2>Appunto e scheda</h2>" +
          (nota.confronti || [])
            .map(
              (item) =>
                '<div class="conflitto"><p><b>Appunto.</b> ' +
                esc(item.appunto) +
                "</p><p><b>Scheda ufficiale.</b> " +
                esc(item.scheda) +
                "</p></div>"
            )
            .join("")
        : "") +
      (confrontiDellaSpecie(id).length
        ? "<h2>Somiglianze</h2><div class=\"modes studio-list\">" +
          confrontiDellaSpecie(id)
            .map(
              (item) =>
                '<button class="mode" type="button" data-studio-confronto="' +
                esc(item.id) +
                '"><strong>' +
                esc(item.titolo) +
                '</strong><p class="mode-copy">' +
                esc(item.testo) +
                "</p></button>"
            )
            .join("") +
          "</div>"
        : "") +
      "</section>";
    bindStudioBack(() => {
      if (studioCerca.trim()) renderStudioHome();
      else if (gruppo) renderStudioGruppo(gruppo.id);
      else renderStudioHome();
    });
    bindStudioSpecie();
    bindFotoStudio();
    window.scrollTo(0, 0);
  }

  function renderStudioExtra(id) {
    const item = extraPerId(id);
    if (!item) return renderStudioHome();
    studioVista = { tipo: "extra", id: id };
    app.innerHTML =
      '<section class="sheet">' +
      studioTop("Fuori esame", item.nome) +
      '<p class="badge">' +
      esc(item.etichetta) +
      "</p>" +
      "<p>" +
      esc(item.testo) +
      "</p>" +
      (id === "tylopilus"
        ? '<div class="modes studio-list"><button class="mode" type="button" data-studio-confronto="porcini"><strong>Porcini e boleti simili</strong><p class="mode-copy">Apri il confronto con i porcini.</p></button></div>'
        : '<div class="modes studio-list"><button class="mode" type="button" data-studio-gruppo="Xerocomus"><strong>Xerocomus</strong><p class="mode-copy">Apri il genere degli appunti.</p></button></div>') +
      "</section>";
    bindStudioBack(renderStudioHome);
    bindStudioSpecie();
    window.scrollTo(0, 0);
  }

  function miniFoto(species) {
    const src = species.photos && species.photos[0] ? species.photos[0] : "";
    return (
      '<button class="confronto-card" type="button" data-studio-specie="' +
      esc(species.id) +
      '">' +
      (src ? '<img src="' + esc(src) + '" alt="">' : "") +
      "<strong>" +
      esc(species.name) +
      "</strong><span>" +
      esc(etichettaEsame(species)) +
      "</span></button>"
    );
  }

  function renderStudioConfronto(id) {
    const item = confrontoPerId(id);
    if (!item) return renderStudioHome();
    studioVista = { tipo: "confronto", id: id };
    const specie = (item.ids || []).map((sid) => speciePerId(sid)).filter(Boolean);
    const extra = (item.extra || []).map((eid) => extraPerId(eid)).filter(Boolean);
    app.innerHTML =
      '<section class="sheet">' +
      studioTop("Somiglianze", item.titolo) +
      "<p>" +
      esc(item.testo) +
      "</p>" +
      '<div class="confronto-grid">' +
      specie.map(miniFoto).join("") +
      extra
        .map(
          (row) =>
            '<button class="confronto-card" type="button" data-studio-extra="' +
            esc(row.id) +
            '"><strong>' +
            esc(row.nome) +
            "</strong><span>" +
            esc(row.etichetta) +
            "</span></button>"
        )
        .join("") +
      "</div>" +
      "<h2>Differenze</h2>" +
      '<ul class="traits">' +
      (item.differenze || []).map((line) => "<li>" + esc(line) + "</li>").join("") +
      "</ul></section>";
    bindStudioBack(renderStudioHome);
    bindStudioSpecie();
    window.scrollTo(0, 0);
  }

  renderHome();
})();
