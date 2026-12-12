#!/usr/bin/env python3
"""Schneidet Natural-Earth-Daten (Public Domain) auf den Kartenausschnitt zu,
vereinfacht sie und schreibt SVG-Pfade nach map-data.js.

Projektion: abstandstreue Zylinderprojektion mit cos(38°)-Faktor
  x = (lon - LON0) * K * cos(38°),  y = (LAT1 - lat) * K
"""
import json, math, sys

SRC = sys.argv[1]
OUT = sys.argv[2]
# Aufruf: build_map.py NE-ORDNER AUSGABE [LON0 LON1 LAT0 LAT1 PHI EPS]
A = [float(v) for v in sys.argv[3:]] or [11.0, 46.0, 29.5, 46.0, 38.0, 0.22]
LON0, LON1, LAT0, LAT1, PHI = A[:5]
EPS = A[5] if len(A) > 5 else 0.22
MINA = A[6] if len(A) > 6 else None  # Mindestfläche (px²) für Inseln, optional
K = 40.0
CX = K * math.cos(math.radians(PHI))
W = (LON1 - LON0) * CX
H = (LAT1 - LAT0) * K
PAD = 0.3  # Grad Rand fürs Zuschneiden


def proj(p):
    return ((p[0] - LON0) * CX, (LAT1 - p[1]) * K)


def clip_ring(ring, xmin, ymin, xmax, ymax):
    """Sutherland-Hodgman gegen ein Rechteck (lon/lat)."""
    def clip(pts, inside, inter):
        out = []
        n = len(pts)
        for i in range(n):
            cur, prev = pts[i], pts[i - 1]
            ci, pi = inside(cur), inside(prev)
            if ci:
                if not pi:
                    out.append(inter(prev, cur))
                out.append(cur)
            elif pi:
                out.append(inter(prev, cur))
        return out

    def ix(x):
        return lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))

    def iy(y):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y)

    pts = [tuple(p[:2]) for p in ring]
    if pts and pts[0] == pts[-1]:
        pts = pts[:-1]
    for inside, inter in (
        (lambda p: p[0] >= xmin, ix(xmin)),
        (lambda p: p[0] <= xmax, ix(xmax)),
        (lambda p: p[1] >= ymin, iy(ymin)),
        (lambda p: p[1] <= ymax, iy(ymax)),
    ):
        if not pts:
            break
        pts = clip(pts, inside, inter)
    return pts


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]
        bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        L = math.hypot(dx, dy) or 1e-9
        best, bi = -1, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            d = abs(dy * px - dx * py + bx * ay - by * ax) / L
            if d > best:
                best, bi = d, i
        if best > eps:
            keep[bi] = True
            stack.append((a, bi))
            stack.append((bi, b))
    return [p for p, k in zip(pts, keep) if k]


def rdp_ring(pts, eps):
    x0, y0 = pts[0]
    far = max(range(len(pts)), key=lambda i: (pts[i][0] - x0) ** 2 + (pts[i][1] - y0) ** 2)
    a = rdp(pts[: far + 1], eps)
    b = rdp(pts[far:] + [pts[0]], eps)
    return a[:-1] + b[:-1]


def area(pts):
    s = 0
    for i in range(len(pts)):
        x1, y1 = pts[i - 1]
        x2, y2 = pts[i]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2


