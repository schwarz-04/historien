# Hellas im Krieg 🏛️

Interaktive Geschichtskarte (Web-App) zu den Kriegen der Griechen von 500 bis 404 v. Chr.:

- **Ionischer Aufstand** (499–494 v. Chr.)
- **Perserkriege** (492–479 v. Chr.)
- **Zwischen den Kriegen** (478–435 v. Chr., Attischer Seebund und Aufstieg Athens)
- **Peloponnesischer Krieg** (431–404 v. Chr.)

**Online:** https://schwarz-04.github.io/historien/

**Starten:** `index.html` öffnen oder über GitHub Pages ausliefern. Es wird kein Server und kein Build-Schritt gebraucht.

## Was die App kann

- **Karte** der östlichen Mittelmeerwelt (Griechenland, Ägäis, Kleinasien, Sizilien, Perserreich) mit Zoom und Verschieben (Maus, Mausrad, Finger)
- **Konfliktparteien in Farbe** mit Legende: Athen und seine Verbündeten, Sparta und seine Verbündeten, Hellenenbund, Perserreich und unterworfene Gebiete, Aufständische (schraffiert), Neutrale. Die Legende passt sich dem Zeitabschnitt an
- **Zeitstrahl** unten: Regler ziehen, Ereignis-Punkte antippen, ⏮ ⏭ springen von Ereignis zu Ereignis, Abschnitte (Ionischer Aufstand, Perserkriege …) zoomen den Zeitstrahl. Die Karte zeigt zu jedem Zeitpunkt die richtigen Machtverhältnisse
- **69 Ereignisse** mit kurzem Text direkt am Ort auf der Karte: Auslöser, Schlachten, Verträge, Aufstände. Bei Schlachten stehen beide Seiten, die Anführer, die **geschätzten Truppenstärken**, das Ergebnis und die Folge
- **Feldzüge und Flottenwege** als animierte Pfeile (z. B. Xerxes 480, Sizilische Expedition 415, Brasidas 424)
- **Herrscher und Anführer** zum gewählten Jahr: Großkönige und Satrapen Persiens, die zwei Könige Spartas, führende Politiker Athens, Könige Makedoniens, Tyrannen von Syrakus
- **Namen der Mächte und Völker** (Perserreich, Thraker, Skythen, Makedonien, Illyrer, Italiker …), Landschaften (Attika, Boiotien, Ionien …), Meere und rund 70 Städte
- **Geführte Tour** (▶): fährt die Ereignisse nacheinander ab, auf Wunsch mit Vorlesen
- **Überblick** (📖) zu jedem Konflikt: Ursachen, Verlauf, Folgen, Merksatz und Ereigniskette
- **Quiz** (❓) mit Auswahlfragen, Jahreszahl-Fragen und „Wo liegt …?“-Fragen, die auf der Karte beantwortet werden. Sterne pro Abschnitt
- **Fortschritt**: entdeckte Ereignisse und Quiz-Sterne werden im Browser gespeichert (localStorage)
- **Vorlesen** (🔊) jeder Ereigniskarte mit der deutschen Stimme des Geräts

Tastatur: ← → nächstes/voriges Ereignis, Umschalt + ← → ein Jahr, Leertaste Tour, + − Zoom.

Direktlinks für den Unterricht: `index.html#ereignis=salamis480` oder `index.html#jahr=431`. Die Ereignis-IDs stehen in `history.js`.

## Dateien

- `index.html`, `style.css`, `app.js`: die App
- `history.js`: alle Geschichtsdaten (Parteien, wem welche Region wann gehört, Ereignisse, Feldzüge, Herrscher, Überblick, Quiz). Neue Ereignisse hier im gleichen Format ergänzen
- `map-data.js`: Küsten und Flüsse (Natural Earth 1:10m, gemeinfrei), erzeugt mit `tools/build_map.py`
- `regions-data.js`: Landschaften als Flächen, erzeugt mit `tools/build_regions.py` aus den Saatpunkten in `tools/regions.py`

Karten neu erzeugen (nur nötig, wenn Regionen geändert werden):

```
python3 tools/build_map.py <ordner-mit-natural-earth-geojson> map-data.js
python3 tools/build_regions.py tools regions-data.js
```

## Hinweise zu den Daten

Grenzen sind vereinfacht. Viele Zahlen stammen aus antiken Quellen (vor allem Herodot und Thukydides) und sind teils stark übertrieben. Wo es sinnvoll ist, stehen heutige Schätzungen dabei. Umstrittene Punkte (z. B. der Kalliasfrieden) sind im Text als umstritten gekennzeichnet.

## Datenschutz

Keine Konten, kein Server, keine Werbung. Fortschritt bleibt lokal im Browser. Schriften werden von Google Fonts geladen.
