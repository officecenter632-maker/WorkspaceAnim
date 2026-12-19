#!/usr/bin/env python3
"""Contrôle technique automatique de l'étape 2 (partie technique de la passe 2, 2.10).

Usage (depuis la racine du dépôt) :
    python3 outils/check_etape2.py projets/<projet>/ideaN

Vérifie : JSON valides, ids uniques, références existantes, une tâche d'assets.json
= une entrée de pieces.json, blocs d'animation complets, éléments en code présents
dans Liste_assets.md et elements_code.json, mots interdits (durées, « fixe »,
« immobile », « ou »), et recalcule chaque instant cité « mot (T s) » à partir de
speech_adapte.md (tolérance 0,02 s). Code de sortie 0 = tout est bon.
Ne remplace pas la relecture du contenu (passe 1) ni la simulation beat par beat.
"""
import json, os, re, sys

def main(idee):
    e2 = os.path.join(idee, "animation", "etape2_assets")
    errs, warns = [], []
    def load(n):
        try:
            return json.load(open(os.path.join(e2, n), encoding="utf-8"))
        except Exception as ex:
            errs.append(f"{n} : JSON illisible ({ex})"); return None
    A, P, E, R = (load(n) for n in ("assets.json", "pieces.json", "elements_code.json", "registre_verification.json"))
    liste = open(os.path.join(e2, "Liste_assets.md"), encoding="utf-8").read()
    if not (A and P and E):
        return errs, warns
    # assets.json
    ids = [t["id"] for t in A["taches"]]
    if len(set(ids)) != len(ids): errs.append("assets.json : ids en double")
    for t in A["taches"]:
        if not t.get("references"): errs.append(f"{t['id']} : aucune référence")
        for r in t.get("references", []):
            if not os.path.exists(r): errs.append(f"{t['id']} : référence absente {r}")
        p = t["prompt"]
        if not re.search(r"texte?\b", p, re.I): errs.append(f"{t['id']} : interdit sur le texte dans l'image absent du prompt")
        if "logo" not in p: errs.append(f"{t['id']} : interdit « logo » absent du prompt")
        if t["id"] not in P: errs.append(f"{t['id']} : absent de pieces.json")
    for k in P:
        if k not in ids: errs.append(f"pieces.json : {k} n'est pas dans assets.json")
        a = P[k].get("animation", {})
        for c in ("entree", "vie", "mouvements", "sortie"):
            if not a.get(c): errs.append(f"pieces.json {k} : champ animation.{c} vide")
        pids = {x["id"] for x in P[k]["pieces"]}
        for m in a.get("mouvements", []):
            for pc in m.get("pieces", []):
                if pc not in pids: errs.append(f"pieces.json {k} : pièce inconnue {pc}")
    # elements_code.json
    elts = [k for k in E if not k.startswith("_")]
    for k in elts:
        v = E[k]
        f = v.get("reference_style", {}).get("fichier", "")
        if not os.path.exists(os.path.join(e2, f)): errs.append(f"{k} : reference_style absent {f}")
        for c in ("entree", "vie", "mouvements", "sortie"):
            if not v.get(c): errs.append(f"{k} : champ {c} vide")
        if k not in liste: errs.append(f"{k} : absent de Liste_assets.md")
    # mots interdits dans les blocs d'animation
    txt = json.dumps(P, ensure_ascii=False) + json.dumps(E, ensure_ascii=False)
    for pat, nom, grave in [(r"(?<!Aucune )(?<!aucune )(?<!aucune écrite )durée|secondes", "durée", True), (r"immobile", "immobile", True),
                            (r"(?<!pieds )\bfixe", "fixe", True), (r"\sou\s", "« ou » (choix non tranché ?)", False),
                            (r"\ben \d+(,\d+)? s\b|pendant \d", "durée chiffrée", True)]:
        for m in re.finditer(pat, txt):
            (errs if grave else warns).append(f"mot interdit {nom} : …{txt[max(0,m.start()-40):m.end()+30]}…")
    # instants
    sp = os.path.join(idee, "animation", "etape1_speech", "speech_adapte.md")
    beats = {}
    for l in open(sp, encoding="utf-8"):
        m = re.match(r"\|\s*(\d+)\s*\|\s*([\d.]+)\s*\|\s*([\d.]+)\s*\|.*\|\s*([^|]+?)\s*\|\s*$", l)
        if m: beats[int(m[1])] = (float(m[2]), float(m[3]), m[4].split())
    n = 0
    for m in re.finditer(r"beat (\d)(?: → \d)?, « ?([^»]+?) ?» \((\d+),(\d+) s\)", txt):
        b, mot, a, c = int(m[1]), m[2], m[3], m[4]
        got = float(f"{a}.{c}"); n += 1
        if b not in beats: errs.append(f"instant : beat {b} introuvable dans speech_adapte.md"); continue
        s, e, ws = beats[b]
        norm = lambda x: re.sub(r"\W", "", x).lower()
        cand = [s + i * (e - s) / len(ws) for i, w in enumerate(ws) if norm(w) == norm(mot.split()[0])]
        if not cand: errs.append(f"instant : « {mot} » absent du beat {b}")
        elif min(abs(x - got) for x in cand) > 0.02: errs.append(f"instant : « {mot} » beat {b} cité {got}, calculé {[round(x,2) for x in cand]}")
    # registre
    if R and not (R["passe_1"]["faite"] and R["passe_2"]["faite"]): warns.append("registre : une passe est encore à false")
    print(f"{idee} : {len(ids)} assets, {len(elts)} éléments en code, {n} instants recalculés")
    return errs, warns

if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    errs, warns = main(sys.argv[1].rstrip("/"))
    for w in warns: print("  avertissement :", w)
    for e in errs: print("  ERREUR :", e)
    print("OK" if not errs else f"{len(errs)} erreur(s)")
    sys.exit(1 if errs else 0)
