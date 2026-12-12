// Das Neue Testament auf der Karte (ca. 7 v. Chr. – 100 n. Chr.)
// Zeitachse: T(Jahr v. Chr., Monat), A(Jahr n. Chr., Monat). Viele Daten sind nur ungefähr bekannt.
(function () {
  const T = (y, m = 1) => -y + (m - 1) / 12;
  const A = (y, m = 1) => y - 1 + (m - 1) / 12;

  const FACTIONS = {
    R:  { color: '#b3261e', name: 'Römische Provinzen', short: 'Rom', bloc: 'rom' },
    HK: { color: '#e8a55a', name: 'Herodes und seine Nachfolger (von Rom abhängig)', short: 'Herodes-Familie', bloc: 'rom' },
    RV: { color: '#efa79c', name: 'Andere von Rom abhängige Königreiche', short: 'Abhängige Königreiche', bloc: 'rom' },
    NA: { color: '#a589c0', name: 'Nabatäer', short: 'Nabatäer' },
    PA: { color: '#33498c', name: 'Parther', short: 'Parther' },
    GE: { color: '#5c6f2b', name: 'Germanen', short: 'Germanen' },
    IN: { color: '#16a085', name: 'Jüdischer Aufstand gegen Rom', short: 'Aufstand', hatch: true },
    CH: { color: '#2a7f62', name: 'Christen', short: 'Christen' }
  };

  const PHASES = [
    { id: 'geburt', name: 'Geburt und Kindheit', short: 'Kindheit', from: T(7), to: A(27), color: '#c98a2b', view: [35.3, 31.9, 9],
      legend: { R: 'Römische Provinzen (ab 6 n. Chr. auch Judäa)', HK: 'Herodes der Große, ab 4 v. Chr. seine Söhne', RV: 'Andere abhängige Königreiche', NA: 'Nabatäer', PA: 'Parther', GE: 'Germanen' } },
    { id: 'wirken', name: 'Wirken Jesu', short: 'Wirken', from: A(27), to: A(30, 5.5), color: '#2a7f62', view: [35.4, 32.3, 13],
      legend: { R: 'Römische Provinz Judäa (Statthalter Pontius Pilatus) und Syrien', HK: 'Herodes Antipas (Galiläa, Peräa) und Philippus (Nordosten)', NA: 'Nabatäer', RV: 'Andere abhängige Königreiche', PA: 'Parther', GE: 'Germanen' } },
    { id: 'urgemeinde', name: 'Die ersten Christen', short: 'Urgemeinde', from: A(30, 5.5), to: A(46), color: '#3c8dbc', view: [35.8, 33.0, 5],
      legend: { R: 'Römische Provinzen', HK: 'Herodianische Fürsten (41–44 König Agrippa I.)', NA: 'Nabatäer', RV: 'Andere abhängige Königreiche', PA: 'Parther', GE: 'Germanen' } },
    { id: 'paulus', name: 'Reisen des Paulus', short: 'Paulus', from: A(46), to: A(62), color: '#6b3fa0', view: [26, 37.5, 1.5],
      legend: { R: 'Römische Provinzen', HK: 'Gebiete Agrippas II.', RV: 'Abhängige Königreiche', NA: 'Nabatäer', PA: 'Parther', GE: 'Germanen' } },
    { id: 'spaet', name: 'Rom und Ausblick', short: 'Ausblick', from: A(62), to: A(100, 13), color: '#8e1b1b', view: [25, 38, 1.2],
      legend: { R: 'Römisches Reich', IN: 'Jüdischer Aufstand (66–70, Masada bis 73/74)', HK: 'Gebiete Agrippas II.', RV: 'Abhängige Königreiche', NA: 'Nabatäer', PA: 'Parther', GE: 'Germanen' } }
  ];

  // ---------- Regionen ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  set('juda negev', [[T(7), 'HK'], [A(6), 'R'], [A(41), 'HK'], [A(44, 8), 'R'], [A(66, 6), 'IN'], [A(70, 9), 'R']]);
  set('samaria scharon', [[T(7), 'HK'], [A(6), 'R'], [A(41), 'HK'], [A(44, 8), 'R']]);
  set('galilaea', [[T(7), 'HK'], [A(44, 8), 'R'], [A(66, 6), 'IN'], [A(67, 10), 'R']]);
  set('peraea', [[T(7), 'HK'], [A(44, 8), 'R'], [A(66, 6), 'IN'], [A(68, 3), 'R']]);
  set('basan ituraea', [[T(7), 'HK'], [A(34), 'R'], [A(37), 'HK'], [A(44, 8), 'R'], [A(53), 'HK'], [A(93), 'R']]);
  set('moab edom sinai', [[T(7), 'NA']]);
  set('kommagene', [[T(7), 'RV'], [A(17), 'R'], [A(38), 'RV'], [A(72), 'R']]);
  set('kappadokien', [[T(7), 'RV'], [A(17), 'R']]);
  set('lykien', [[T(7), 'RV'], [A(43), 'R']]);
  set('pontus', [[T(7), 'RV'], [A(64), 'R']]);
  set('thrakien', [[T(7), 'RV'], [A(46), 'R']]);
  set('mauretanien', [[T(7), 'RV'], [A(40), 'R']]);
  set('obermesopotamien mittlerer_euphrat assyrien babylonien sumer medien elam atropatene', [[T(7), 'PA']]);
  set('germanien germanien_ost skandinavien', [[T(7), 'GE']]);
  set('armenien dakien jazygen skythen sarmaten kaukasien arabien sahara nubien ostwueste', [[T(7), '-']]);
  set('rom veji latium volsker aequer sabiner etrurien umbrien picenum samnium kampanien apulien lukanien bruttium grossgriechenland messapien ' +
      'gallia_cisalpina venetien ligurien sizilien_west sizilien_ost sardinien korsika africa numidien tripolitanien kyrenaika marmarica ' +
      'aegypten_unter aegypten_ober philistaea dekapolis ammon phoenikien damaskus hamath syrien_kueste nordsyrien syrische_wueste ' +
      'kilikien pamphylien pisidien lykaonien phrygien lydien troas karien bithynien paphlagonien galatien hatti zypern rhodos kreta ' +
      'makedonien thessalien epirus attika boiotien mittelgriechenland euboia peloponnes sparta kykladen nordaegaeis ostaegaeis ' +
      'moesien illyrien dalmatien pannonien noricum raetien helvetier narbonensis', [[T(7), 'R']]);

  const LABELS = [
    [35.38, 32.85, 'Galiläa', 'region', 7],
    [35.22, 32.22, 'Samaria', 'region', 8],
    [35.10, 31.62, 'Judäa', 'region', 7],
    [34.95, 31.25, 'Idumäa', 'region', 9],
    [35.66, 32.05, 'Peräa', 'region', 9],
    [35.95, 32.55, 'Dekapolis', 'region', 8],
    [36.25, 32.95, 'Trachonitis', 'region', 9],
    [35.62, 30.6, 'Nabatäer', 'region', 5],
    [35.9, 34.4, 'Syrien', 'region', 3],
    [31.0, 30.0, 'Ägypten', 'region', 1.5],
    [33.5, 39.0, 'Galatien', 'region', 2],
    [28.4, 38.6, 'Asia', 'region', 2],
    [22.2, 40.9, 'Makedonien', 'region', 2],
    [22.2, 37.75, 'Achaia', 'region', 2.4],
    [12.8, 42.6, 'Italien', 'region', 1.4],
    [43.5, 33.5, 'PARTHER', 'people', 0.8],
    [10.0, 52.0, 'GERMANEN', 'people', 0.8],
    [24.0, 42.6, 'Thrakien', 'region', 2],
    [35.3, 31.4, 'Totes Meer', 'sea', 10],
    [35.59, 32.82, 'See Gennesaret', 'sea', 14],
    [35.57, 32.35, 'Jordan', 'sea', 16],
    [24.0, 34.0, 'Mittelmeer', 'sea', 0],
    [34.0, 43.4, 'Schwarzes Meer', 'sea', 0],
    [25.0, 38.6, 'Ägäis', 'sea', 1.6]
  ];

  const PLACES = [
    ['nazareth', 35.30, 32.70, 'Nazareth', 1, 'Hier wuchs Jesus auf'],
    ['bethlehem', 35.20, 31.70, 'Betlehem', 1, 'Geburtsort Jesu nach Matthäus und Lukas'],
    ['jerusalem', 35.235, 31.778, 'Jerusalem', 1, 'Stadt des Tempels'],
    ['jericho', 35.44, 31.86, 'Jericho', 3, ''],
    ['betanien', 35.26, 31.77, 'Betanien', 3, 'Dorf von Maria, Marta und Lazarus'],
    ['taufstelle', 35.55, 31.84, 'Taufstelle am Jordan', 3, ''],
    ['kafarnaum', 35.575, 32.88, 'Kafarnaum', 2, 'Wohnort Jesu am See'],
    ['kana', 35.34, 32.75, 'Kana', 3, ''],
    ['magdala', 35.52, 32.825, 'Magdala', 3, 'Heimat der Maria Magdalena'],
    ['tiberias', 35.53, 32.79, 'Tiberias', 3, ''],
    ['betsaida', 35.63, 32.91, 'Betsaida', 3, ''],
    ['caesareaphilippi', 35.69, 33.25, 'Caesarea Philippi', 3, ''],
    ['caesarea', 34.89, 32.50, 'Caesarea am Meer', 2, 'Sitz des römischen Statthalters'],
    ['sychar', 35.28, 32.21, 'Sychar', 3, 'Jakobsbrunnen'],
    ['emmaus', 34.99, 31.84, 'Emmaus', 3, ''],
    ['joppe', 34.75, 32.05, 'Joppe', 3, 'Hafenstadt, heute Jaffa'],
    ['qumran', 35.46, 31.74, 'Qumran', 3, 'Fundort der Schriftrollen vom Toten Meer'],
    ['masada', 35.35, 31.31, 'Masada', 3, ''],
    ['pella', 35.62, 32.45, 'Pella', 3, ''],
    ['gaza', 34.45, 31.50, 'Gaza', 3, ''],
    ['damaskus', 36.30, 33.51, 'Damaskus', 2, ''],
    ['antiochia', 36.16, 36.20, 'Antiochia', 1, 'Hier hießen die Jünger zuerst „Christen“'],
    ['tarsus', 34.90, 36.92, 'Tarsus', 2, 'Heimatstadt des Paulus'],
    ['salamis', 33.90, 35.18, 'Salamis', 3, ''],
    ['paphos', 32.41, 34.76, 'Paphos', 3, ''],
    ['perge', 30.85, 36.96, 'Perge', 3, ''],
    ['antiochiap', 31.19, 38.30, 'Antiochia in Pisidien', 3, ''],
    ['ikonion', 32.49, 37.87, 'Ikonion', 3, ''],
    ['lystra', 32.33, 37.58, 'Lystra', 3, ''],
    ['derbe', 33.36, 37.35, 'Derbe', 3, ''],
    ['troas', 26.16, 39.75, 'Troas', 3, ''],
    ['philippi', 24.29, 41.01, 'Philippi', 2, 'Erste christliche Gemeinde in Europa'],
    ['thessaloniki', 22.94, 40.64, 'Thessalonich', 2, ''],
    ['beroia', 22.20, 40.52, 'Beröa', 3, ''],
    ['athen', 23.73, 37.98, 'Athen', 2, ''],
    ['korinth', 22.88, 37.91, 'Korinth', 2, ''],
    ['ephesos', 27.34, 37.94, 'Ephesus', 1, ''],
    ['milet', 27.28, 37.53, 'Milet', 3, ''],
    ['patmos', 26.55, 37.32, 'Patmos', 2, 'Insel der Offenbarung des Johannes'],
    ['smyrna', 27.14, 38.42, 'Smyrna', 3, ''],
    ['pergamon', 27.18, 39.12, 'Pergamon', 3, ''],
    ['kreta', 24.80, 34.94, 'Kaloi Limenes (Kreta)', 3, ''],
    ['malta', 14.40, 35.90, 'Malta', 2, 'Hier strandete Paulus'],
    ['syrakus', 15.29, 37.07, 'Syrakus', 3, ''],
    ['puteoli', 14.12, 40.82, 'Puteoli', 3, ''],
    ['rom', 12.48, 41.89, 'Rom', 1, 'Hauptstadt des Reiches'],
    ['alexandria', 29.92, 31.20, 'Alexandria', 2, ''],
    ['memphis', 31.25, 29.85, 'Memphis', 3, '']
  ];

  const ROUTES = {
    bethlehem: { f: 'CH', pts: [[35.30, 32.70], [35.30, 32.45], [35.55, 32.2], [35.5, 31.9], [35.30, 31.80], [35.20, 31.70]] },
    flucht: { f: 'CH', pts: [[35.20, 31.70], [35.0, 31.5], [34.45, 31.50], [33.6, 31.15], [32.55, 31.04], [31.6, 30.4], [31.25, 29.95]] },
    rueckkehr: { f: 'CH', pts: [[31.25, 29.95], [32.55, 31.04], [34.45, 31.50], [34.75, 32.05], [35.0, 32.45], [35.30, 32.70]] },
    nachjerusalem: { f: 'CH', pts: [[35.575, 32.88], [35.55, 32.6], [35.6, 32.25], [35.55, 31.95], [35.44, 31.86], [35.26, 31.77], [35.235, 31.778]] },
    damaskusweg: { f: 'CH', pts: [[35.235, 31.778], [35.3, 32.2], [35.45, 32.7], [35.65, 33.0], [36.0, 33.3], [36.30, 33.51]] },
    paulus1: { f: 'CH', pts: [[36.16, 36.2], [35.95, 36.12], [34.5, 35.6], [33.90, 35.18], [32.41, 34.76], [31.5, 35.8], [30.85, 36.96], [31.19, 38.30], [32.49, 37.87], [32.33, 37.58], [33.36, 37.35], [32.33, 37.58], [32.49, 37.87], [31.19, 38.30], [30.85, 36.96], [30.7, 36.88], [33.0, 36.3], [35.95, 36.12], [36.16, 36.2]] },
    paulus2: { f: 'CH', pts: [[36.16, 36.2], [34.90, 36.92], [33.36, 37.35], [32.33, 37.58], [32.49, 37.87], [31.19, 38.3], [29.5, 39.3], [26.16, 39.75], [25.5, 40.4], [24.4, 40.85], [24.29, 41.01], [22.94, 40.64], [22.20, 40.52], [23.0, 39.5], [23.73, 37.98], [22.88, 37.91], [24.5, 37.5], [27.34, 37.94], [30.0, 35.5], [33.5, 33.2], [34.89, 32.50], [35.235, 31.778], [36.0, 33.5], [36.16, 36.2]] },
    paulus3: { f: 'CH', pts: [[36.16, 36.2], [34.90, 36.92], [33.36, 37.35], [32.49, 37.87], [31.19, 38.3], [29.0, 38.3], [27.34, 37.94], [26.16, 39.75], [24.29, 41.01], [22.94, 40.64], [22.88, 37.91], [22.94, 40.64], [24.29, 41.01], [26.16, 39.75], [27.28, 37.53], [28.2, 36.4], [30.5, 35.0], [33.5, 34.0], [35.2, 33.27], [34.89, 32.50], [35.235, 31.778]] },
    romreise: { f: 'R', sea: true, pts: [[34.89, 32.50], [35.37, 33.56], [34.2, 35.3], [32.5, 35.9], [30.0, 36.1], [28.2, 36.2], [26.4, 35.5], [24.80, 34.94], [21.0, 35.2], [17.0, 35.6], [14.40, 35.90], [15.29, 37.07], [15.65, 38.11], [14.12, 40.82], [12.8, 41.5], [12.48, 41.89]] },
    titus70: { f: 'R', pts: [[34.89, 32.50], [35.0, 32.2], [35.15, 31.95], [35.235, 31.778]] }
  };

  const EVENTS = [
    // ===== Geburt und Kindheit =====
    { id: 'verkuendigung', t: T(7, 3), c: 'geburt', k: 'religion', title: 'Der Engel bei Maria', date: 'ca. 7/6 v. Chr.',
      at: [35.30, 32.70], z: 14,
      text: 'Das Lukasevangelium erzählt: Der Engel Gabriel kommt zu Maria, einer jungen Frau in Nazareth, die mit dem Zimmermann Josef verlobt ist. Er kündigt ihr an, dass sie einen Sohn bekommen wird, den sie Jesus nennen soll. Nazareth ist damals ein kleines Dorf in Galiläa.',
      result: 'Maria sagt Ja zu Gottes Plan.' },
    { id: 'geburt', t: T(6, 12), c: 'geburt', k: 'gruendung', key: true, title: 'Die Geburt Jesu in Betlehem', date: 'ca. 7–4 v. Chr.',
      at: [35.20, 31.70], z: 12, route: 'bethlehem',
      text: 'Nach Lukas müssen Maria und Josef wegen einer Volkszählung nach Betlehem, der Stadt Davids. Weil in der Herberge kein Platz ist, wird Jesus in einem Stall geboren und in eine Futterkrippe gelegt. Engel verkünden Hirten auf dem Feld die Geburt des Retters.',
      result: 'Christen feiern die Geburt Jesu an Weihnachten.', folge: 'Unsere Zeitrechnung zählt die Jahre „nach Christi Geburt“. Ein Mönch hat sie im 6. Jahrhundert berechnet und sich dabei um einige Jahre verrechnet.' },
    { id: 'weise', t: T(5, 3), c: 'geburt', k: 'reise', key: true, title: 'Die Sterndeuter und die Flucht nach Ägypten', date: 'ca. 6–4 v. Chr.',
      at: [35.20, 31.70], z: 3, route: 'flucht',
      text: 'Nach Matthäus folgen Sterndeuter aus dem Osten einem Stern und bringen Gold, Weihrauch und Myrrhe. König Herodes fürchtet einen Rivalen und lässt nach der Erzählung alle kleinen Jungen in Betlehem töten. Josef flieht mit Maria und dem Kind nach Ägypten.',
      result: 'Die Familie lebt eine Zeit lang in Ägypten.' },
    { id: 'herodes4', t: T(4, 3.5), c: 'geburt', k: 'politik', key: true, title: 'Herodes der Große stirbt', date: 'Frühjahr 4 v. Chr.',
      at: [35.44, 31.86], z: 8, route: 'rueckkehr',
      text: 'Herodes stirbt in Jericho. Er war ein grausamer, aber sehr erfolgreicher König unter Roms Schutz und hatte den Tempel in Jerusalem prächtig ausbauen lassen. Sein Reich wird unter drei Söhnen aufgeteilt: Archelaos erhält Judäa und Samaria, Herodes Antipas Galiläa und Peräa, Philippus den Nordosten. Die Familie Jesu kehrt nach Nazareth zurück.',
      result: 'Da Herodes 4 v. Chr. starb, muss Jesus einige Jahre „vor Christus“ geboren sein.' },
    { id: 'judaea6', t: A(6), c: 'geburt', k: 'politik', title: 'Judäa wird römische Provinz', date: '6 n. Chr.',
      at: [35.1, 31.8], z: 9,
      text: 'Kaiser Augustus setzt den unbeliebten Archelaos ab. Judäa, Samaria und Idumäa werden von einem römischen Statthalter regiert, der in Caesarea am Meer wohnt. Der Statthalter von Syrien, Quirinius, lässt das Land schätzen, um Steuern einzutreiben. Judas aus Galiläa ruft zum Widerstand auf: Nur Gott sei der Herr.',
      result: 'Die Römer regieren Judäa direkt.' },
    { id: 'tempel12', t: A(7, 4), c: 'geburt', k: 'religion', title: 'Der zwölfjährige Jesus im Tempel', date: 'ca. 6–8 n. Chr.',
      at: [35.235, 31.778], z: 14,
      text: 'Zum Pessachfest pilgert die Familie nach Jerusalem. Auf dem Heimweg merken Maria und Josef, dass Jesus fehlt. Nach drei Tagen finden sie ihn im Tempel, wo er mit den Gelehrten diskutiert. Danach lebt Jesus bis etwa zu seinem 30. Lebensjahr in Nazareth.',
      result: 'Über die Jugend Jesu erzählen die Evangelien sonst fast nichts.' },
    { id: 'pilatus26', t: A(26), c: 'geburt', k: 'politik', title: 'Pontius Pilatus wird Statthalter', date: '26 n. Chr.',
      at: [34.89, 32.50], z: 10,
      text: 'Kaiser Tiberius schickt Pontius Pilatus als Statthalter (Präfekt) nach Judäa. Er provoziert die Juden mehrmals, zum Beispiel mit Feldzeichen mit dem Kaiserbild in Jerusalem. In Caesarea fand man 1961 einen Stein mit seinem Namen.',
      result: 'Pilatus regiert Judäa bis 36 n. Chr.' },
    // ===== Wirken Jesu =====
    { id: 'taufe28', t: A(28, 6), c: 'wirken', k: 'religion', key: true, title: 'Johannes tauft Jesus im Jordan', date: 'ca. 28 n. Chr.',
      at: [35.55, 31.84], z: 14,
      text: 'Im 15. Regierungsjahr des Kaisers Tiberius predigt Johannes der Täufer am Jordan und ruft zur Umkehr auf. Auch Jesus lässt sich von ihm taufen. Danach geht Jesus 40 Tage in die Wüste und wird vom Teufel versucht. Johannes wird später von Herodes Antipas verhaftet und hingerichtet.',
      result: 'Jesus beginnt sein öffentliches Wirken, etwa 30 Jahre alt.' },
    { id: 'juenger28', t: A(28, 8), c: 'wirken', k: 'religion', key: true, title: 'Die ersten Jünger am See Gennesaret', date: 'ca. 28 n. Chr.',
      at: [35.575, 32.88], z: 18,
      text: 'Am See Gennesaret ruft Jesus die Fischer Simon Petrus und seinen Bruder Andreas, dann Jakobus und Johannes: „Folgt mir nach!“ Insgesamt wählt er zwölf Apostel aus. Kafarnaum wird sein Wohnort. Von hier zieht er durch die Dörfer Galiläas.',
      result: 'Jesus sammelt einen Kreis von Jüngerinnen und Jüngern um sich.' },
    { id: 'kana28', t: A(28, 10), c: 'wirken', k: 'wunder', title: 'Die Hochzeit zu Kana', date: 'ca. 28 n. Chr.',
      at: [35.34, 32.75], z: 18,
      text: 'Das Johannesevangelium erzählt: Bei einer Hochzeit in Kana geht der Wein aus. Jesus lässt sechs große Krüge mit Wasser füllen, und daraus wird Wein. Es ist nach Johannes das erste Zeichen, das Jesus tut.',
      result: 'Seine Jünger beginnen an ihn zu glauben.' },
    { id: 'bergpredigt', t: A(29, 3), c: 'wirken', k: 'religion', key: true, title: 'Die Bergpredigt', date: 'ca. 29 n. Chr.',
      at: [35.555, 32.88], z: 18,
      text: 'Auf einem Berg am See Gennesaret lehrt Jesus nach Matthäus die große Menge. Er preist die Armen, Trauernden und Friedfertigen selig, lehrt das Vaterunser und fordert sogar Feindesliebe. Er erzählt Gleichnisse vom Reich Gottes, zum Beispiel vom barmherzigen Samariter oder vom verlorenen Sohn.',
      result: 'Die Bergpredigt gilt als Kern der Lehre Jesu.' },
    { id: 'speisung', t: A(29, 4), c: 'wirken', k: 'wunder', title: 'Die Speisung der Fünftausend', date: 'ca. 29 n. Chr.',
      at: [35.55, 32.875], z: 18,
      text: 'Tausende Menschen sind Jesus in eine einsame Gegend gefolgt und haben Hunger. Die Jünger haben nur fünf Brote und zwei Fische. Jesus segnet sie, und nach der Erzählung werden alle satt; es bleiben sogar zwölf Körbe übrig. In der Nacht danach geht Jesus über das Wasser des Sees zu seinen Jüngern im Boot.',
      result: 'Die Menge will Jesus zum König machen; er zieht sich zurück.' },
    { id: 'philippi29', t: A(29, 8), c: 'wirken', k: 'religion', title: 'Petrus: „Du bist der Christus“', date: 'ca. 29 n. Chr.',
      at: [35.69, 33.25], z: 13,
      text: 'In der Gegend von Caesarea Philippi fragt Jesus seine Jünger: „Für wen haltet ihr mich?“ Petrus antwortet, er sei der Christus, der Messias, der von Gott gesandte Retter. „Christus“ ist Griechisch und heißt „der Gesalbte“. Jesus kündigt an, dass er in Jerusalem leiden und sterben werde.',
      result: 'Jesus macht sich auf den Weg nach Jerusalem.' },
    { id: 'einzug30', t: A(30, 4), c: 'wirken', k: 'reise', key: true, title: 'Einzug in Jerusalem', date: 'Frühjahr 30 n. Chr. (oder 33)',
      at: [35.235, 31.778], z: 10, route: 'nachjerusalem',
      text: 'Zum Pessachfest zieht Jesus über Jericho nach Jerusalem. Er reitet auf einem Esel in die Stadt, die Menschen jubeln und legen Palmzweige auf den Weg (Palmsonntag). Im Tempel stößt er die Tische der Geldwechsler und Händler um. Die Tempelführung beschließt, ihn zu beseitigen.',
      result: 'Es kommt zur Konfrontation mit den Mächtigen.' },
    { id: 'abendmahl30', t: A(30, 4.15), c: 'wirken', k: 'religion', key: true, title: 'Abendmahl und Verhaftung', date: 'Gründonnerstag, ca. 30 n. Chr.',
      at: [35.23, 31.772], z: 22,
      text: 'Jesus feiert mit den Zwölf ein letztes Mahl. Er bricht das Brot und reicht den Wein: „Das ist mein Leib … das ist mein Blut.“ Christen feiern daran erinnernd das Abendmahl oder die Eucharistie. In der Nacht betet Jesus im Garten Getsemani. Judas verrät ihn, die Tempelwache nimmt ihn fest. Petrus verleugnet ihn dreimal.',
      result: 'Jesus wird vor den Hohepriester Kajaphas gebracht.' },
    { id: 'kreuzigung30', t: A(30, 4.2), c: 'wirken', k: 'religion', key: true, title: 'Die Kreuzigung', date: 'Karfreitag, ca. 7. April 30 n. Chr.',
      at: [35.2297, 31.7784], z: 22,
      text: 'Der Hohe Rat übergibt Jesus dem römischen Statthalter Pontius Pilatus. Pilatus verurteilt ihn zum Tod am Kreuz, einer römischen Strafe für Aufrührer und Sklaven. Über dem Kreuz steht der Grund: „König der Juden“. Auf dem Hügel Golgota vor der Stadt stirbt Jesus und wird in ein Felsengrab gelegt.',
      result: 'Für die Jünger scheint alles zu Ende.', folge: 'Dass Jesus unter Pontius Pilatus hingerichtet wurde, berichten auch die römischen und jüdischen Schriftsteller Tacitus und Josephus.' },
    { id: 'ostern30', t: A(30, 4.3), c: 'wirken', k: 'religion', key: true, title: 'Ostern: Das leere Grab', date: 'Ostersonntag, ca. 30 n. Chr.',
      at: [35.2297, 31.7784], z: 18,
      text: 'Am dritten Tag finden Frauen, darunter Maria Magdalena, das Grab leer. Nach den Evangelien erscheint ihnen und den Jüngern der auferstandene Jesus, etwa zwei Jüngern auf dem Weg nach Emmaus. Nach 40 Tagen wird er am Ölberg in den Himmel aufgenommen (Christi Himmelfahrt).',
      result: 'Die Jünger glauben: Jesus lebt. Ostern ist das wichtigste Fest der Christen.' },
    // ===== Die ersten Christen =====
    { id: 'pfingsten30', t: A(30, 5.7), c: 'urgemeinde', k: 'religion', key: true, title: 'Pfingsten: Die Kirche entsteht', date: 'ca. 30 n. Chr.',
      at: [35.235, 31.778], z: 12,
      text: 'Am jüdischen Wochenfest, 50 Tage nach Ostern, sind die Jünger in Jerusalem versammelt. Nach der Apostelgeschichte kommt der Heilige Geist wie Feuerzungen über sie, und sie predigen in vielen Sprachen. Petrus spricht zur Menge, etwa 3000 lassen sich taufen. Die erste Gemeinde teilt ihren Besitz und betet gemeinsam.',
      result: 'Pfingsten gilt als Geburtstag der Kirche.' },
    { id: 'stephanus', t: A(33), c: 'urgemeinde', k: 'brand', title: 'Stephanus wird gesteinigt', date: 'ca. 32–34 n. Chr.',
      at: [35.24, 31.785], z: 14,
      text: 'Stephanus, einer der Diakone, die sich um die Armen kümmern, wird wegen seiner Predigt vor die Stadt geschleppt und gesteinigt. Er ist der erste Märtyrer. Ein junger Mann namens Saulus passt dabei auf die Mäntel auf. Viele Christen fliehen aus Jerusalem und erzählen nun überall von Jesus, etwa Philippus in Samaria.',
      result: 'Die Botschaft verbreitet sich außerhalb Jerusalems.' },
    { id: 'damaskus', t: A(34), c: 'urgemeinde', k: 'reise', key: true, title: 'Saulus wird zu Paulus', date: 'ca. 33–35 n. Chr.',
      at: [36.30, 33.51], z: 6, route: 'damaskusweg',
      text: 'Saulus, ein gelehrter Jude aus Tarsus mit römischem Bürgerrecht, verfolgt die Christen. Auf dem Weg nach Damaskus umstrahlt ihn ein helles Licht und er hört die Stimme Jesu. Drei Tage ist er blind, dann wird er getauft. Aus dem Verfolger wird der eifrigste Verkünder. Später muss er aus Damaskus fliehen; Freunde lassen ihn in einem Korb über die Stadtmauer hinab.',
      result: 'Paulus wird zum „Apostel der Völker“.', folge: 'Von seiner „Damaskus-Erfahrung“ spricht man bis heute, wenn jemand seine Meinung völlig ändert.' },
    { id: 'kornelius', t: A(39), c: 'urgemeinde', k: 'religion', title: 'Petrus tauft den Römer Kornelius', date: 'ca. 37–40 n. Chr.',
      at: [34.89, 32.50], z: 10,
      text: 'In Joppe sieht Petrus in einer Vision reine und unreine Tiere und hört: „Was Gott für rein erklärt, nenne du nicht unrein!“ Danach besucht er in Caesarea den römischen Hauptmann Kornelius und tauft ihn und seine Familie. Zum ersten Mal werden Menschen, die keine Juden sind, in die Gemeinde aufgenommen.',
      result: 'Die Botschaft gilt allen Völkern.' },
    { id: 'antiochia40', t: A(41), c: 'urgemeinde', k: 'gruendung', key: true, title: 'In Antiochia heißen sie „Christen“', date: 'ca. 40–44 n. Chr.',
      at: [36.16, 36.20], z: 7,
      text: 'In Antiochia, der drittgrößten Stadt des Römischen Reiches, entsteht eine große Gemeinde aus Juden und Nichtjuden. Barnabas holt Paulus dorthin. Hier werden die Anhänger Jesu zum ersten Mal „Christen“ genannt. Antiochia wird der Ausgangspunkt für die Reisen des Paulus.',
      result: 'Das Christentum wird zu einer eigenen Bewegung.' },
    { id: 'agrippa44', t: A(44, 4), c: 'urgemeinde', k: 'politik', title: 'König Agrippa verfolgt die Apostel', date: '44 n. Chr.',
      at: [35.235, 31.778], z: 9,
      text: 'Kaiser Claudius hat Herodes Agrippa I., einem Enkel Herodes des Großen, fast das ganze Reich seines Großvaters gegeben. Agrippa lässt den Apostel Jakobus, den Bruder des Johannes, hinrichten und Petrus einsperren. Nach der Apostelgeschichte befreit ein Engel Petrus aus dem Gefängnis. Wenig später stirbt Agrippa plötzlich in Caesarea.',
      result: 'Das Land wird wieder von römischen Statthaltern regiert.' },
    // ===== Reisen des Paulus =====
    { id: 'reise1', t: A(46, 4), c: 'paulus', k: 'reise', key: true, title: 'Erste Missionsreise', date: 'ca. 46–48 n. Chr.',
      at: [33.90, 35.18], z: 3.2, route: 'paulus1',
      text: 'Paulus und Barnabas segeln nach Zypern, der Heimat des Barnabas. In Paphos glaubt sogar der römische Statthalter Sergius Paulus. Dann ziehen sie ins Innere Kleinasiens: nach Antiochia in Pisidien, Ikonion, Lystra und Derbe. In Lystra werden sie erst für Götter gehalten, dann wird Paulus gesteinigt und für tot liegen gelassen. Überall entstehen kleine Gemeinden.',
      result: 'Erste Gemeinden aus Nichtjuden in Kleinasien.' },
    { id: 'konzil48', t: A(48, 9), c: 'paulus', k: 'vertrag', key: true, title: 'Das Apostelkonzil in Jerusalem', date: 'ca. 48/49 n. Chr.',
      at: [35.235, 31.778], z: 9,
      text: 'Müssen Nichtjuden, die Christen werden, zuerst die jüdischen Gesetze halten und sich beschneiden lassen? Darüber streiten Paulus und Barnabas mit anderen. In Jerusalem beraten die Apostel mit Petrus und Jakobus, dem Bruder Jesu. Ergebnis: Nichtjuden müssen nicht erst Juden werden.',
      result: 'Der Weg für eine weltweite Kirche ist frei.' },
    { id: 'reise2', t: A(49, 6), c: 'paulus', k: 'reise', key: true, title: 'Zweite Missionsreise: nach Europa', date: 'ca. 49–52 n. Chr.',
      at: [24.29, 41.01], z: 2.6, route: 'paulus2',
      text: 'Mit Silas und dem jungen Timotheus reist Paulus durch Kleinasien bis Troas. Im Traum sieht er einen Makedonier, der ruft: „Komm herüber und hilf uns!“ In Philippi lässt sich die Purpurhändlerin Lydia taufen, die erste Christin Europas. Paulus und Silas werden geschlagen und eingesperrt, bis ein Erdbeben die Türen öffnet. Weiter geht es nach Thessalonich und Beröa.',
      result: 'Das Christentum kommt nach Europa.' },
    { id: 'athen50', t: A(50, 6), c: 'paulus', k: 'religion', title: 'Paulus auf dem Areopag in Athen', date: 'ca. 50 n. Chr.',
      at: [23.73, 37.98], z: 9,
      text: 'In Athen, der Stadt der Philosophen, sieht Paulus einen Altar mit der Aufschrift „Dem unbekannten Gott“. Auf dem Areopag-Hügel predigt er: Diesen Gott, den sie unwissend verehren, verkünde er ihnen. Als er von der Auferstehung spricht, lachen manche ihn aus, nur wenige glauben.',
      result: 'Eine kleine Gemeinde entsteht.' },
    { id: 'korinth51', t: A(51, 3), c: 'paulus', k: 'religion', key: true, title: 'Anderthalb Jahre in Korinth', date: 'ca. 50–52 n. Chr.',
      at: [22.88, 37.91], z: 9,
      text: 'In der reichen Hafenstadt Korinth arbeitet Paulus als Zeltmacher bei dem Ehepaar Aquila und Priszilla. Er bleibt 18 Monate. Juden verklagen ihn beim Statthalter Gallio, der die Sache abweist. Eine Inschrift in Delphi nennt Gallio als Statthalter um 51/52 n. Chr. Dadurch können wir die Reisen des Paulus gut datieren. Von hier schreibt er den ersten Brief an die Thessalonicher, das älteste Buch des Neuen Testaments.',
      result: 'Korinth wird eine große, lebendige Gemeinde.' },
    { id: 'ephesus54', t: A(54), c: 'paulus', k: 'reise', key: true, title: 'Dritte Reise: Aufruhr in Ephesus', date: 'ca. 53–57 n. Chr.',
      at: [27.34, 37.94], z: 6, route: 'paulus3',
      text: 'Paulus lebt fast drei Jahre in Ephesus, einer Großstadt mit dem berühmten Tempel der Artemis. Weil viele Menschen Christen werden, verkaufen die Silberschmiede weniger kleine Artemis-Tempel. Sie zetteln einen Aufruhr an; die Menge schreit zwei Stunden lang im Theater: „Groß ist die Artemis der Epheser!“ Paulus schreibt Briefe an die Korinther, Galater und Römer.',
      result: 'Die Briefe des Paulus sind bis heute Teil der Bibel.' },
    { id: 'festnahme57', t: A(57, 6), c: 'paulus', k: 'politik', title: 'Paulus wird verhaftet', date: '57–59 n. Chr.',
      at: [34.89, 32.50], z: 8,
      text: 'In Jerusalem kommt es im Tempel zu einem Tumult gegen Paulus. Römische Soldaten nehmen ihn fest. Weil eine Verschwörung droht, bringen sie ihn nach Caesarea. Dort bleibt er zwei Jahre in Haft, unter den Statthaltern Felix und Festus. Als römischer Bürger beruft er sich auf den Kaiser: Er will in Rom verhört werden.',
      result: 'Paulus wird als Gefangener nach Rom geschickt.' },
    { id: 'romreise59', t: A(59, 10), c: 'paulus', k: 'see', key: true, title: 'Schiffbruch vor Malta', date: 'ca. 59/60 n. Chr.',
      at: [14.40, 35.90], z: 2.2, route: 'romreise',
      text: 'Im Herbst segelt Paulus mit 275 anderen Menschen Richtung Italien. Vor Kreta gerät das Schiff in einen gewaltigen Sturm und treibt 14 Tage über das Meer. Vor Malta läuft es auf Grund und zerbricht, doch alle retten sich an Land. Im Frühjahr geht die Reise weiter über Syrakus und Puteoli nach Rom.',
      result: 'Paulus erreicht Rom.' },
    { id: 'rom60', t: A(60, 4), c: 'paulus', k: 'religion', title: 'Paulus in Rom', date: 'ca. 60–62 n. Chr.',
      at: [12.48, 41.89], z: 6,
      text: 'In Rom gibt es bereits eine christliche Gemeinde. Paulus lebt zwei Jahre unter Bewachung in einer Mietwohnung, empfängt Besucher und predigt ungehindert. Hier endet die Apostelgeschichte des Lukas.',
      result: 'Die Botschaft ist im Zentrum des Weltreichs angekommen.' },
    // ===== Rom und Ausblick =====
    { id: 'jakobus62', t: A(62), c: 'spaet', k: 'brand', title: 'Der Tod des Jakobus', date: '62 n. Chr.',
      at: [35.235, 31.778], z: 9,
      text: 'Jakobus, der Bruder Jesu, leitet die Gemeinde in Jerusalem. In einer Zeit ohne römischen Statthalter lässt ihn der Hohepriester steinigen. Das berichtet der jüdische Geschichtsschreiber Josephus.',
      result: 'Die Jerusalemer Gemeinde verliert ihren Leiter.' },
    { id: 'nero64', t: A(64, 7), c: 'spaet', k: 'brand', key: true, title: 'Neros Christenverfolgung', date: 'ab 64 n. Chr.',
      at: [12.48, 41.89], z: 6,
      text: 'Nach dem großen Brand Roms beschuldigt Kaiser Nero die Christen. Viele werden grausam getötet. Nach der Überlieferung sterben in dieser Zeit auch Petrus, der kopfüber gekreuzigt worden sein soll, und Paulus, der als römischer Bürger enthauptet wird. Über dem Grab des Petrus steht heute der Petersdom.',
      result: 'Die Christen werden verfolgt, doch ihre Zahl wächst weiter.' },
    { id: 'tempel70', t: A(70, 8), c: 'spaet', k: 'brand', key: true, title: 'Die Zerstörung des Tempels', date: '70 n. Chr.',
      at: [35.235, 31.778], z: 8, route: 'titus70',
      text: 'Im Jahr 66 erheben sich die Juden gegen Rom. Vespasian erobert Galiläa, sein Sohn Titus belagert Jerusalem. Im August 70 brennt der Tempel nieder. Jesus hatte nach den Evangelien angekündigt, dass kein Stein auf dem anderen bleiben werde. Die Christen Jerusalems sollen vorher nach Pella geflohen sein. 73 oder 74 fällt die letzte Festung Masada.',
      result: 'Ohne Tempel gehen Judentum und Christentum nun getrennte Wege.' },
    { id: 'evangelien', t: A(80), c: 'spaet', k: 'kultur', key: true, title: 'Die Evangelien werden aufgeschrieben', date: 'ca. 70–100 n. Chr.',
      at: [27.34, 37.94], z: 2.2,
      text: 'Die Augenzeugen sterben. Deshalb werden die Erzählungen über Jesus aufgeschrieben: zuerst das Markusevangelium um 70 (nach der Überlieferung in Rom), dann Matthäus und Lukas um 80 bis 90, zuletzt Johannes um 90 bis 100 (nach der Überlieferung in Ephesus). Lukas schreibt auch die Apostelgeschichte. Alle Bücher des Neuen Testaments sind auf Griechisch verfasst.',
      result: 'Das Neue Testament entsteht.' },
    { id: 'patmos95', t: A(95), c: 'spaet', k: 'religion', key: true, title: 'Johannes auf Patmos', date: 'ca. 95 n. Chr.',
      at: [26.55, 37.32], z: 6,
      text: 'Unter Kaiser Domitian werden Christen in Kleinasien bedrängt. Ein Mann namens Johannes ist auf die Insel Patmos verbannt. Dort schreibt er die Offenbarung, das letzte Buch der Bibel, mit Briefen an sieben Gemeinden wie Ephesus, Smyrna und Pergamon. In Bildern vom Kampf zwischen Gut und Böse macht er den Verfolgten Mut: Am Ende siegt Gott.',
      result: 'Das letzte Buch der Bibel.', folge: 'Um 100 n. Chr. gibt es Christen in vielen Städten von Syrien bis Rom.' }
  ];

  const RULERS = [
    ['Römische Kaiser', 'Augustus', -27, 14, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Tiberius', 14, 37, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Caligula', 37, 41, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Claudius', 41, 54, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Nero', 54, 68, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Vespasian', 69, 79, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Titus', 79, 81, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Domitian', 81, 96, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Nerva', 96, 98, 'R', 'Kaiser'],
    ['Römische Kaiser', 'Trajan', 98, 117, 'R', 'Kaiser'],
    ['Herrscher im Land', 'Herodes der Große', -37, -4, 'HK', 'König von Judäa'],
    ['Herrscher im Land', 'Archelaos', -4, 6, 'HK', 'Fürst von Judäa und Samaria'],
    ['Herrscher im Land', 'Herodes Antipas', -4, 39, 'HK', 'Fürst von Galiläa und Peräa'],
    ['Herrscher im Land', 'Philippus', -4, 34, 'HK', 'Fürst im Nordosten'],
    ['Herrscher im Land', 'Hannas', 6, 15, '-', 'Hohepriester'],
    ['Herrscher im Land', 'Kajaphas', 18, 36, '-', 'Hohepriester'],
    ['Herrscher im Land', 'Pontius Pilatus', 26, 36, 'R', 'römischer Statthalter'],
    ['Herrscher im Land', 'Herodes Agrippa I.', 37, 44, 'HK', 'König'],
    ['Herrscher im Land', 'Felix', 52, 60, 'R', 'römischer Statthalter'],
    ['Herrscher im Land', 'Festus', 60, 62, 'R', 'römischer Statthalter'],
    ['Herrscher im Land', 'Herodes Agrippa II.', 50, 92, 'HK', 'König im Norden'],
    ['Jesus und die Apostel', 'Maria und Josef', -7, 8, 'CH', 'Eltern Jesu'],
    ['Jesus und die Apostel', 'Johannes der Täufer', 28, 29, 'CH', 'Prophet am Jordan'],
    ['Jesus und die Apostel', 'Jesus von Nazareth', 28, 30, 'CH', 'Wanderprediger in Galiläa und Judäa'],
    ['Jesus und die Apostel', 'Maria Magdalena', 28, 30, 'CH', 'Jüngerin, erste Zeugin der Auferstehung'],
    ['Jesus und die Apostel', 'Petrus', 28, 64, 'CH', 'Apostel'],
    ['Jesus und die Apostel', 'Johannes', 28, 100, 'CH', 'Apostel'],
    ['Jesus und die Apostel', 'Jakobus, Bruder Jesu', 30, 62, 'CH', 'Leiter der Gemeinde in Jerusalem'],
    ['Jesus und die Apostel', 'Paulus', 34, 64, 'CH', 'Apostel der Völker'],
    ['Jesus und die Apostel', 'Barnabas', 40, 50, 'CH', 'Begleiter des Paulus'],
    ['Jesus und die Apostel', 'Lukas', 49, 90, 'CH', 'Arzt, Verfasser von Evangelium und Apostelgeschichte (Überlieferung)']
  ];
  const RULER_GROUPS = [['Römische Kaiser', 'R'], ['Herrscher im Land', 'HK'], ['Jesus und die Apostel', 'CH']];
  const RULER_NOTES = { 'Jesus und die Apostel': 'Viele Lebensdaten sind nur ungefähr bekannt.' };

  const OVERVIEW = {
    geburt: {
      title: 'Geburt und Kindheit (ca. 7 v. Chr.–26 n. Chr.)',
      ursachen: ['Das Land Israel steht unter der Herrschaft Roms und seines Königs Herodes.', 'Viele Juden warten auf den Messias, einen Retter, den Gott schicken soll.'],
      verlauf: ['Ca. 7–4 v. Chr.: Geburt Jesu in Betlehem.', 'Sterndeuter, Flucht nach Ägypten.', '4 v. Chr.: Herodes stirbt, Rückkehr nach Nazareth.', '6 n. Chr.: Judäa wird römische Provinz.'],
      folgen: ['Jesus wächst in Nazareth in Galiläa auf.'],
      merksatz: 'Jesus wurde wohl einige Jahre „vor Christus“ geboren, weil man sich bei der Berechnung des Jahres 1 geirrt hat.'
    },
    wirken: {
      title: 'Das Wirken Jesu (ca. 28–30 n. Chr.)',
      ursachen: ['Johannes der Täufer ruft zur Umkehr. Jesus lässt sich taufen.'],
      verlauf: ['Jesus sammelt Jünger am See Gennesaret.', 'Er lehrt in Gleichnissen und in der Bergpredigt und heilt Kranke.', 'Zum Pessachfest zieht er nach Jerusalem.', 'Abendmahl, Kreuzigung unter Pontius Pilatus, Auferstehung.'],
      folgen: ['Die Jünger verkünden: Jesus ist auferstanden.', 'Ostern und Weihnachten werden die wichtigsten Feste der Christen.'],
      merksatz: 'Karfreitag erinnert an den Tod Jesu, Ostern an seine Auferstehung.'
    },
    urgemeinde: {
      title: 'Die ersten Christen (ca. 30–45 n. Chr.)',
      ursachen: ['Die Jünger erleben Pfingsten und beginnen zu predigen.'],
      verlauf: ['Pfingsten: erste Gemeinde in Jerusalem.', 'Stephanus wird gesteinigt, die Christen zerstreuen sich.', 'Paulus wird vor Damaskus bekehrt.', 'Petrus tauft den Römer Kornelius.', 'In Antiochia heißen die Gläubigen zuerst „Christen“.'],
      folgen: ['Die Botschaft verbreitet sich auch unter Nichtjuden.'],
      merksatz: 'Pfingsten gilt als Geburtstag der Kirche.'
    },
    paulus: {
      title: 'Die Reisen des Paulus (ca. 46–62 n. Chr.)',
      ursachen: ['Paulus will die Botschaft Jesu allen Völkern bringen.'],
      verlauf: ['1. Reise: Zypern und Kleinasien.', 'Apostelkonzil in Jerusalem.', '2. Reise: Philippi, Athen, Korinth: Das Christentum kommt nach Europa.', '3. Reise: Ephesus.', 'Verhaftung, Schiffbruch vor Malta, Ankunft in Rom.'],
      folgen: ['Gemeinden in vielen Städten des Reiches.', 'Die Briefe des Paulus werden Teil des Neuen Testaments.'],
      merksatz: 'Paulus reiste auf Römerstraßen und Schiffen. Ohne das Römische Reich hätte sich das Christentum nicht so schnell verbreiten können.'
    },
    spaet: {
      title: 'Rom und Ausblick (62–100 n. Chr.)',
      ursachen: ['Die Christen werden von vielen Römern beargwöhnt, weil sie den Kaiser nicht als Gott verehren.'],
      verlauf: ['64: Verfolgung unter Nero, Tod von Petrus und Paulus (Überlieferung).', '70: Die Römer zerstören den Tempel in Jerusalem.', 'Ca. 70–100: Die Evangelien werden geschrieben.', 'Ca. 95: Offenbarung des Johannes auf Patmos.'],
      folgen: ['Das Neue Testament entsteht.', '313 erlaubt Kaiser Konstantin das Christentum, 380 wird es Staatsreligion.'],
      merksatz: 'Die vier Evangelien heißen Matthäus, Markus, Lukas und Johannes.'
    }
  };

  const QUIZ = [
    { c: 'geburt', type: 'where', q: 'Tippe auf Betlehem, den Geburtsort Jesu.', a: ['bethlehem', 'nazareth', 'jerusalem', 'jericho'], ok: 0, ev: 'geburt', why: 'Betlehem liegt etwa 8 km südlich von Jerusalem.' },
    { c: 'geburt', type: 'where', q: 'Tippe auf Nazareth, wo Jesus aufwuchs.', a: ['nazareth', 'kafarnaum', 'bethlehem', 'caesarea'], ok: 0, ev: 'herodes4', why: 'Nazareth liegt in Galiläa im Norden.' },
    { c: 'geburt', type: 'mc', q: 'Welcher König herrschte bei der Geburt Jesu in Judäa?', a: ['Herodes der Große', 'David', 'Augustus', 'Pontius Pilatus'], ok: 0, ev: 'herodes4', why: 'Herodes starb 4 v. Chr. Augustus war damals römischer Kaiser.' },
    { c: 'geburt', type: 'mc', q: 'Wohin floh die Familie Jesu nach Matthäus?', a: ['Nach Ägypten', 'Nach Rom', 'Nach Babylon', 'Nach Griechenland'], ok: 0, ev: 'weise', why: 'Sie blieben dort bis zum Tod des Herodes.' },
    { c: 'wirken', type: 'where', q: 'An welchem See rief Jesus seine ersten Jünger? Tippe auf Kafarnaum.', a: ['kafarnaum', 'jericho', 'jerusalem', 'caesarea'], ok: 0, ev: 'juenger28', why: 'Kafarnaum liegt am Nordufer des Sees Gennesaret.' },
    { c: 'wirken', type: 'mc', q: 'Welche Berufe hatten Petrus und Andreas?', a: ['Fischer', 'Zimmerleute', 'Soldaten', 'Zöllner'], ok: 0, ev: 'juenger28', why: 'Jesus versprach ihnen: Ihr werdet Menschenfischer sein.' },
    { c: 'wirken', type: 'mc', q: 'Wer verurteilte Jesus zum Tod am Kreuz?', a: ['Der römische Statthalter Pontius Pilatus', 'König Herodes der Große', 'Kaiser Nero', 'Der Prophet Johannes'], ok: 0, ev: 'kreuzigung30', why: 'Die Kreuzigung war eine römische Strafe. Nur der Statthalter durfte ein Todesurteil fällen.' },
    { c: 'wirken', type: 'mc', q: 'Welches Fest erinnert an die Auferstehung Jesu?', a: ['Ostern', 'Weihnachten', 'Pfingsten', 'Erntedank'], ok: 0, ev: 'ostern30', why: 'Ostern ist das wichtigste Fest der Christen.' },
    { c: 'urgemeinde', type: 'mc', q: 'Was geschah an Pfingsten?', a: ['Die Jünger empfingen den Heiligen Geist und predigten.', 'Jesus wurde geboren.', 'Der Tempel wurde zerstört.', 'Paulus erlitt Schiffbruch.'], ok: 0, ev: 'pfingsten30', why: 'Pfingsten gilt als Geburtstag der Kirche.' },
    { c: 'urgemeinde', type: 'where', q: 'Auf dem Weg in welche Stadt wurde Saulus bekehrt?', a: ['damaskus', 'antiochia', 'tarsus', 'rom'], ok: 0, ev: 'damaskus', why: 'Vor Damaskus sah Saulus ein helles Licht und hörte die Stimme Jesu.' },
    { c: 'urgemeinde', type: 'where', q: 'In welcher Stadt wurden die Anhänger Jesu zuerst „Christen“ genannt?', a: ['antiochia', 'jerusalem', 'athen', 'alexandria'], ok: 0, ev: 'antiochia40', why: 'Antiochia in Syrien wurde zum Ausgangspunkt der Reisen des Paulus.' },
    { c: 'paulus', type: 'where', q: 'Tippe auf Philippi, wo die erste christliche Gemeinde in Europa entstand.', a: ['philippi', 'korinth', 'ephesos', 'troas'], ok: 0, ev: 'reise2', why: 'In Philippi ließ sich die Purpurhändlerin Lydia taufen.' },
    { c: 'paulus', type: 'mc', q: 'Was entschied das Apostelkonzil in Jerusalem?', a: ['Nichtjuden müssen nicht erst Juden werden, um Christen zu sein.', 'Paulus darf nicht mehr predigen.', 'Petrus wird Kaiser.', 'Alle Christen müssen nach Jerusalem ziehen.'], ok: 0, ev: 'konzil48', why: 'Das war wichtig für die Ausbreitung unter allen Völkern.' },
    { c: 'paulus', type: 'where', q: 'Auf welcher Insel erlitt Paulus Schiffbruch?', a: ['malta', 'kreta', 'patmos', 'paphos'], ok: 0, ev: 'romreise59', why: 'Nach 14 Tagen Sturm zerbrach das Schiff vor Malta.' },
    { c: 'paulus', type: 'mc', q: 'Was riefen die Silberschmiede in Ephesus im Theater?', a: ['„Groß ist die Artemis der Epheser!“', '„Es lebe der Kaiser!“', '„Hannibal vor den Toren!“', '„Der Würfel ist gefallen!“'], ok: 0, ev: 'ephesus54', why: 'Sie fürchteten um ihr Geschäft mit kleinen Artemis-Tempeln.' },
    { c: 'spaet', type: 'when', q: 'Wann zerstörten die Römer den Tempel in Jerusalem?', a: ['70 n. Chr.', '30 n. Chr.', '587 v. Chr.', '476 n. Chr.'], ok: 0, ev: 'tempel70', why: 'Titus, der Sohn des Kaisers Vespasian, eroberte Jerusalem im Jahr 70.' },
    { c: 'spaet', type: 'mc', q: 'In welcher Sprache wurde das Neue Testament geschrieben?', a: ['Griechisch', 'Latein', 'Hebräisch', 'Deutsch'], ok: 0, ev: 'evangelien', why: 'Griechisch war damals die gemeinsame Sprache im Osten des Römischen Reiches.' },
    { c: 'spaet', type: 'where', q: 'Tippe auf die Insel, auf der Johannes die Offenbarung schrieb.', a: ['patmos', 'malta', 'paphos', 'kreta'], ok: 0, ev: 'patmos95', why: 'Patmos liegt in der Ägäis vor der Küste Kleinasiens.' }
  ];

  window.HISTORY = {
    ID: 'nt', TITLE: 'Das Neue Testament', ICON: '✝️',
    SUBTITLE: 'ca. 7 v. Chr.–100 n. Chr. · Jesus, die ersten Christen, Paulus', ALL_LABEL: '7 v.–100 n. Chr.',
    VIEW: [35.3, 32.0, 8], VIEW_MOBILE: [35.3, 32.0], YEARS: 'signed', HOLD: 1.2, MAXZOOM: 40, RULER_GROUPS, RULER_NOTES,
    KINDS: { reise: ['🧭', 'Reise'], religion: ['✝️', 'Glaube und Verkündigung'], wunder: ['✨', 'Wunder (nach den Evangelien)'], gruendung: ['⭐', 'Geburt oder Neubeginn'], kultur: ['📖', 'Schriften'] },
    T, A, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(7), END: A(100, 13)
  };
})();
