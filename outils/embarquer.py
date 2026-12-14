#!/usr/bin/env python3
"""python3 outils/embarquer.py ideaN <beat> <fichier_sortie.html>      (ex. : idea1 2 /tmp/idea1_beat2.html)
Fabrique UNE page HTML autonome d'UN SEUL beat (scripts et SVG embarqués en base64) pour le regarder.
Réservée à l'aperçu : l'agent travaille toujours sur la version à chemins (beats/beatN/index.html), ne lit jamais ce fichier
(trop long, il coûterait des jetons) et ne le commite pas. Seuls les assets cités par le beat sont embarqués."""
import sys, os, re, glob, base64
if len(sys.argv) != 4: sys.exit(__doc__)
idee, beat, sortie = sys.argv[1], sys.argv[2].replace("beat", ""), sys.argv[3]
b = f"{idee}/animation/etape3_animation/"
def lire(p): return open(b + p, encoding="utf8").read()
page = lire(f"beats/beat{beat}/index.html").replace('<base href="../../">\n', "")
srcs = re.findall(r'<script src="([^"]+)"></script>', page)
texte = "".join(lire(s) for s in srcs if s.startswith(("commun/", "beats/")))
uris, vides = {}, []
for f in sorted(glob.glob(b + "assets/*/*.svg") + glob.glob(b + "decors/*.svg")):
    rel = os.path.relpath(f, b).replace(os.sep, "/")
    nom = os.path.basename(f)[:-4]
    asset = rel.split("/")[1] if rel.startswith("assets/") else nom
    if asset in texte or nom in texte:
        uris[rel] = "data:image/svg+xml;base64," + base64.b64encode(open(f, "rb").read()).decode()
    else:
        vides.append(rel)
def embarque(m):
    js = lire(m.group(1))
    for rel, uri in list(uris.items()) + [(v, "") for v in vides]:
        js = js.replace('"' + rel + '"', '"' + uri + '"').replace("'" + rel + "'", "'" + uri + "'")
    return "<script>\n" + js + "\n</script>"
page = re.sub(r'<script src="([^"]+)"></script>', embarque, page)
open(sortie, "w", encoding="utf8").write(page)
print("OK", sortie, round(len(page) / 1e6, 2), "Mo,", len(uris), "SVG embarqués")
