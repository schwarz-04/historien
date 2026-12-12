# Historien 🗺️

Interaktive Geschichtskarten für die Schule: ein Menü mit Epochen, zu jeder Epoche eine Karte mit Zeitstrahl, farbigen Machtverhältnissen, Ereignistexten am richtigen Ort, Herrschern, Feldzügen, Überblick und Quiz.

**Online:** https://schwarz-04.github.io/historien/

## Epochen

| Epoche | Zeitraum | Abschnitte |
|---|---|---|
| 📜 Das Alte Testament | ca. 1850–400 v. Chr. | Erzväter · Ägypten und Auszug · Richterzeit · Königreich · Israel und Juda · Exil und Rückkehr |
| 🏺 Griechische Sagen | Sagenzeit (antike Zählung) bis Homer | Heldensagen · Trojanischer Krieg · Irrfahrten und Heimkehr · Homer |
| 🏛️ Hellas im Krieg | 560–404 v. Chr. | Aufstieg Persiens · Ionischer Aufstand · Perserkriege · Zwischen den Kriegen · Peloponnesischer Krieg |
| ⚔️ Alexander der Große | 359–301 v. Chr. | Aufstieg Makedoniens · Sieg über Persien · Zug nach Osten · Rückkehr und Tod · Diadochen |
| 🦅 Das Römische Reich | 753 v. Chr.–476 n. Chr. | Königszeit · Republik · Kaiserzeit |
| ✝️ Das Neue Testament | ca. 7 v. Chr.–100 n. Chr. | Geburt und Kindheit · Wirken Jesu · Die ersten Christen · Reisen des Paulus · Rom und Ausblick |
| 🛡️ Kriege im Mittelalter | 732–1492 | Frühmittelalter · Hochmittelalter · Spätmittelalter · Ende des Mittelalters |
| ✠ Die Kreuzzüge | 1095–1291 | Erster Kreuzzug · Kreuzfahrerstaaten · Dritter Kreuzzug · Späte Kreuzzüge |
| 🧭 Entdecker der Welt | 1271–1804 (Weltkarte) | Wege nach Asien · Um Afrika herum · Neue Welten · Eroberer und Weltumsegler · Vermessung der Welt |
| 🦊 Machiavelli und die Italienischen Kriege | 1469–1532 | Florenz der Medici · Die Franzosen kommen · Im Dienst der Republik · Exil und „Der Fürst“ · Letzte Jahre |
| 🇫🇷 Die Französische Revolution | 1774–1804 | Vorabend · Die Revolution beginnt · Republik und Terror · Direktorium · Napoleon |

## Was jede Karte kann

- **Konfliktparteien und Reiche in Farbe** mit Legende, die sich dem Zeitabschnitt anpasst (schraffiert = Aufstand)
- **Zeitstrahl**: Regler ziehen, Ereignis-Punkte antippen, ⏮ ⏭ springen, Abschnitte zoomen den Zeitstrahl
- **Ereigniskarten** direkt am Ort: Text, beide Seiten mit Anführern und (geschätzten) Truppenstärken, Ergebnis, Folge
- **Abbildungen** von Personen, Herrschern und Orten aus Wikipedia/Wikimedia Commons, mit Urheber, Lizenz und Link unter jedem Bild (antippen = groß anzeigen)
- **Lehren** bei wichtigen Ereignissen: 🧠 kluge Züge, die sich auf andere Lagen übertragen lassen, ⚠️ vermeidbare Fehler, 💡 allgemeine Lehren und (in der Machiavelli-Epoche) 📜 Machiavellis Lehren aus „Der Fürst“ und den „Discorsi“. Alle Lehren einer Epoche stehen im Überblick (📖 → „Alle Lehren der Epoche“); ein Tipp darauf springt zum Ereignis
- **Feldzüge, Reisen und Flottenwege** als animierte Linien
- **Herrscher und Anführer** zum gewählten Jahr
- **Sprachausgabe** (🔊 oben, an/aus): liest jede neu geöffnete Ereigniskarte vor; einzelne Karten mit „Vorlesen“
- **Geführte Tour** (▶), bei eingeschalteter Sprachausgabe vorgelesen
- **Überblick** (📖): Ursachen, Verlauf, Folgen, Merksatz
- **Quiz** (❓) mit Auswahl-, Jahres- und „Wo liegt …?“-Fragen auf der Karte
- **Fortschritt** (entdeckte Ereignisse, Quiz-Sterne) bleibt im Browser gespeichert