def fmt(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s


def ring_path(pts):
    out = ["M" + fmt(pts[0][0]) + " " + fmt(pts[0][1])]
    px, py = pts[0]
    for x, y in pts[1:]:
        out.append("l" + fmt(x - px) + " " + fmt(y - py))
        px, py = round(px + round(x - px, 1), 1), round(py + round(y - py, 1), 1)
        px, py = x, y
    return "".join(out) + "z"


def ring_path_abs(pts):
    return "M" + "L".join(fmt(x) + " " + fmt(y) for x, y in pts) + "Z"


def polys(fname):
    d = json.load(open(fname))
    for f in d["features"]:
        g = f["geometry"]
        if g is None:
            continue
        if g["type"] == "Polygon":
            yield g["coordinates"]
        elif g["type"] == "MultiPolygon":
            yield from g["coordinates"]


def build_land(files, eps, min_area):
    parts = []
    n_pts = 0
    for fn in files:
        for poly in polys(fn):
            for ring in poly:
                c = clip_ring(ring, LON0 - PAD, LAT0 - PAD, LON1 + PAD, LAT1 + PAD)
                if len(c) < 3:
                    continue
                pp = [proj(p) for p in c]
                if area(pp) < min_area:
                    continue
                s = rdp_ring(pp, eps)
                if len(s) < 3:
                    continue
                n_pts += len(s)
                parts.append(ring_path_abs(s))
    return "".join(parts), n_pts


RIVERS = {"Nile", "Rosetta Branch", "Damietta Branch", "Danube", "Euphrates", "Al Furat", "Firat",
          "Tigris", "Dicle", "Evros", "Byk Menderes", "Haliacmon", "Strymnas", "Sakarya",
          "Jordan", "Tevere", "Ceyhan", "Donau", "Shatt al Arab", "Indus", "Rhein", "Rhin", "Rhine", "Seine",
          "Ebro", "Elbe", "Loire", "Amu  Darya", "Syr  Darya", "Panj", "Tajo", "Tejo", "Chenab", "Dniester", "Don",
          "Duero", "Garonne", "Helmand", "Po", "Rhne", "Rhône", "Sutlej", "Thames", "Jhelum", "Beas", "Ravi",
          "Kabul", "Dnepre", "Dnipro", "Arno", "Vardar", "Axios", "Maritsa", "Morava", "Sava", "Drava", "Main",
          "Mosel", "Moselle", "Weser", "Lippe", "Volga", "Tisa", "Mur", "Inn",
          "Mississippi", "Missouri", "Ohio", "Amazonas", "Orinoco", "Paraná", "Niger", "Congo", "Zambezi", "Chang Jiang",
          "Yangtze", "Huang", "Ganges", "Brahmaputra", "Ob", "Yenisey", "Lena", "Amur", "Mekong", "St. Lawrence",
          "Oder", "Vistula", "Neva", "Daugava", "Neman", "Guadalquivir", "Shannon", "Severn", "Vltava", "Marne",
          "Maas", "Schelde", "Dordogne", "Durance", "Bug", "Pripyat", "Prut", "Olt", "Mures", "Gambia", "Limpopo",
          "Colorado", "Rio Grande", "Hudson", "Volkhov", "Kama"}
KIZ = "Kiz"


def build_rivers(fn, eps):
    d = json.load(open(fn))
    parts = []
    for f in d["features"]:
        nm = f["properties"].get("name") or ""
        if nm not in RIVERS and not nm.startswith(KIZ):
            continue
        g = f["geometry"]
        cs = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
        for c in cs:
            pts = [p for p in c if LON0 - PAD <= p[0] <= LON1 + PAD and LAT0 - PAD <= p[1] <= LAT1 + PAD]
            if len(pts) < 2:
                continue
            pp = rdp([proj(p) for p in pts], eps)
            parts.append("M" + "L".join(fmt(x) + " " + fmt(y) for x, y in pp))
    return "".join(parts)


LAKES = {"Dead Sea", "Sea of Galilee", "Lake Van", "Lake Urmia", "Lake Tuz", "Lake Sevan", "Lake Geneva",
         "Bodensee", "Lago di Garda", "Lake Balaton", "Lake Skadar", "Lago di Bracciano", "Issyk-Kul", "Lake Balkhash",
         "Lake Superior", "Lake Michigan", "Lake Huron", "Lake Erie", "Lake Ontario", "Lake Victoria", "Lake Tanganyika",
         "Lake Malawi", "Lake Baikal", "Lake Ladoga", "Lake Onega", "Lake Peipus", "Lago Titicaca", "Lake Chad",
         "Great Bear Lake", "Great Slave Lake", "Lake Winnipeg", "North Aral Sea", "South Aral Sea", "Vänern", "Vättern"}


def build_lakes(fn, eps):
    d = json.load(open(fn))
    parts = []
    for f in d["features"]:
        if f["properties"].get("name") not in LAKES or f["geometry"] is None:
            continue
        g = f["geometry"]
        for poly in (g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]):
            for ring in poly:
                c = clip_ring(ring, LON0 - PAD, LAT0 - PAD, LON1 + PAD, LAT1 + PAD)
                if len(c) < 3:
                    continue
                s = rdp_ring([proj(p) for p in c], eps)
                if len(s) >= 3:
                    parts.append(ring_path_abs(s))
    return "".join(parts)


land, n1 = build_land([f"{SRC}/ne_10m_land.geojson"], EPS, MINA if MINA is not None else 0.05)
isl, n2 = build_land([f"{SRC}/ne_10m_minor_islands.geojson"], max(0.15, EPS * 0.7), MINA if MINA is not None else (0.02 if EPS < 0.3 else 0.3))
riv = build_rivers(f"{SRC}/ne_10m_rivers_lake_centerlines.geojson", max(0.6, EPS * 2))
lakes = build_lakes(f"{SRC}/ne_10m_lakes.geojson", EPS)

with open(OUT, "w") as fh:
    fh.write("// Küstenlinien und Flüsse: Natural Earth 1:10m (Public Domain), zugeschnitten und vereinfacht.\n")
    fh.write("// Erzeugt mit tools/build_map.py. Projektion: siehe dort.\n")
    fh.write(f"window.MAPDATA={{w:{fmt(W)},h:{fmt(H)},lon0:{LON0},lat1:{LAT1},k:{K},cx:{CX:.4f},\n")
    fh.write("land:" + json.dumps(land + isl) + ",\n")
    fh.write("lakes:" + json.dumps(lakes) + ",\n")
    fh.write("rivers:" + json.dumps(riv) + "};\n")
print("points", n1, n2, "bytes", len(land) + len(isl) + len(riv), "W", W, "H", H)
