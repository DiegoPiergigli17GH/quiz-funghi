#!/usr/bin/env python3
"""Estrae le foto delle specie dai tre PDF del corso e scrive data/species.json."""

from __future__ import annotations

import io
import json
import re
import shutil
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent
FOTO = ROOT / "foto"
DATA = ROOT / "data" / "species.json"

PDFS = [
    {
        "allegato": "2a",
        "label": "Allegato 2a · Velenoso",
        "path": ROOT.parent
        / "GMJ Dispense"
        / "GMJ Dispensa corso 1' parte"
        / "PDF 2a - 2b"
        / "Funghi velenosi 2a.pdf",
    },
    {
        "allegato": "2b",
        "label": "Allegato 2b · Tossico",
        "path": ROOT.parent
        / "GMJ Dispense"
        / "GMJ Dispensa corso 1' parte"
        / "PDF 2a - 2b"
        / "Funghi tossici 2b.pdf",
    },
    {
        "allegato": "2c",
        "label": "Allegato 2c · Commestibile",
        "path": ROOT.parent
        / "GMJ Dispense"
        / "GMJ Dispensa corso 2' parte"
        / "Funghi commestibili 2c.pdf",
    },
]

# La dispensa mette una russula tra le foto di Infundibulicybe geotropa, che ne ha una sola.
# Il numero è l'impronta della foto da scartare: una riestrazione non la rimette.
REJECTED_HASHES = {
    "Infundibulicybe geotropa": [
        65469917079172464004398845970047209177312,
    ],
}

# Nomi di genere diversi da quello stampato in dispensa, stessa specie.
EXTRA_ANSWERS = {
    ("Boletus", "regius"): [["butyriboletus", "regius"]],
    ("Rubroboletus", "satanas"): [["boletus", "satanas"]],
    ("Rubroboletus", "lupinus"): [["boletus", "lupinus"]],
    ("Infundibulicybe", "geotropa"): [["clitocybe", "geotropa"]],
    ("Cuphophyllus", "pratensis"): [["hygrophorus", "pratensis"]],
    ("Cyclocybe", "aegerita"): [["agrocybe", "aegerita"]],
    ("Leccinellum", "crocipodium"): [["leccinum", "crocipodium"]],
    ("Hemileccinum", "impolitum"): [["boletus", "impolitum"]],
    ("Xerocomus", "subtomentosus"): [["boletus", "subtomentosus"]],
    ("Craterellus", "cornucopioides"): [["cantharellus", "cornucopioides"]],
    ("Armillaria", "mellea"): [["armillariella", "mellea"]],
}

# Grafia della dispensa da mostrare com'è, con la grafia corretta accanto fra le risposte.
SPELLING = {
    ("Tricholoma", "terrum"): "terreum",
    ("Craterellus", "curnocopioides"): "cornucopioides",
    ("Auricularia", "auricola-judae"): "auricola-judae",
}


def parse_card(text: str):
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    name_lines = []
    for ln in lines:
        letters = [c for c in ln if c.isalpha()]
        if len(letters) < 3:
            continue
        upper = sum(c.isupper() for c in letters) / len(letters)
        if upper >= 0.8 and len(ln) <= 42:
            name_lines.append(ln)
        else:
            break
    if len(name_lines) < 2:
        return None
    genus_raw = name_lines[-1]
    epithet_raw = " ".join(name_lines[:-1])
    if " " in genus_raw or genus_raw in {"CATEGORIA", "FUNGHI", "ESAME"}:
        return None
    genus = genus_raw.capitalize()
    epithet = format_epithet(epithet_raw)
    return genus, epithet


def format_epithet(raw: str) -> str:
    raw = raw.lower().replace("var.", " var ")
    parts = []
    for part in raw.replace(".", " ").split():
        if part == "var":
            parts.append("var.")
        else:
            parts.append(part)
    return " ".join(parts)


def tokens_of_name(genus: str, epithet: str) -> list[str]:
    text = f"{genus} {epithet}"
    text = text.lower().replace("var.", " ")
    text = re.sub(r"[^a-z0-9]+", " ", text)
    return [t for t in text.split() if t and t != "var"]


def common_names(text: str) -> list[str]:
    # In Canva la parola fra virgolette si spezza e la riga dopo ripete l’inizio: “por\n“porcino”.
    cleaned = re.sub(r"[«“\"][^«“”\"\n]{0,16}\n\s*[«“\"]", "“", text)
    found = []
    for match in re.finditer(r"[Dd]ett[oa]\s+[«“\"]([^»”\"]+)[»”\"]", cleaned):
        chunk = re.sub(r"\s+", " ", match.group(1)).strip()
        for part in re.split(r"\s+o\s+|,\s*", chunk):
            part = part.strip(" .;:")
            if len(part) >= 3 and "\n" not in part:
                found.append(part)
    return found


