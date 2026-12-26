(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Valuta = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const STOP = new Set([
    "il",
    "lo",
    "la",
    "i",
    "gli",
    "le",
    "un",
    "una",
    "di",
    "del",
    "della",
    "dei",
    "delle",
    "fungo",
    "specie",
    "nome",
  ]);

  function normalizeTokens(input) {
    const text = String(input || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/\bvarieta\b/g, " ")
      .replace(/\bvariety\b/g, " ")
      .replace(/\bvar\b/g, " ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
    if (!text) return [];
    return text.split(/\s+/).filter((token) => token && !STOP.has(token));
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    const prev = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      let diagonal = prev[0];
      prev[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const nextDiagonal = prev[j];
        const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diagonal + cost);
        diagonal = nextDiagonal;
      }
    }
    return prev[b.length];
  }

  function limitFor(token) {
    if (token.length >= 10) return 2;
    if (token.length >= 5) return 1;
    return 0;
  }

  function matchRequired(required, tokens) {
    const used = new Array(tokens.length).fill(false);
    const matchedNeeds = [];
    for (const need of required) {
      const max = limitFor(need);
      let found = -1;
      let best = Infinity;
      for (let i = 0; i < tokens.length; i++) {
        if (used[i]) continue;
        const distance = editDistance(need, tokens[i]);
        if (distance <= max && distance < best) {
          best = distance;
          found = i;
          if (distance === 0) break;
        }
      }
      if (found >= 0) {
        used[found] = true;
        matchedNeeds.push(need);
      }
    }
    const extras = [];
    for (let i = 0; i < tokens.length; i++) {
      if (!used[i]) extras.push(tokens[i]);
    }
    return { extras, matchedNeeds };
  }

  function grade(species, input) {
    const tokens = normalizeTokens(input);
    if (tokens.length === 0) return { status: "empty" };
    const answers = species.answers || [];
    for (const required of answers) {
      const { extras, matchedNeeds } = matchRequired(required, tokens);
      if (extras.length === 0 && matchedNeeds.length === required.length) {
        return { status: "correct" };
      }
    }
    const variety = new Set(species.variety || []);
    for (const required of answers) {
      const { extras, matchedNeeds } = matchRequired(required, tokens);
      if (extras.length > 0 || matchedNeeds.length === 0) continue;
      if (matchedNeeds.length === required.length) continue;
      const missing = required.filter((token) => !matchedNeeds.includes(token));
      const genus = required[0];
      const epithet = required[1];
      const namedTheType =
        variety.size > 0 &&
        matchedNeeds.includes(genus) &&
        epithet &&
        matchedNeeds.includes(epithet) &&
        missing.length > 0 &&
        missing.every((token) => variety.has(token));
      if (namedTheType) return { status: "wrong" };
      const hasGenus = matchedNeeds.includes(genus);
      let missingPart = "resto";
      if (tokens.length === 1) missingPart = hasGenus ? "specie" : "genere";
      return { status: "incomplete", missing: missingPart };
    }
    return { status: "wrong" };
  }

  function shuffle(list, rng) {
    const random = rng || Math.random;
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const swap = copy[i];
      copy[i] = copy[j];
      copy[j] = swap;
    }
    return copy;
  }

  function pickHint(species, rng) {
    const random = rng || Math.random;
    const parts = String(species.name || "").trim().split(/\s+/);
    const genus = species.genus || parts[0];
    const epithet = species.epithet || parts.slice(1).join(" ");
    const kind = random() < 0.5 ? "genere" : "specie";
    if (kind === "genere") return { kind: kind, text: "Il genere è " + genus + "." };
    return { kind: kind, text: "La specie è " + epithet + "." };
  }

  function pickQuiz(species, mode, rng) {
    const present = ["2a", "2b", "2c"].filter((allegato) =>
      species.some((item) => item.allegato === allegato)
    );
    if (mode === "nove") {
      const groups = present.map((allegato) =>
        shuffle(
          species.filter((item) => item.allegato === allegato),
          rng
        )
      );
      const target = Math.min(9, species.length);
      const share = groups.length ? Math.floor(target / groups.length) : 0;
      let extra = groups.length ? target % groups.length : 0;
      const chosen = [];
      groups.forEach((group) => {
        const take = Math.min(group.length, share + (extra > 0 ? 1 : 0));
        if (extra > 0) extra -= 1;
        chosen.push.apply(chosen, group.slice(0, take));
      });
      if (chosen.length < target) {
        const used = new Set(chosen.map((item) => item.id));
        const rest = shuffle(
          species.filter((item) => !used.has(item.id)),
          rng
        );
        chosen.push.apply(chosen, rest.slice(0, target - chosen.length));
      }
      return shuffle(chosen, rng);
    }
    if (mode === "cinquanta") return shuffle(species, rng).slice(0, Math.min(50, species.length));
    return shuffle(species, rng);
  }

  return { normalizeTokens, editDistance, grade, shuffle, pickQuiz, pickHint };
});