Tastatur: ← → nächstes/voriges Ereignis, Umschalt + ← → ein Jahr, Leertaste Tour, + − Zoom.

Direktlinks: `karte.html?e=rom#ereignis=cannae216`, `karte.html?e=griechen#jahr=480`, `karte.html?e=nt#abschnitt=paulus`. Alte Links auf die Griechenland-Karte (`…/historien/#ereignis=…`) werden weitergeleitet.

## Dateien

- `index.html`: Menü mit Zeitleiste und Kacheln
- `karte.html`, `app.js`, `style.css`: die Karten-App (für alle Epochen gleich)
- `epochen/epochen.js`: Liste der Epochen für das Menü
- `epochen/<id>/history.js`: alle Inhalte einer Epoche (Parteien, Regionen über die Zeit, Ereignisse, Feldzüge, Herrscher, Überblick, Quiz)
- `epochen/<id>/lehren.js`: Lehren je Ereignis als `[Art, Regel, Erklärung]` mit Art `z` (kluger Zug), `f` (vermeidbarer Fehler), `r` (Lehre), `m` (Machiavellis Lehre)
- `epochen/<id>/bilder.js`: Abbildungen je Ereignis (Wikipedia-Artikel und Datei auf Wikimedia Commons; Urheber und Lizenz werden beim Anzeigen über die Commons-API geladen)
- `epochen/<id>/map-data.js`, `regions-data.js`: Kartendaten, erzeugt mit den Skripten in `tools/`

Neue Epoche anlegen: Ordner unter `epochen/` mit den Dateien anlegen und in `epochen/epochen.js` eintragen.

Kartendaten erzeugen (Natural Earth 1:10m, gemeinfrei):

```
python3 tools/build_map.py <natural-earth-geojson> epochen/rom/map-data.js -10.5 46 23.5 57 42 0.3
python3 tools/build_regions.py tools epochen/rom/regions-data.js regions_welt -10.5 46 23.5 57 42
```

Ausschnitte: Hellas `11 56 23.5 48.5 36 0.24` (Regionen: `regions_griechen`), Alexander `18 78.5 22 46 35 0.32`, Altes Testament `24 54 23.5 41.5 32 0.22`, Neues Testament `11 46 29 46 37 0.2` (Regionen jeweils `regions_welt`), Sagen `7.5 44.5 29 47.5 38 0.26` (`regions_griechen`), Kreuzzüge `-10.5 50 28 57.5 42 0.32`, Mittelalter `-11 45 34 63 48 0.32`, Revolution `-10 36 29 56 44 0.26` (jeweils `regions_europa`), Machiavelli `0.5 20 36.5 48.8 44 0.18` (`regions_italien`: Italien der Renaissance mit Stadtstaaten, sonst wie `regions_europa`), Entdecker `-180 180 -58 80 25 2.2 6` (`regions_erde`; die Zahl 6 ist die Mindestfläche für Inseln).

## Hinweise zu den Inhalten

Grenzen sind vereinfacht. Viele Zahlen stammen aus antiken Quellen und sind oft übertrieben; wo möglich stehen heutige Schätzungen dabei. Bei den biblischen Epochen wird zwischen der Erzählung der Bibel und dem, was Geschichtsforschung und Archäologie sagen, unterschieden. Frühe Jahreszahlen sind unsicher und als „ca.“ gekennzeichnet.

## Datenschutz

Keine Konten, kein Server, keine Werbung. Fortschritt und Einstellungen bleiben lokal im Browser. Schriften werden von Google Fonts geladen. Die Abbildungen und ihre Lizenzangaben werden direkt von Wikimedia (commons.wikimedia.org, thumb.wikimedia.org bzw. upload.wikimedia.org) geladen; dabei sieht Wikimedia die IP-Adresse. Bilder lassen sich in den Einstellungen (☰ Legende) ausschalten. Die Sprachausgabe nutzt die Stimmen des Geräts bzw. Browsers (manche Browser verwenden dafür Online-Stimmen).