def oppure_epithets(text: str) -> list[str]:
    return [m.group(1).lower() for m in re.finditer(r"\bOPPURE\s+([A-Z]{4,})\b", text)]


LABELS = (
    "tipo di fungo",
    "odore e sapore",
    "tubuli e pori",
    "cappello",
    "lamelle",
    "gambo",
    "carne",
    "habitat",
    "imenoforo",
    "volva",
    "anello",
    "sapore",
    "odore",
)


def traits_from(text: str) -> list[str]:
    cleaned = re.sub(r"[«“\"][^«“”\"\n]{0,16}\n\s*[«“\"]", "“", text)
    lines = [ln.strip() for ln in cleaned.splitlines() if ln.strip()]
    body: list[str] = []
    started = False
    for ln in lines:
        letters = [c for c in ln if c.isalpha()]
        upper = (sum(c.isupper() for c in letters) / len(letters)) if letters else 0
        if not started:
            if upper >= 0.8 and len(ln) <= 42:
                continue
            started = True
        low = ln.casefold()
        if low.startswith("uso riservato") or "appunti del corsista" in low or "docente del corso" in low:
            continue
        body.append(ln)

    fixed: list[str] = []
    for ln in body:
        if fixed:
            prev, ln = join_broken_word(fixed[-1], ln)
            fixed[-1] = prev
            if not ln:
                continue
        if ln.strip():
            fixed.append(ln)
    fixed = [ln for ln in fixed if ln.strip()]

    merged: list[str] = []
    for ln in fixed:
        if not merged:
            merged.append(ln)
            continue
        previous = merged[-1]
        continues = (ln[0].islower() or ln[0] in "”»)") and not is_label_line(ln)
        same_note = is_caps(ln) and is_caps(previous) and not ln.upper().startswith("OPPURE")
        if previous.casefold().startswith("odore e sapore") and ln.casefold().startswith("sapore"):
            taste = ln.split(":", 1)[-1].strip() if ":" in ln else ln
            taste = re.sub(r"(?i)^sapore\s+", "", taste)
            merged[-1] = previous.rstrip(" ,") + ", sapore " + taste
            continue
        if continues or same_note:
            merged[-1] = previous + " " + ln
        else:
            merged.append(ln)

    traits = []
    for ln in merged:
        ln = re.sub(r"\s+", " ", ln).strip(" ;")
        ln = re.sub(r"\b([A-ZÀ-Ù]{4,})([A-ZÀ-Ù]{2})\2\b", r"\1\2", ln)
        alias = re.fullmatch(r"OPPURE\s+([A-Z]{4,})", ln)
        if alias:
            ln = "Oppure " + alias.group(1).lower()
        else:
            ln = normalize_field(ln)
        if len(ln) >= 3:
            traits.append(ln)
    return traits


def is_caps(line: str) -> bool:
    letters = [c for c in line if c.isalpha()]
    if len(letters) < 8:
        return False
    return sum(c.isupper() for c in letters) / len(letters) >= 0.85


def is_label_line(line: str) -> bool:
    low = line.casefold().lstrip()
    return any(low.startswith(label) for label in LABELS)


FUNCTION_WORDS = {
    "A", "AL", "ALLA", "ANCHE", "CHE", "CI", "COI", "COME", "CON", "DA", "DAL",
    "DEI", "DEL", "DELLA", "DELLE", "DI", "DOPO", "E", "ED", "FRA", "GLI", "IL",
    "IN", "INFATTI", "LA", "LE", "LI", "LO", "MA", "NEL", "NELLA", "NON", "O",
    "PER", "PIU", "POI", "SE", "SI", "SONO", "SU", "SUA", "SUL", "SUO", "TRA",
    "UN", "UNA", "VA",
}


