#!/usr/bin/env python3
"""Berechnet aus den Saatpunkten in regions.py Voronoi-Zellen (Halbebenen-Schnitt),
fasst sie zu Regionen zusammen und schreibt regions-data.js.
Die Zellen werden in der App mit der Landmaske beschnitten (SVG clipPath)."""
import math, json, sys, importlib
# Aufruf: build_regions.py TOOLS-ORDNER AUSGABE MODUL LON0 LON1 LAT0 LAT1 PHI
sys.path.insert(0, sys.argv[1])
OUT = sys.argv[2]
REGIONS = importlib.import_module(sys.argv[3] if len(sys.argv) > 3 else "regions").REGIONS
A = [float(v) for v in sys.argv[4:]] or [11.0, 46.0, 29.5, 46.0, 38.0]
LON0, LON1, LAT0, LAT1, PHI = A
K = 40.0
CX = K * math.cos(math.radians(PHI))
W, H = (LON1 - LON0) * CX, (LAT1 - LAT0) * K


def proj(lon, lat):
    return ((lon - LON0) * CX, (LAT1 - lat) * K)


seeds = []  # (x, y, region)
for rid, pts in REGIONS.items():
    for lon, lat in pts:
        if not (LON0 - 8 <= lon <= LON1 + 8 and LAT0 - 6 <= lat <= LAT1 + 6):
            continue
        x, y = proj(lon, lat)
        seeds.append((x, y, rid))

M = 60
BOX = [((-M, -M), -1), ((W + M, -M), -1), ((W + M, H + M), -1), ((-M, H + M), -1)]


def clip(poly, px, py, nx, ny, c, lab):
    """Behalte Punkte mit nx*x+ny*y <= c. poly: [((x,y), label_der_kante_ab_hier)]"""
    out = []
    n = len(poly)
    for k in range(n):
        (p, L) = poly[k]
        (q, _) = poly[(k + 1) % n]
        dp = nx * p[0] + ny * p[1] - c
        dq = nx * q[0] + ny * q[1] - c
        if dp <= 0:
            if dq <= 0:
                out.append((p, L))
            else:
                t = dp / (dp - dq)
                I = (p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1]))
                out.append((p, L))
                out.append((I, lab))
        else:
            if dq <= 0:
                t = dp / (dp - dq)
                I = (p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1]))
                out.append((I, L))
    return out


cells = []
for i, (x, y, r) in enumerate(seeds):
    poly = list(BOX)
    others = sorted(range(len(seeds)), key=lambda j: (seeds[j][0] - x) ** 2 + (seeds[j][1] - y) ** 2)
    for j in others[1:]:
        sx, sy, _ = seeds[j]
        nx, ny = sx - x, sy - y
        if nx == 0 and ny == 0:
            continue
        mx, my = (x + sx) / 2, (y + sy) / 2
        # schneller Abbruch: Zelle liegt komplett diesseits
        c = nx * mx + ny * my
        if not poly:
            break
        if all(nx * p[0] + ny * p[1] <= c for p, _ in poly):
            # alle weiteren Saatpunkte sind noch weiter weg -> prüfen ob Zelle in Kreis
            rmax = max(math.hypot(p[0] - x, p[1] - y) for p, _ in poly)
            if math.hypot(nx, ny) > 2 * rmax:
                break
            continue
        poly = clip(poly, x, y, nx, ny, c, j)
    cells.append(poly)


def f(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s


region_paths = {}
borders = {}
for i, poly in enumerate(cells):
    rid = seeds[i][2]
    if len(poly) < 3:
        continue
    d = "M" + "L".join(f(p[0]) + " " + f(p[1]) for p, _ in poly) + "Z"
    region_paths.setdefault(rid, []).append(d)
    for k, (p, L) in enumerate(poly):
        if L < 0 or L < i:
            continue
        rj = seeds[L][2]
        if rj == rid:
            continue
        q = poly[(k + 1) % len(poly)][0]
        key = "|".join(sorted([rid, rj]))
        borders.setdefault(key, []).append("M" + f(p[0]) + " " + f(p[1]) + "L" + f(q[0]) + " " + f(q[1]))

with open(OUT, "w") as fh:
    fh.write("// Regionen (Voronoi-Zellen aus tools/regions.py), erzeugt mit tools/build_regions.py\n")
    fh.write("window.REGIONDATA={paths:" + json.dumps({k: "".join(v) for k, v in region_paths.items()}) + ",\n")
    fh.write("borders:" + json.dumps({k: "".join(v) for k, v in borders.items()}) + "};\n")
print(len(seeds), "seeds", len(region_paths), "regions", len(borders), "borders")