def join_broken_word(previous: str, line: str) -> tuple[str, str]:
    words = previous.split()
    next_words = line.split()
    if words and next_words:
        tail = re.sub(r"[^A-Za-zÀ-öø-ÿ]+$", "", words[-1])
        head = re.sub(r"^[^A-Za-zÀ-öø-ÿ]+", "", next_words[0])
        duplicated = (
            len(head) > len(tail)
            and tail
            and head.casefold().startswith(tail.casefold())
            and (len(tail) >= 2 or (len(tail) == 1 and head.isupper() and len(head) >= 4))
        )
        if duplicated:
            words.pop()
            previous = " ".join(words)
    match = re.match(r"^([A-ZÀ-Ù]{1,3})\s+(\S.*)$", line)
    words = previous.split()
    if match and words and words[-1].isupper():
        frag, rest = match.group(1), match.group(2)
        last = re.sub(r"[^A-ZÀ-Ù]+$", "", words[-1])
        rest_first = re.sub(r"^[^A-Za-zÀ-öø-ÿ]+", "", rest.split()[0])
        completes = len(frag) == 1 and rest_first.upper().startswith(frag)
        cut_word = (
            frag not in FUNCTION_WORDS
            and last not in FUNCTION_WORDS
            and len(frag) <= 3
            and 2 <= len(last) <= 8
            and last[-1:] not in "AEIOUÀÈÉÌÒÙ"
        )
        short_piece = (
            len(frag) == 1
            and frag not in FUNCTION_WORDS
            and last not in FUNCTION_WORDS
            and len(last) <= 3
        )
        if last and (completes or cut_word or short_piece):
            words[-1] = last + frag
            return " ".join(words), rest
    return previous, line


def normalize_field(line: str) -> str:
    low = line.casefold().lstrip()
    for label in LABELS:
        if not low.startswith(label):
            continue
        rest = line.lstrip()[len(label) :].lstrip(" :")
        if rest.casefold().startswith(label):
            rest = rest[len(label) :].lstrip(" :")
        title = label[:1].upper() + label[1:]
        return f"{title}: {rest}" if rest else title
    return line


def keep_image(info: dict) -> bool:
    xref = info.get("xref") or 0
    if xref <= 0:
        return False
    box = info["bbox"]
    width = box[2] - box[0]
    height = box[3] - box[1]
    if width < 160 or height < 110:
        return False
    if info.get("width", 0) < 180 or info.get("height", 0) < 120:
        return False
    ratio = width / height if height else 99
    if ratio > 3.2 or ratio < 0.28:
        return False
    return True


def average_hash(path: Path, size: int = 12) -> int:
    image = Image.open(path).convert("L").resize((size, size), Image.Resampling.LANCZOS)
    pixels = list(image.get_flattened_data())
    average = sum(pixels) / len(pixels)
    bits = 0
    for index, pixel in enumerate(pixels):
        if pixel > average:
            bits |= 1 << index
    return bits


def dedupe_photos(paths: list[Path]) -> list[str]:
    """La stessa foto è sulla scheda e, più grande, nella pagina dopo. Resta la più nitida."""
    kept: list[tuple[int, int, Path]] = []
    dropped: list[Path] = []
    for path in paths:
        with Image.open(path) as image:
            pixels = image.size[0] * image.size[1]
        digest = average_hash(path)
        match = next((i for i, (old, _, _) in enumerate(kept) if (old ^ digest).bit_count() <= 4), None)
        if match is None:
            kept.append((digest, pixels, path))
            continue
        _, old_pixels, old_path = kept[match]
        if pixels > old_pixels:
            dropped.append(old_path)
            kept[match] = (digest, pixels, path)
        else:
            dropped.append(path)
    for path in dropped:
        path.unlink(missing_ok=True)
    folder = paths[0].parent
    staged = []
    for index, (_, _, path) in enumerate(kept, start=1):
        dest = folder / f"tieni-{index:02d}.jpg"
        path.rename(dest)
        staged.append(dest)
    rels = []
    for index, path in enumerate(staged, start=1):
        dest = folder / f"{index:02d}.jpg"
        path.rename(dest)
        rels.append(str(dest.relative_to(ROOT)))
    return rels


def drop_rejected(name: str, rels: list[str]) -> list[str]:
    """Toglie le foto segnate in REJECTED_HASHES e rinumera quelle che restano."""
    banned = REJECTED_HASHES.get(name, [])
    if not banned:
        return rels
    kept: list[Path] = []
    removed = False
    for rel in rels:
        path = ROOT / rel
        digest = average_hash(path)
        if any((digest ^ item).bit_count() <= 12 for item in banned):
            path.unlink(missing_ok=True)
            removed = True
        else:
            kept.append(path)
    if not removed:
        return rels
    if not kept:
        return []
    folder = kept[0].parent
    staged: list[Path] = []
    for index, path in enumerate(kept, start=1):
        dest = folder / f"tieni-{index:02d}.jpg"
        path.rename(dest)
        staged.append(dest)
    out: list[str] = []
    for index, path in enumerate(staged, start=1):
        dest = folder / f"{index:02d}.jpg"
        path.rename(dest)
        out.append(str(dest.relative_to(ROOT)))
    return out


def is_illustration(path: Path) -> bool:
    """I disegni piatti di Canva, come il paesaggio decorativo, hanno pochissimi colori."""
    image = Image.open(path).convert("RGB").resize((64, 48), Image.Resampling.BOX)
    colors = image.getcolors(64 * 48) or []
    return len(colors) < 500


def save_jpeg(doc: pymupdf.Document, xref: int, dest: Path) -> bool:
    extracted = doc.extract_image(xref)
    image = Image.open(io.BytesIO(extracted["image"]))
    if image.mode != "RGB":
        image = image.convert("RGB")
    image.thumbnail((1400, 1400), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "JPEG", quality=82, optimize=True)
    if is_illustration(dest):
        dest.unlink(missing_ok=True)
        return False
    return True


# Gruppo di specie usato dal filtro. I codici brevi sono quelli delle domande.
FAMIGLIA = {
    'Amanita phalloides': 'Amanita',
    'Amanita phalloides var. alba': 'Amanita',
    'Amanita verna': 'Amanita',
    'Amanita virosa': 'Amanita',
    'Cortinarius orellanus': 'Cortinarius',
    'Cortinarius speciosissimus': 'Cortinarius',
    'Galerina marginata': 'Galerina',
    'Gyromitra esculenta': 'Gyromitra',
    'Lepiota brunneoincarnata': 'Lepiota',
    'Lepiota helveola': 'Lepiota',
    'Lepiota subincarnata': 'Lepiota',
    'Tricholoma equestre': 'Tr',
    'Agaricus bresadolanus': 'Ag',
    'Agaricus xanthodermus': 'Ag',
    'Amanita muscaria': 'Amanita',
    'Amanita pantherina': 'Amanita',
    'Clitocybe dealbata': 'Clitocybe',
    'Entoloma sinuatum': 'Entoloma',
    'Hebeloma sinapizans': 'Hebeloma',
    'Hypholoma fasciculare': 'Hypholoma',
    'Hypholoma lateritium': 'Hypholoma',
    'Inocybe fastigiata': 'Inocybe',
    'Lactarius piperatus': 'RL',
    'Lepiota cristata': 'Lepiota',
    'Mycena pura': 'Mycena',
    'Omphalotus olearius': 'Omphalotus',
    'Paxillus involutus': 'Paxillus',
    'Ramaria formosa': 'Ramaria',
    'Rubroboletus lupinus': 'Rubroboletus',
    'Rubroboletus satanas': 'Rubroboletus',
    'Russula luteotacta': 'RL',
    'Russula torulosa': 'RL',
    'Tricholoma bresadolanum': 'Tr',
    'Tricholoma pardinum': 'Tr',
    'Tricholoma sulphureum': 'Tr',
    'Agaricus arvensis': 'Ag',
    'Agaricus bitorquis': 'Ag',
    'Agaricus campestris': 'Ag',
    'Agaricus crocodilinus': 'Ag',
    'Amanita caesarea': 'Ac',
    'Armillaria mellea': 'Am',
    'Auricularia auricola-judae': 'Au',
    'Boletus aereus': 'Be',
    'Boletus aestivalis': 'Be',
    'Boletus edulis': 'Be',
    'Boletus pinophilus': 'Be',
    'Boletus regius': 'Bu',
    'Calocybe gambosa': 'Ca',
    'Cantharellus cibarius': 'Cc',
    'Cantharellus lutescens': 'Cc',
    'Craterellus cornucopioides': 'Cr',
    'Cuphophyllus pratensis': 'Cu',
    'Cyclocybe aegerita': 'Cy',
    'Hemileccinum impolitum': 'Lg',
    'Hydnum albidum': 'Hr',
    'Hydnum repandum': 'Hr',
    'Hydnum rufescens': 'Hr',
    'Hygrophorus penarioides': 'Hy',
    'Hygrophorus russula': 'Hy',
    'Infundibulicybe geotropa': 'Infundibulicybe',
    'Lactarius deliciosus': 'RL',
    'Lactarius sanguifluus': 'RL',
    'Leccinellum crocipodium': 'Lg',
    'Leccinum aurantiacum': 'Lg',
    'Leccinum durisculum': 'Lg',
    'Leccinum quercinum': 'Lg',
    'Macrolepiota mastoidea': 'Mp',
    'Macrolepiota procera': 'Mp',
    'Marasmius oreades': 'Mo',
    'Morchella conica': 'Mg',
    'Morchella esculenta': 'Mg',
    'Pleurotus ostreatus': 'Pl',
    'Russula aurea': 'RL',
    'Russula cyanoxantha': 'RL',
    'Russula delica': 'RL',
    'Russula heterophylla': 'RL',
    'Russula vesca': 'RL',
    'Russula virescens': 'RL',
    'Suillus granulatus': 'Sg',
    'Suillus luteus': 'Sg',
    'Tricholoma acerbum': 'Tr',
    'Tricholoma terreum': 'Tr',
    'Xerocomus subtomentosus': 'Xb',
}

def build() -> None:
    if FOTO.exists():
        shutil.rmtree(FOTO)
    species = []
    docs = []
    for source in PDFS:
        doc = pymupdf.open(source["path"])
        docs.append(doc)
        current = None
        for index, page in enumerate(doc):
            if index < 2:
                continue
            text = page.get_text("text") or ""
            parsed = parse_card(text) if text.strip() else None
            if parsed:
                genus, epithet_raw = parsed
                epithet = SPELLING.get((genus, epithet_raw), epithet_raw)
                answers = [tokens_of_name(genus, epithet)]
                original = tokens_of_name(genus, epithet_raw)
                if original != answers[0]:
                    answers.append(original)
                for extra in EXTRA_ANSWERS.get((genus, epithet), []):
                    if extra not in answers:
                        answers.append(extra)
                for alias_epithet in oppure_epithets(text):
                    alias = tokens_of_name(genus, alias_epithet)
                    if alias not in answers:
                        answers.append(alias)
                # dedup answers
                unique_answers = []
                for answer in answers:
                    if answer not in unique_answers:
                        unique_answers.append(answer)
                current = {
                    "allegato": source["allegato"],
                    "label": source["label"],
                    "genus": genus,
                    "epithet": epithet,
                    "name": f"{genus} {epithet}",
                    "answers": unique_answers,
                    "common": common_names(text),
                    "_text": text,
                    "_xrefs": [],
                    "_doc": doc,
                }
                species.append(current)
            elif current is None:
                continue
            infos = [info for info in page.get_image_info(xrefs=True) if keep_image(info)]
            infos.sort(key=lambda info: (round(info["bbox"][1]), round(info["bbox"][0])))
            seen = set(current["_xrefs"])
            for info in infos:
                xref = info["xref"]
                if xref in seen:
                    continue
                seen.add(xref)
                current["_xrefs"].append(xref)

    common_count: dict[str, int] = {}
    for item in species:
        for name in item["common"]:
            key = name.casefold()
            common_count[key] = common_count.get(key, 0) + 1

    exported = []
    for number, item in enumerate(species, start=1):
        sid = f"s{number:02d}"
        saved = []
        for photo_index, xref in enumerate(item["_xrefs"], start=1):
            dest = ROOT / "foto" / sid / f"{photo_index:02d}.jpg"
            if save_jpeg(item["_doc"], xref, dest):
                saved.append(dest)
        photos = dedupe_photos(saved) if saved else []
        photos = drop_rejected(item["name"], photos)
        base_epithet = item["epithet"].split(" var. ")[0]
        base_tokens = set(tokens_of_name(item["genus"], base_epithet))
        variety = [token for token in item["answers"][0] if token not in base_tokens]
        commons = [name for name in item["common"] if common_count[name.casefold()] == 1]
        exported.append(
            {
                "id": sid,
                "name": item["name"],
                "allegato": item["allegato"],
                "label": item["label"],
                "answers": item["answers"],
                "variety": variety,
                "common": commons,
                "traits": traits_from(item.get("_text", "")),
                "photos": photos,
                "famiglia": FAMIGLIA[item["name"]],
            }
        )
        print(f"{sid} {item['allegato']} {item['name']:42} foto {len(photos):2d}  risposte {item['answers']}")

    for doc in docs:
        doc.close()

    empty = [item["name"] for item in exported if not item["photos"]]
    if empty:
        raise SystemExit(f"Specie senza foto: {empty}")

    DATA.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(exported, ensure_ascii=False, indent=2)
    DATA.write_text(payload, encoding="utf-8")
    (DATA.parent / "species.js").write_text("window.SPECIES = " + payload + ";\n", encoding="utf-8")
    total_photos = sum(len(item["photos"]) for item in exported)
    print(f"\n{len(exported)} specie, {total_photos} foto -> {DATA}")


if __name__ == "__main__":
    build()
