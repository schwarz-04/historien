// Machiavelli und die Italienischen Kriege (1469–1532)
(function () {
  const T = (y, m = 1) => y - 1 + (m - 1) / 12;

  const FACTIONS = {
    FL: { color: '#b03a2e', name: 'Florenz (bis 1494 und ab 1512 unter den Medici, dazwischen Republik)', short: 'Florenz', bloc: 'fl' },
    KS: { color: '#f4d03f', name: 'Kirchenstaat (der Papst)', short: 'Kirchenstaat', bloc: 'ks' },
    BO: { color: '#7d3c98', name: 'Herrschaft Cesare Borgias (1499–1503)', short: 'Cesare Borgia', bloc: 'ks' },
    VE: { color: '#17a589', name: 'Republik Venedig', short: 'Venedig', bloc: 've' },
    MI: { color: '#5d6d7e', name: 'Herzogtum Mailand (Sforza)', short: 'Mailand', bloc: 'mi' },
    NE: { color: '#f0b27a', name: 'Königreich Neapel (Haus Aragón)', short: 'Neapel', bloc: 'es' },
    FR: { color: '#2e5fa8', name: 'Frankreich und französisch beherrschte Gebiete', short: 'Frankreich', bloc: 'fr' },
    ES: { color: '#d35400', name: 'Spanien (Aragón, ab 1503 auch Neapel)', short: 'Spanien', bloc: 'es' },
    HR: { color: '#2c2c2c', name: 'Habsburger und Heiliges Römisches Reich', short: 'Kaiser', bloc: 'hr' },
    SW: { color: '#f1948a', name: 'Eidgenossen (Schweizer)', short: 'Schweizer', bloc: 'sw' },
    CI: { color: '#d7c4a3', name: 'Andere italienische Staaten (Mantua, Ferrara, Urbino, Siena, Lucca, Genua, Pisa …)', short: 'Andere Staaten Italiens' },
    OS: { color: '#117864', name: 'Osmanisches Reich', short: 'Osmanen', bloc: 'os' },
    N:  { color: '#cfc4a6', name: 'Andere Staaten', short: 'Andere' }
  };

  const LEG = { FL: 'Florenz', KS: 'Kirchenstaat', VE: 'Venedig', MI: 'Mailand', NE: 'Neapel', FR: 'Frankreich', ES: 'Spanien', HR: 'Habsburger / Kaiser', SW: 'Eidgenossen', CI: 'Andere italienische Staaten', OS: 'Osmanisches Reich', N: 'Andere Staaten' };
  const PHASES = [
    { id: 'medici', name: 'Florenz der Medici', short: 'Medici', from: T(1469), to: T(1494, 9), color: '#b03a2e', view: [11.5, 43.3, 3.2],
      legend: Object.assign({}, LEG, { FL: 'Florenz unter Lorenzo de’ Medici', NE: 'Königreich Neapel' }) },
    { id: 'krieg', name: 'Die Franzosen kommen', short: 'Franzosen', from: T(1494, 9), to: T(1498, 6), color: '#2e5fa8', view: [11, 43, 1.9],
      legend: Object.assign({}, LEG, { FL: 'Republik Florenz (ab November 1494)', NE: 'Königreich Neapel' }) },
    { id: 'kanzlei', name: 'Machiavelli im Dienst der Republik', short: 'Kanzlei', from: T(1498, 6), to: T(1512, 9), color: '#7d3c98', view: [11.5, 43.8, 2.0],
      legend: Object.assign({}, LEG, { FL: 'Republik Florenz', BO: 'Cesare Borgia (1499–1503)', NE: 'Neapel (bis 1501)' }) },
    { id: 'exil', name: 'Exil und „Der Fürst“', short: 'Exil', from: T(1512, 9), to: T(1520), color: '#5b4a8a', view: [11, 44, 2.0],
      legend: Object.assign({}, LEG, { FL: 'Florenz unter den Medici', KS: 'Kirchenstaat (Papst Leo X., ein Medici)' }) },
    { id: 'spaet', name: 'Letzte Jahre und Sacco di Roma', short: 'Späte Jahre', from: T(1520), to: T(1533), color: '#2c2c2c', view: [11, 43.5, 1.8],
      legend: Object.assign({}, LEG, { FL: 'Florenz (Medici, 1527–1530 wieder Republik)', HR: 'Kaiser Karl V. (Habsburg)', ES: 'Spanien (Karl V.)' }) }
  ];

  // ---------- Regionen ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const S = T(1469);
  set('florenz', [[S, 'FL']]);
  set('pisa', [[S, 'FL'], [T(1494, 11), 'CI'], [T(1509, 6), 'FL']]);
  set('lucca siena montferrat mantua ferrara', [[S, 'CI']]);
  set('piombino', [[S, 'CI'], [T(1501, 9), 'BO'], [T(1503, 9), 'CI']]);
  set('piemont savoyen nizza', [[S, 'CI']]);
  set('asti', [[S, 'FR']]);
  set('mailand', [[S, 'MI'], [T(1499, 9), 'FR'], [T(1500, 2), 'MI'], [T(1500, 4), 'FR'], [T(1512, 6), 'MI'], [T(1515, 9), 'FR'], [T(1521, 11), 'MI']]);
  set('parma', [[S, 'MI'], [T(1499, 9), 'FR'], [T(1512, 6), 'KS'], [T(1515, 9), 'FR'], [T(1521, 11), 'KS']]);
  set('genua korsika', [[S, 'MI'], [T(1478), 'CI'], [T(1488), 'MI'], [T(1499, 9), 'FR'], [T(1512, 6), 'CI'], [T(1515, 9), 'FR'], [T(1522, 5), 'CI'], [T(1527, 8), 'FR'], [T(1528, 9), 'CI']]);
  set('modena', [[S, 'CI'], [T(1510, 8), 'KS'], [T(1527, 6), 'CI']]);
  set('bologna', [[S, 'CI'], [T(1506, 11), 'KS'], [T(1511, 5), 'CI'], [T(1512, 6), 'KS']]);
  set('venedig friaul', [[S, 'VE']]);
  set('verona', [[S, 'VE'], [T(1509, 6), 'HR'], [T(1517, 1), 'VE']]);
  set('brescia', [[S, 'VE'], [T(1509, 5), 'FR'], [T(1516, 5), 'VE']]);
  set('trient tirol oesterreich steiermark', [[S, 'HR']]);
  set('ravenna', [[S, 'VE'], [T(1509, 5), 'KS']]);
  set('imola', [[S, 'CI'], [T(1500, 1), 'BO'], [T(1503, 12), 'KS']]);
  set('cesena', [[S, 'KS'], [T(1500, 10), 'BO'], [T(1503, 12), 'KS']]);
  set('rimini', [[S, 'CI'], [T(1500, 10), 'BO'], [T(1503, 11), 'VE'], [T(1509, 5), 'KS']]);
  set('pesaro', [[S, 'CI'], [T(1500, 10), 'BO'], [T(1503, 9), 'CI'], [T(1512), 'KS']]);
  set('urbino', [[S, 'CI'], [T(1502, 6), 'BO'], [T(1503, 9), 'CI'], [T(1516, 6), 'KS'], [T(1521, 12), 'CI']]);
  set('camerino', [[S, 'CI'], [T(1502, 7), 'BO'], [T(1503, 9), 'CI']]);
  set('senigallia', [[S, 'CI'], [T(1503, 1), 'BO'], [T(1503, 9), 'CI']]);
  set('castello perugia', [[S, 'CI'], [T(1503, 1), 'BO'], [T(1503, 9), 'CI']]);
  set('ancona spoleto orvieto rom latium_sued', [[S, 'KS']]);
  set('abruzzen neapel salerno', [[S, 'NE'], [T(1495, 2), 'FR'], [T(1495, 7), 'NE'], [T(1501, 8), 'FR'], [T(1503, 5), 'ES']]);
  set('apulien basilikata kalabrien', [[S, 'NE'], [T(1495, 2), 'FR'], [T(1495, 7), 'NE'], [T(1501, 8), 'ES']]);
  set('sizilien_ost sizilien_west sardinien aragon katalonien valencia murcia balearen navarra kastilien_neu granada', [[S, 'ES']]);
  set('istrien dalmatien', [[S, 'VE']]);
  set('schweiz', [[S, 'SW']]);
  set('bayern schwaben franken hessen thueringen sachsen pfalz rheinland boehmen maehren schlesien luettich luxemburg flandern', [[S, 'HR']]);
  set('ile_de_france orleans champagne picardie berry bourbonnais burgund normandie bretagne anjou poitou vendee limousin guyenne gascogne toulouse quercy languedoc roussillon dauphine lyonnais auvergne provence', [[S, 'FR']]);
  set('franche_comte lothringen elsass', [[S, 'HR']]);
  set('kroatien ungarn_west ungarn_ost oberungarn siebenbuergen banat', [[S, 'N']]);
  set('bosnien serbien kosovo illyrien epirus makedonien thessalien mittelgriechenland peloponnes sparta bulgarien_west', [[S, 'OS']]);
  set('kreta', [[S, 'VE']]);
  set('africa numidien algerien_west suedostengland wessex galizien kleinpolen', [[S, 'N']]);

  const LABELS = [
    [11.4, 43.55, 'FLORENZ', 'power', 2.4],
    [12.9, 42.4, 'KIRCHENSTAAT', 'power', 2.2],
    [12.0, 45.55, 'VENEDIG', 'power', 2.4],
    [9.4, 45.3, 'MAILAND', 'power', 2.6],
    [15.6, 40.9, 'KÖNIGREICH NEAPEL', 'power', 1.8],
    [3.0, 46.5, 'FRANKREICH', 'power', 1],
    [10.5, 48.2, 'HEILIGES RÖMISCHES REICH', 'power', 1.2],
    [8.2, 46.75, 'EIDGENOSSEN', 'power', 2.2],
    [12.3, 44.25, 'Romagna', 'region', 4],
    [11.3, 43.15, 'Toskana', 'region', 4],
    [14.0, 38.1, 'Sizilien', 'region', 1.8],
    [18.5, 43.0, 'OSMANISCHES REICH', 'power', 1.4],
    [10.5, 41.0, 'Tyrrhenisches Meer', 'sea', 1.2],
    [15.0, 43.5, 'Adria', 'sea', 1.2],
    [5.0, 38.5, 'Mittelmeer', 'sea', 0.8]
  ];

  const PLACES = [
    ['florenz', 11.255, 43.77, 'Florenz', 1, ''],
    ['santandrea', 11.24, 43.66, 'Sant’Andrea in Percussina', 3, 'Machiavellis Landgut'],
    ['prato', 11.10, 43.88, 'Prato', 3, ''],
    ['pisa', 10.40, 43.72, 'Pisa', 2, ''],
    ['siena', 11.33, 43.32, 'Siena', 3, ''],
    ['rom', 12.48, 41.90, 'Rom', 1, ''],
    ['neapel', 14.25, 40.85, 'Neapel', 1, ''],
    ['mailand', 9.19, 45.46, 'Mailand', 1, ''],
    ['venedig', 12.33, 45.44, 'Venedig', 1, ''],
    ['bologna', 11.34, 44.49, 'Bologna', 2, ''],
    ['forli', 12.04, 44.22, 'Forlì', 3, ''],
    ['cesena', 12.24, 44.14, 'Cesena', 3, ''],
    ['urbino', 12.64, 43.73, 'Urbino', 2, ''],
    ['senigallia', 13.22, 43.72, 'Senigallia', 3, ''],
    ['perugia', 12.39, 43.11, 'Perugia', 3, ''],
    ['fornovo', 10.10, 44.69, 'Fornovo', 3, ''],
    ['agnadello', 9.56, 45.45, 'Agnadello', 3, ''],
    ['ravenna', 12.20, 44.42, 'Ravenna', 3, ''],
    ['marignano', 9.33, 45.36, 'Marignano', 3, ''],
    ['pavia', 9.16, 45.19, 'Pavia', 3, ''],
    ['garigliano', 13.75, 41.25, 'Garigliano', 3, 'Fluss'],
    ['blois', 1.33, 47.59, 'Blois', 2, 'Schloss des französischen Königs'],
    ['lyon', 4.83, 45.76, 'Lyon', 3, ''],
    ['bozen', 11.35, 46.50, 'Bozen', 3, ''],
    ['innsbruck', 11.40, 47.27, 'Innsbruck', 3, ''],
    ['grenoble', 5.72, 45.19, 'Grenoble', 3, ''],
    ['gavinana', 10.83, 44.02, 'Gavinana', 3, '']
  ];

  const ROUTES = {
    lorenzo: { f: 'FL', pts: [[11.255, 43.77], [10.40, 43.72], [10.1, 43.0], [10.6, 42.4], [11.8, 41.9], [12.8, 41.2], [13.9, 40.9], [14.25, 40.85]] },
    karl: { f: 'FR', pts: [[4.83, 45.76], [5.72, 45.19], [6.5, 44.95], [6.75, 44.93], [7.68, 45.07], [8.21, 44.90], [9.16, 45.19], [9.69, 45.05], [10.33, 44.80], [10.1, 44.4], [10.4, 43.72], [11.255, 43.77], [11.33, 43.32], [12.1, 42.4], [12.48, 41.90], [13.4, 41.5], [14.25, 40.85]] },
    fornovo: { f: 'FR', pts: [[14.25, 40.85], [13.4, 41.5], [12.48, 41.90], [12.1, 42.4], [11.33, 43.32], [10.40, 43.72], [10.0, 44.1], [10.10, 44.69], [9.69, 45.05], [8.21, 44.90]] },
    ludwig: { f: 'FR', pts: [[8.21, 44.90], [8.62, 44.91], [9.0, 45.3], [9.19, 45.46]] },
    borgia: { f: 'BO', pts: [[12.48, 41.90], [12.4, 42.5], [12.39, 43.11], [12.0, 43.6], [11.71, 44.35], [12.04, 44.22], [11.88, 44.29], [12.57, 44.06], [12.91, 43.91], [12.64, 43.73]] },
    senigallia: { f: 'BO', pts: [[12.24, 44.14], [12.57, 44.06], [12.91, 43.91], [13.22, 43.72]] },
    gesandt1500: { f: 'FL', pts: [[11.255, 43.77], [10.4, 43.72], [8.95, 44.41], [7.68, 45.07], [6.0, 45.4], [4.83, 45.76], [3.5, 46.6], [1.33, 47.59]] },
    gesandt1507: { f: 'FL', pts: [[11.255, 43.77], [11.34, 44.49], [10.99, 45.44], [11.12, 46.07], [11.35, 46.50], [11.40, 47.27]] },
    julius: { f: 'KS', pts: [[12.48, 41.90], [12.1, 42.4], [12.39, 43.11], [12.1, 43.5], [12.04, 44.22], [11.34, 44.49]] },
    cambrai: { f: 'FR', pts: [[9.19, 45.46], [9.4, 45.5], [9.56, 45.45]] },
    landsknechte: { f: 'HR', pts: [[9.19, 45.46], [9.69, 45.05], [10.33, 44.80], [11.34, 44.49], [11.88, 44.29], [11.6, 43.9], [11.88, 43.46], [11.8, 43.0], [12.1, 42.4], [12.48, 41.90]] },
    pavia: { f: 'FR', pts: [[7.0, 44.8], [7.68, 45.07], [8.62, 45.45], [9.19, 45.46], [9.16, 45.19]] }
  };

  const EVENTS = [
    // ===== Florenz der Medici =====
    { id: 'geburt1469', t: T(1469, 5), c: 'medici', k: 'person', key: true, title: 'Niccolò Machiavelli wird geboren', date: '3. Mai 1469',
      at: [11.255, 43.77], z: 8,
      text: 'Niccolò Machiavelli kommt in Florenz zur Welt. Sein Vater ist ein wenig wohlhabender Rechtsgelehrter, der viele Bücher besitzt. Niccolò lernt Latein und liest die Geschichtsschreiber der Antike, vor allem Livius. Im selben Jahr übernimmt der 20-jährige Lorenzo de’ Medici die Führung der Stadt. Florenz ist offiziell eine Republik, aber die Bankiersfamilie Medici lenkt sie im Hintergrund.',
      result: 'Florenz ist reich, voller Künstler – und politisch unruhig.', folge: 'Italien ist in viele Staaten zersplittert: Mailand, Venedig, Florenz, den Kirchenstaat und Neapel sowie viele kleine Herrschaften.' },
    { id: 'pazzi1478', t: T(1478, 4), c: 'medici', k: 'brand', key: true, title: 'Die Verschwörung der Pazzi', date: '26. April 1478',
      at: [11.256, 43.773], z: 12,
      text: 'Die Bankiersfamilie Pazzi will mit Unterstützung von Papst Sixtus IV. die Medici stürzen. Während der Messe im Dom fallen die Verschwörer über die Brüder Lorenzo und Giuliano her. Giuliano wird getötet, Lorenzo entkommt verletzt in die Sakristei. Die Florentiner stellen sich auf die Seite der Medici; die Verschwörer werden gefasst und hingerichtet.',
      sides: [{ f: 'FL', who: 'Medici', lead: 'Lorenzo de’ Medici', force: '' }, { f: 'KS', who: 'Verschwörer', lead: 'Francesco de’ Pazzi, Erzbischof Salviati', force: 'eine Handvoll Bewaffneter' }],
      result: 'Lorenzo ist mächtiger als zuvor. Der Papst und Neapel erklären Florenz den Krieg.' },
    { id: 'neapel1479', t: T(1479, 12), c: 'medici', k: 'vertrag', title: 'Lorenzo reist allein nach Neapel', date: 'Dezember 1479–März 1480',
      at: [14.25, 40.85], z: 5, route: 'lorenzo',
      text: 'Der Krieg läuft schlecht für Florenz. Da fährt Lorenzo ohne Heer zu seinem Feind, König Ferrante von Neapel, der für seine Grausamkeit bekannt ist. Drei Monate lang verhandelt er und überzeugt den König, dass ein starker Papst auch für Neapel gefährlich wäre.',
      sides: [{ f: 'FL', who: 'Florenz', lead: 'Lorenzo de’ Medici', force: 'ohne Truppen' }, { f: 'NE', who: 'Neapel', lead: 'König Ferrante', force: '' }],
      result: 'Neapel schließt Frieden. Lorenzo kehrt als Held zurück.' },
    { id: 'lorenzo1492', t: T(1492, 4), c: 'medici', k: 'person', key: true, title: 'Lorenzo „der Prächtige“ stirbt', date: '8. April 1492',
      at: [11.255, 43.77], z: 7,
      text: 'Lorenzo hat jahrzehntelang darauf geachtet, dass keiner der großen Staaten Italiens zu stark wird. Er war wie das Zünglein an der Waage. Nach seinem Tod übernimmt sein Sohn Piero, der weniger geschickt ist. Im August wird Rodrigo Borgia als Alexander VI. Papst – angeblich mit viel Bestechung.',
      result: 'Das Gleichgewicht in Italien gerät ins Wanken.', folge: 'Im selben Jahr segelt Kolumbus nach Amerika (siehe Epoche „Entdecker der Welt“).' },
    // ===== Die Franzosen kommen =====
    { id: 'karl1494', t: T(1494, 9), c: 'krieg', k: 'feldzug', key: true, title: 'Karl VIII. zieht nach Italien', date: 'September 1494–Februar 1495',
      at: [9.16, 45.19], z: 2.2, route: 'karl',
      text: 'Ludovico Sforza, der Herrscher von Mailand, lädt den jungen französischen König Karl VIII. ein, das Königreich Neapel zu erobern, auf das er Ansprüche erhebt. Mit einem großen Heer und moderner Artillerie zieht Karl über die Alpen. Fast niemand leistet Widerstand. Machiavelli schreibt später, Karl habe Italien „mit der Kreide“ erobert – er musste nur die Quartiere seiner Soldaten an den Türen anzeichnen lassen.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Karl VIII.', force: 'ca. 25 000, darunter Schweizer Söldner, über 100 Kanonen' }],
      result: 'Die Italienischen Kriege beginnen. Sie dauern über 60 Jahre.' },
    { id: 'piero1494', t: T(1494, 11), c: 'krieg', k: 'politik', key: true, title: 'Die Medici werden vertrieben', date: 'November 1494',
      at: [11.256, 43.769], z: 10,
      text: 'Ohne Auftrag der Stadt reitet Piero de’ Medici dem französischen König entgegen und übergibt ihm die wichtigsten Festungen und den Hafen von Pisa. Die Florentiner sind empört und jagen die Medici aus der Stadt. Pisa nutzt die Gelegenheit und macht sich von Florenz unabhängig.',
      result: 'Florenz wird wieder eine echte Republik – und verliert Pisa.' },
    { id: 'neapel1495', t: T(1495, 2), c: 'krieg', k: 'land', title: 'Karl erobert Neapel – und Italien verbündet sich', date: 'Februar–März 1495',
      at: [14.25, 40.85], z: 5,
      text: 'Karl zieht fast kampflos in Neapel ein. Doch jetzt erschrecken die italienischen Staaten über die Macht Frankreichs. Venedig, Mailand, der Papst, Spanien und Kaiser Maximilian schließen die Heilige Liga gegen ihn.',
      result: 'Karl muss schnell zurück nach Frankreich, bevor man ihm den Weg abschneidet.' },
    { id: 'fornovo1495', t: T(1495, 7), c: 'krieg', k: 'land', title: 'Schlacht bei Fornovo', date: '6. Juli 1495',
      at: [10.10, 44.69], z: 6, route: 'fornovo',
      text: 'Am Fluss Taro stellt sich das viel größere Heer der Liga dem abziehenden Karl in den Weg. Die italienischen Söldnerführer greifen schlecht abgestimmt an, viele Soldaten plündern lieber den französischen Tross. Karl kommt durch.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Karl VIII.', force: 'ca. 10 000' }, { f: 'VE', who: 'Heilige Liga', lead: 'Francesco Gonzaga', force: 'ca. 20 000–25 000' }],
      result: 'Beide Seiten erklären sich zum Sieger. Neapel kehrt bald zu seinem alten Königshaus zurück.' },
    { id: 'savonarola1497', t: T(1497, 2), c: 'krieg', k: 'kultur', title: 'Das Fegefeuer der Eitelkeiten', date: 'Februar 1497',
      at: [11.256, 43.770], z: 12,
      text: 'Der Dominikanermönch Girolamo Savonarola ist nach der Vertreibung der Medici der mächtigste Mann in Florenz. Er predigt gegen Luxus und Sünde und hatte den Einmarsch der Franzosen als Strafe Gottes vorhergesagt. Seine jungen Anhänger sammeln Spiegel, Schmuck, Spielkarten, Bücher und Bilder und verbrennen sie auf einem riesigen Scheiterhaufen.',
      result: 'Viele Florentiner sind begeistert, andere hassen ihn.' },
    { id: 'savonarola1498', t: T(1498, 5), c: 'krieg', k: 'brand', key: true, title: 'Savonarola wird hingerichtet', date: '23. Mai 1498',
      at: [11.256, 43.7695], z: 12,
      text: 'Savonarola hat sich mit Papst Alexander VI. angelegt und wird aus der Kirche ausgeschlossen. Eine angekündigte Feuerprobe findet nicht statt, die Stimmung kippt. Der Mönch wird verhaftet, gefoltert und auf der Piazza della Signoria gehängt und verbrannt. Der junge Machiavelli hat ihn predigen hören.',
      result: 'Kurz darauf bekommt Machiavelli seine erste Stelle im Staat.' },
    // ===== Im Dienst der Republik =====
    { id: 'kanzler1498', t: T(1498, 6), c: 'kanzlei', k: 'person', key: true, title: 'Machiavelli wird Sekretär der Republik', date: '19. Juni 1498',
      at: [11.256, 43.7695], z: 10,
      text: 'Mit 29 Jahren wird Machiavelli Leiter der Zweiten Kanzlei und Sekretär des Ausschusses für Krieg und Außenpolitik. Er schreibt Briefe und Berichte, organisiert Feldzüge und reist als Gesandter zu Königen, Päpsten und Feldherren. So lernt er die Mächtigen seiner Zeit aus nächster Nähe kennen.',
      result: '14 Jahre lang ist er einer der wichtigsten Beamten von Florenz.' },
    { id: 'mailand1499', t: T(1499, 9), c: 'kanzlei', k: 'feldzug', key: true, title: 'Ludwig XII. erobert Mailand', date: 'September 1499',
      at: [9.19, 45.46], z: 3.5, route: 'ludwig',
      text: 'Karls Nachfolger Ludwig XII. beansprucht Mailand für sich. Mit Hilfe Venedigs, das dafür Cremona bekommt, erobert er das Herzogtum. Ludovico Sforza kehrt kurz zurück, wird aber 1500 von seinen eigenen Schweizer Söldnern verraten und gefangen.',
      sides: [{ f: 'FR', who: 'Frankreich und Venedig', lead: 'Ludwig XII.', force: '' }, { f: 'MI', who: 'Mailand', lead: 'Ludovico Sforza', force: '' }],
      result: 'Frankreich beherrscht Norditalien.' },
    { id: 'forli1500', t: T(1500, 1), c: 'kanzlei', k: 'belagerung', title: 'Caterina Sforza verteidigt Forlì', date: 'Dezember 1499–Januar 1500',
      at: [12.04, 44.22], z: 6, route: 'borgia',
      text: 'Cesare Borgia, der Sohn des Papstes, will sich in der Romagna einen eigenen Staat erobern. Die Gräfin Caterina Sforza verteidigt sich in der Burg von Forlì, doch die Einwohner der Stadt öffnen Cesare die Tore. Nach heftigem Beschuss wird die Burg gestürmt und Caterina gefangen.',
      sides: [{ f: 'BO', who: 'Cesare Borgia und französische Truppen', lead: 'Cesare Borgia', force: 'ca. 15 000' }, { f: 'CI', who: 'Forlì', lead: 'Caterina Sforza', force: 'Burgbesatzung' }],
      result: 'Cesare erobert in drei Jahren Imola, Forlì, Rimini, Pesaro und Faenza.' },
    { id: 'pisa1500', t: T(1500, 6), c: 'kanzlei', k: 'belagerung', key: true, title: 'Fiasko vor Pisa', date: 'Juni–Juli 1500',
      at: [10.40, 43.72], z: 6,
      text: 'Florenz will Pisa zurückerobern und kauft dafür Schweizer und gascognische Söldner beim französischen König. Vor der Stadt meutern die Söldner, verlangen mehr Geld und ziehen ab. Machiavelli erlebt das Durcheinander als Gesandter mit.',
      sides: [{ f: 'FL', who: 'Florenz mit Söldnern', lead: '', force: 'Schweizer und Gascogner' }, { f: 'CI', who: 'Pisa', lead: '', force: 'Bürger und Bauern der Stadt' }],
      result: 'Pisa bleibt frei. Florenz ist blamiert.' },
    { id: 'frankreich1500', t: T(1500, 8), c: 'kanzlei', k: 'person', title: 'Gesandter am Hof Ludwigs XII.', date: 'Juli–Dezember 1500',
      at: [1.33, 47.59], z: 3, route: 'gesandt1500',
      text: 'Machiavelli soll dem französischen König das Debakel vor Pisa erklären. Monatelang folgt er dem Hof von Lyon bis an die Loire. Er merkt schnell: Die Franzosen nehmen Florenz nicht ernst, weil es weder Soldaten noch Geld hat. Als ein Kardinal sagt, die Italiener verstünden nichts vom Krieg, antwortet Machiavelli, die Franzosen verstünden nichts vom Staat.',
      result: 'Machiavelli lernt, wie Großmächte über kleine Staaten denken.' },
    { id: 'urbino1502', t: T(1502, 6), c: 'kanzlei', k: 'person', key: true, title: 'Begegnung mit Cesare Borgia', date: 'Juni 1502',
      at: [12.64, 43.73], z: 6,
      text: 'Durch einen Überraschungsangriff erobert Cesare Borgia das Herzogtum Urbino. Machiavelli reist mit dem Bischof Soderini zu ihm. Cesare empfängt sie nachts und fordert, Florenz solle sich klar entscheiden, ob es sein Freund oder Feind sei. Machiavelli ist beeindruckt von seiner Entschlossenheit und Schnelligkeit.',
      result: 'Cesare wird für Machiavelli zum Musterbeispiel eines neuen Fürsten.' },
    { id: 'cesena1502', t: T(1502, 12), c: 'kanzlei', k: 'brand', title: 'Der Tod des Remirro de Orco', date: '26. Dezember 1502',
      at: [12.24, 44.14], z: 7,
      text: 'In der eroberten Romagna herrschten Räuberbanden und Chaos. Cesare hatte seinen Statthalter Remirro de Orco mit harter Hand Ordnung schaffen lassen, was ihn verhasst machte. Nun lässt Cesare ihn töten und seinen Leichnam auf dem Marktplatz von Cesena zur Schau stellen. Die Menschen sind zufrieden und zugleich verschreckt.',
      result: 'Die Romagna ist befriedet. Den Hass trägt ein anderer.', folge: 'Machiavelli beschreibt den Fall im „Fürsten“ (Kapitel 7) – nicht als Vorbild für Anstand, sondern als Beispiel dafür, wie Macht tatsächlich funktioniert.' },
    { id: 'senigallia1502', t: T(1502, 12.9), c: 'kanzlei', k: 'brand', key: true, title: 'Die Falle von Senigallia', date: '31. Dezember 1502',
      at: [13.22, 43.72], z: 7, route: 'senigallia',
      text: 'Cesares eigene Söldnerführer, die Condottieri Vitellozzo Vitelli, Oliverotto da Fermo und die Orsini, hatten sich gegen ihn verschworen. Cesare tut so, als verzeihe er ihnen, und lädt sie nach Senigallia ein. Dort lässt er sie festnehmen und erdrosseln. Machiavelli ist als Gesandter vor Ort und beschreibt alles in einem Bericht.',
      sides: [{ f: 'BO', who: 'Cesare Borgia', lead: 'Cesare Borgia', force: '' }, { f: 'CI', who: 'Condottieri', lead: 'Vitellozzo Vitelli, Oliverotto da Fermo', force: '' }],
      result: 'Cesare ist auf dem Höhepunkt seiner Macht.' },
    { id: 'alexander1503', t: T(1503, 8), c: 'kanzlei', k: 'politik', key: true, title: 'Der Absturz Cesare Borgias', date: 'August–Dezember 1503',
      at: [12.48, 41.90], z: 5,
      text: 'Papst Alexander VI. stirbt plötzlich, auch Cesare ist schwer krank. Er hatte für fast alles vorgesorgt, nur nicht dafür, selbst krank zu sein, wenn sein Vater stirbt. Er stimmt der Wahl von Giuliano della Rovere zu, den er früher schwer gekränkt hatte. Dieser wird Papst Julius II., nimmt Cesare fest und holt sich die Romagna zurück.',
      result: 'Cesares Staat bricht zusammen. Er stirbt 1507 in Spanien im Kampf.' },
    { id: 'garigliano1503', t: T(1503, 12), c: 'kanzlei', k: 'land', title: 'Spanien gewinnt Neapel', date: '29. Dezember 1503',
      at: [13.75, 41.25], z: 6,
      text: 'Frankreich und Spanien hatten Neapel 1501 unter sich aufgeteilt und dann um die Beute gestritten. Der spanische Feldherr Gonzalo Fernández de Córdoba, der „Große Feldherr“, siegt bei Cerignola und überquert im Winter mit einer Schiffsbrücke den Fluss Garigliano. Die überraschten Franzosen fliehen.',
      sides: [{ f: 'ES', who: 'Spanien', lead: 'Gonzalo Fernández de Córdoba', force: 'ca. 15 000' }, { f: 'FR', who: 'Frankreich', lead: 'Ludovico II. di Saluzzo', force: 'ca. 23 000' }],
      result: 'Neapel gehört für 200 Jahre zu Spanien.' },
    { id: 'miliz1506', t: T(1506, 2), c: 'kanzlei', k: 'politik', key: true, title: 'Machiavellis Bürgermiliz', date: '15. Februar 1506',
      at: [11.256, 43.7697], z: 10,
      text: 'Machiavelli ist überzeugt, dass Söldner Florenz ruinieren. Er überredet die Regierung, eine eigene Miliz aus Bauern des Umlands aufzustellen. Im Februar 1506 ziehen die ersten Fußsoldaten mit Spießen und Harnisch durch die Stadt.',
      result: 'Florenz hat zum ersten Mal seit Langem eigene Soldaten.' },
    { id: 'julius1506', t: T(1506, 9), c: 'kanzlei', k: 'feldzug', title: 'Der kriegerische Papst Julius II.', date: 'August–November 1506',
      at: [11.34, 44.49], z: 4, route: 'julius',
      text: 'Papst Julius II. zieht selbst in Rüstung in den Krieg, um verlorene Städte zurückzuholen. Ohne großes Heer reitet er in Perugia ein; der Herrscher Baglioni wagt nicht, ihn festzunehmen. Dann vertreibt er die Bentivoglio aus Bologna. Machiavelli begleitet ihn als Gesandter.',
      result: 'Der Kirchenstaat wird wieder groß.' },
    { id: 'maximilian1508', t: T(1508, 1), c: 'kanzlei', k: 'person', title: 'Beim unentschlossenen Kaiser', date: 'Dezember 1507–Juni 1508',
      at: [11.35, 46.50], z: 5, route: 'gesandt1507',
      text: 'Machiavelli reist zu König Maximilian I. nach Tirol, der zur Kaiserkrönung nach Rom ziehen will und Geld von Florenz verlangt. Er erlebt einen Herrscher, der niemanden um Rat fragt, aber jeden Plan wieder umwirft, sobald ihn jemand kritisiert. Der Feldzug scheitert an Venedig.',
      result: 'Machiavelli schreibt einen Bericht über Deutschland: reich, gut bewaffnet, aber uneinig.' },
    { id: 'agnadello1509', t: T(1509, 5), c: 'kanzlei', k: 'land', key: true, title: 'Venedig verliert an einem Tag', date: '14. Mai 1509',
      at: [9.56, 45.45], z: 6, route: 'cambrai',
      text: 'Venedig ist so mächtig geworden, dass sich fast alle gegen die Republik verbünden: Frankreich, der Kaiser, Spanien und der Papst (Liga von Cambrai). Bei Agnadello schlagen die Franzosen das venezianische Söldnerheer. Fast das ganze Festland Venedigs fällt in wenigen Wochen ab.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Ludwig XII.', force: 'ca. 30 000' }, { f: 'VE', who: 'Venedig (Söldnerheer)', lead: 'Bartolomeo d’Alviano, Niccolò di Pitigliano', force: 'ca. 30 000' }],
      result: 'Venedig verliert in einem Tag, was es in Jahrhunderten erobert hat – kann sich aber später erholen.' },
    { id: 'pisa1509', t: T(1509, 6), c: 'kanzlei', k: 'belagerung', key: true, title: 'Pisa ergibt sich', date: '8. Juni 1509',
      at: [10.40, 43.72], z: 6,
      text: 'Diesmal versucht Florenz keinen Sturm. Machiavellis Milizsoldaten und Truppen sperren mit Schiffen und Sperren alle Zufahrten zu Pisa ab. Die hungernde Stadt muss sich ergeben. Machiavelli unterschreibt die Kapitulation mit.',
      result: 'Nach 15 Jahren gehört Pisa wieder zu Florenz – Machiavellis größter Erfolg.' },
    { id: 'ravenna1512', t: T(1512, 4), c: 'kanzlei', k: 'land', title: 'Schlacht bei Ravenna', date: '11. April 1512',
      at: [12.20, 44.42], z: 6,
      text: 'Papst Julius II. hat sich gegen Frankreich gewandt: „Hinaus mit den Barbaren!“ Bei Ravenna kämpft das französische Heer gegen Spanier und Päpstliche. Zum ersten Mal entscheidet vor allem Kanonenfeuer eine Schlacht. Die Franzosen siegen, doch ihr junger Feldherr Gaston de Foix fällt.',
      sides: [{ f: 'FR', who: 'Frankreich und Ferrara', lead: 'Gaston de Foix', force: 'ca. 23 000' }, { f: 'ES', who: 'Spanien und Papst', lead: 'Ramón de Cardona', force: 'ca. 16 000' }],
      result: 'Ein teurer Sieg: Wenige Monate später müssen die Franzosen Italien räumen, weil Schweizer Söldner in Mailand einfallen.' },
    { id: 'prato1512', t: T(1512, 8), c: 'kanzlei', k: 'brand', key: true, title: 'Der Fall von Prato – die Medici kehren zurück', date: '29. August 1512',
      at: [11.10, 43.88], z: 7,
      text: 'Florenz ist bis zuletzt mit Frankreich verbündet geblieben, ohne ihm wirklich zu helfen. Nun schickt die siegreiche Liga ein spanisches Heer, das die Medici zurückbringen soll. In Prato verteidigt Machiavellis Miliz die Stadt. Als die Spanier eine Bresche schießen, fliehen die unerfahrenen Milizsoldaten. Die Spanier plündern Prato und töten Tausende.',
      sides: [{ f: 'ES', who: 'Spanisches Heer der Heiligen Liga', lead: 'Ramón de Cardona', force: 'ca. 9000' }, { f: 'FL', who: 'Florentiner Miliz', lead: '', force: 'ca. 3000' }],
      result: 'Florenz ergibt sich. Die Medici kehren zurück, Machiavelli verliert seine Ämter.' },
    // ===== Exil =====
    { id: 'folter1513', t: T(1513, 2), c: 'exil', k: 'person', title: 'Verhaftet und gefoltert', date: 'Februar–März 1513',
      at: [11.2565, 43.7702], z: 12,
      text: 'Bei Verschwörern gegen die Medici findet man eine Liste mit Namen, auch dem Machiavellis. Er wird eingesperrt und mit dem Seil gefoltert (an den gefesselten Armen hochgezogen und fallen gelassen). Er gesteht nichts, denn er war nicht beteiligt. Als Giovanni de’ Medici zum Papst Leo X. gewählt wird, kommt er durch eine Amnestie frei.',
      result: 'Machiavelli zieht sich auf sein kleines Landgut zurück.' },
    { id: 'principe1513', t: T(1513, 12), c: 'exil', k: 'kultur', key: true, title: '„Der Fürst“ entsteht', date: '1513',
      at: [11.24, 43.66], z: 9,
      text: 'In einem berühmten Brief an seinen Freund Vettori beschreibt Machiavelli seinen Tag: Er fängt Vögel, plaudert und spielt Karten im Wirtshaus. Abends zieht er seine Amtskleidung an und „spricht“ mit den Großen der Antike in seinen Büchern. Dabei schreibt er ein kleines Buch über die Frage, wie ein Fürst Macht gewinnt und behält: „Il Principe“ (Der Fürst). Er widmet es den Medici – in der Hoffnung auf eine neue Stelle.',
      result: 'Die Medici beachten das Buch kaum.', folge: 'Es wird eines der berühmtesten und umstrittensten Bücher der Welt. Machiavelli beschreibt darin, wie Politik wirklich funktioniert – auch mit Täuschung und Gewalt –, statt wie sie sein sollte.' },
    { id: 'marignano1515', t: T(1515, 9), c: 'exil', k: 'land', title: 'Schlacht bei Marignano', date: '13.–14. September 1515',
      at: [9.33, 45.36], z: 6,
      text: 'Der neue französische König Franz I. will Mailand zurück. Die Schweizer gelten als unbesiegbar. Zwei Tage lang greifen ihre Gewalthaufen an, doch französische Kanonen und Reiter halten stand, bis venezianische Verstärkung eintrifft.',
      sides: [{ f: 'FR', who: 'Frankreich und Venedig', lead: 'Franz I.', force: 'ca. 30 000–40 000' }, { f: 'SW', who: 'Eidgenossen', lead: 'Kardinal Schiner', force: 'ca. 20 000' }],
      result: 'Mailand ist wieder französisch.', folge: 'Danach führen die Eidgenossen keine großen Eroberungskriege mehr; später entsteht daraus ihre Neutralität.' },
    { id: 'discorsi1517', t: T(1517), c: 'exil', k: 'kultur', key: true, title: 'Die „Discorsi“: Lob der Republik', date: 'um 1513–1519',
      at: [11.25, 43.775], z: 10,
      text: 'In den Gärten der Familie Rucellai in Florenz trifft Machiavelli junge Republikaner. Für sie schreibt er die „Betrachtungen über die ersten zehn Bücher des Livius“. Am Beispiel Roms erklärt er: Eine Republik, in der Volk und Adel sich gegenseitig kontrollieren und Gesetze herrschen, ist dauerhafter als die Herrschaft eines Einzelnen. 1518 schreibt er außerdem die Komödie „Mandragola“, die in ganz Italien gespielt wird.',
      result: 'Machiavelli zeigt sich als Freund der Republik.' },
    // ===== Späte Jahre =====
    { id: 'kriegskunst1521', t: T(1521, 8), c: 'spaet', k: 'kultur', title: '„Die Kunst des Krieges“', date: '1520–1521',
      at: [11.258, 43.772], z: 10,
      text: 'Die Medici geben Machiavelli wieder kleine Aufträge: Er soll eine Geschichte von Florenz schreiben. 1521 erscheint sein Buch über das Kriegswesen. Darin fordert er wieder Bürgersoldaten nach römischem Vorbild statt Söldnern.',
      result: 'Es ist das einzige seiner politischen Werke, das zu seinen Lebzeiten gedruckt wird.' },
    { id: 'pavia1525', t: T(1525, 2), c: 'spaet', k: 'land', key: true, title: 'Schlacht bei Pavia', date: '24. Februar 1525',
      at: [9.16, 45.19], z: 6, route: 'pavia',
      text: 'Kaiser Karl V., zugleich König von Spanien, kämpft mit Franz I. um die Vorherrschaft in Italien. Franz belagert Pavia. Ein kaiserliches Heer greift im Morgengrauen an. Franz reitet mit seinen Rittern vor seine eigenen Kanonen, die nun nicht mehr schießen können. Spanische Hakenbüchsenschützen schießen die Ritter nieder, der König wird gefangen genommen.',
      sides: [{ f: 'HR', who: 'Kaiserliche: Spanier und deutsche Landsknechte', lead: 'Charles de Lannoy, Georg von Frundsberg', force: 'ca. 23 000' }, { f: 'FR', who: 'Frankreich', lead: 'Franz I.', force: 'ca. 26 000' }],
      result: 'Karl V. beherrscht Italien.' },
    { id: 'sacco1527', t: T(1527, 5), c: 'spaet', k: 'brand', key: true, title: 'Der Sacco di Roma', date: '6. Mai 1527',
      at: [12.48, 41.90], z: 5, route: 'landsknechte',
      text: 'Papst Clemens VII., ein Medici, wechselt immer wieder die Seiten. Nach einem kurzen Waffenstillstand entlässt er seine Truppen, um Geld zu sparen. Ein kaiserliches Heer aus deutschen Landsknechten und Spaniern, das seit Monaten keinen Sold bekommen hat, zieht auf Rom und stürmt die Stadt. Wochenlang wird geplündert, gemordet und zerstört. Der Papst flieht in die Engelsburg.',
      sides: [{ f: 'HR', who: 'Kaiserliches Heer (ohne Sold)', lead: 'Charles de Bourbon', force: 'ca. 20 000–34 000' }, { f: 'KS', who: 'Rom', lead: 'Papst Clemens VII.', force: 'ca. 5000 Verteidiger' }],
      result: 'Rom verliert die Hälfte seiner Einwohner.', folge: 'In Florenz werden die Medici sofort wieder vertrieben. Die Schweizergarde verteidigte den Papst und verlor dabei die meisten Männer – daran erinnert bis heute der 6. Mai.' },
    { id: 'tod1527', t: T(1527, 6), c: 'spaet', k: 'person', key: true, title: 'Machiavellis Tod', date: '21. Juni 1527',
      at: [11.254, 43.766], z: 10,
      text: 'Machiavelli hofft, in der neuen Republik wieder sein altes Amt zu bekommen. Doch die Republikaner sehen in ihm einen Diener der Medici. Kurz darauf stirbt er, 58 Jahre alt, und wird in der Kirche Santa Croce begraben.',
      result: 'Machiavelli stirbt arm und fast vergessen.' },
    { id: 'belagerung1530', t: T(1530, 8), c: 'spaet', k: 'belagerung', title: 'Belagerung von Florenz', date: 'Oktober 1529–August 1530',
      at: [11.255, 43.77], z: 6,
      text: 'Papst und Kaiser haben sich versöhnt; ein kaiserliches Heer soll die Medici zurück nach Florenz bringen. Die Republik verteidigt sich zehn Monate lang. Michelangelo baut die Befestigungen. Als der Feldherr Francesco Ferruccio bei Gavinana fällt, muss die Stadt aufgeben.',
      sides: [{ f: 'HR', who: 'Kaiserliches und päpstliches Heer', lead: 'Philibert von Oranien', force: 'ca. 40 000' }, { f: 'FL', who: 'Republik Florenz', lead: 'Francesco Ferruccio', force: '' }],
      result: 'Die Republik Florenz endet für immer. Ab 1532 regiert Alessandro de’ Medici als Herzog.' },
    { id: 'druck1532', t: T(1532, 1), c: 'spaet', k: 'kultur', key: true, title: '„Der Fürst“ wird gedruckt', date: '1532',
      at: [12.48, 41.905], z: 6,
      text: 'Fünf Jahre nach Machiavellis Tod erscheint „Der Fürst“ in Rom und Florenz im Druck. Das Buch wird viel gelesen und heftig bekämpft; 1559 setzt die Kirche es auf die Liste der verbotenen Bücher.',
      result: '„Machiavellistisch“ wird zum Schimpfwort für skrupellose Machtpolitik.', folge: 'Heute gilt Machiavelli als Begründer der modernen politischen Wissenschaft: Er fragte als Erster ganz nüchtern, wie Macht wirklich funktioniert. Viele lesen ihn auch als Warnung vor Tyrannen.' }
  ];

  const RULERS = [
    ['Florenz', 'Lorenzo de’ Medici', 1469, 1492, 'FL', '„der Prächtige“'],
    ['Florenz', 'Piero de’ Medici', 1492, 1494, 'FL', 'vertrieben 1494'],
    ['Florenz', 'Girolamo Savonarola', 1494, 1498, 'FL', 'Bußprediger'],
    ['Florenz', 'Piero Soderini', 1502, 1512, 'FL', 'Gonfaloniere auf Lebenszeit, Machiavellis Förderer'],
    ['Florenz', 'Niccolò Machiavelli', 1498, 1512, 'FL', 'Sekretär der Republik'],
    ['Florenz', 'Lorenzo di Piero de’ Medici', 1513, 1519, 'FL', 'Herr von Florenz, dem „Der Fürst“ gewidmet ist'],
    ['Florenz', 'Alessandro de’ Medici', 1530, 1532, 'FL', 'erster Herzog von Florenz'],
    ['Päpste', 'Sixtus IV.', 1471, 1484, 'KS', 'Papst'],
    ['Päpste', 'Alexander VI. (Borgia)', 1492, 1503, 'KS', 'Papst, Vater Cesare Borgias'],
    ['Päpste', 'Cesare Borgia', 1499, 1503, 'BO', 'Herzog der Romagna'],
    ['Päpste', 'Julius II.', 1503, 1513, 'KS', 'der „kriegerische Papst“'],
    ['Päpste', 'Leo X. (Medici)', 1513, 1521, 'KS', 'Papst'],
    ['Päpste', 'Clemens VII. (Medici)', 1523, 1534, 'KS', 'Papst'],
    ['Andere Herrscher', 'Ludovico Sforza', 1480, 1500, 'MI', 'Herzog von Mailand („il Moro“)'],
    ['Andere Herrscher', 'Ferrante I.', 1469, 1494, 'NE', 'König von Neapel'],
    ['Andere Herrscher', 'Karl VIII.', 1483, 1498, 'FR', 'König von Frankreich'],
    ['Andere Herrscher', 'Ludwig XII.', 1498, 1515, 'FR', 'König von Frankreich'],
    ['Andere Herrscher', 'Franz I.', 1515, 1532, 'FR', 'König von Frankreich'],
    ['Andere Herrscher', 'Ferdinand II. von Aragón', 1479, 1516, 'ES', 'König von Aragón und Neapel'],
    ['Andere Herrscher', 'Maximilian I.', 1493, 1519, 'HR', 'römisch-deutscher König, ab 1508 Kaiser'],
    ['Andere Herrscher', 'Karl V.', 1519, 1532, 'HR', 'Kaiser und König von Spanien']
  ];
  const RULER_GROUPS = [['Florenz', 'FL'], ['Päpste', 'KS'], ['Andere Herrscher', 'FR']];

  const OVERVIEW = {
    medici: {
      title: 'Florenz der Medici (1469–1494)',
      ursachen: ['Italien ist in viele Staaten zersplittert, die sich gegenseitig belauern.', 'In Florenz lenkt die Bankiersfamilie Medici die Republik.'],
      verlauf: ['1469: Machiavelli wird geboren, Lorenzo übernimmt die Macht.', '1478: Verschwörung der Pazzi.', '1479/80: Lorenzo verhandelt in Neapel den Frieden.', '1492: Lorenzo stirbt, Alexander VI. wird Papst.'],
      folgen: ['Das Gleichgewicht der Mächte zerbricht.'],
      merksatz: 'Lorenzo hielt Italien im Gleichgewicht – nach seinem Tod kippt die Waage.'
    },
    krieg: {
      title: 'Die Franzosen kommen (1494–1498)',
      ursachen: ['Mailand ruft Frankreich zu Hilfe.', 'Frankreich beansprucht Neapel.'],
      verlauf: ['1494: Karl VIII. zieht fast kampflos durch Italien.', '1494: Die Medici werden aus Florenz vertrieben, Pisa fällt ab.', '1495: Neapel, Heilige Liga, Fornovo.', '1497/98: Savonarola herrscht in Florenz und wird hingerichtet.'],
      folgen: ['Italien wird zum Schlachtfeld der Großmächte Frankreich und Spanien.'],
      merksatz: 'Wer einen Mächtigen ins Haus holt, wird ihn nicht mehr los.'
    },
    kanzlei: {
      title: 'Machiavelli im Dienst der Republik (1498–1512)',
      ursachen: ['Florenz ist reich, aber militärisch schwach und auf Söldner angewiesen.'],
      verlauf: ['1498: Machiavelli wird Sekretär der Republik.', '1499–1503: Ludwig XII. in Mailand, Cesare Borgia erobert die Romagna.', '1503: Cesares Sturz, Spanien gewinnt Neapel.', '1506: Machiavellis Miliz.', '1509: Agnadello und Pisa.', '1512: Ravenna und Prato – die Medici kehren zurück.'],
      folgen: ['Machiavelli verliert seine Ämter.', 'Er hat genug erlebt, um darüber zu schreiben.'],
      merksatz: 'Machiavelli lernte die Politik nicht aus Büchern, sondern an den Höfen der Mächtigen.'
    },
    exil: {
      title: 'Exil und „Der Fürst“ (1512–1520)',
      ursachen: ['Machiavelli ist arbeitslos, verdächtigt und gefoltert worden.'],
      verlauf: ['1513: Verhaftung und Amnestie.', '1513: „Der Fürst“.', '1515: Marignano.', 'ab 1513: „Discorsi“ über Republiken.'],
      folgen: ['Zwei Bücher, die das politische Denken verändern.'],
      merksatz: '„Der Fürst“ beschreibt die Macht, wie sie ist – die „Discorsi“ die Freiheit, wie sie sein könnte.'
    },
    spaet: {
      title: 'Letzte Jahre und Sacco di Roma (1520–1532)',
      ursachen: ['Kaiser Karl V. und Franz I. kämpfen um Italien.'],
      verlauf: ['1521: „Die Kunst des Krieges“.', '1525: Pavia.', '1527: Sacco di Roma, Machiavellis Tod.', '1530: Florenz fällt an die Medici.', '1532: „Der Fürst“ wird gedruckt.'],
      folgen: ['Italien steht für Jahrhunderte unter spanischer Vorherrschaft.', 'Machiavellis Bücher werden weltberühmt.'],
      merksatz: 'Machiavelli starb arm – seine Gedanken leben weiter.'
    }
  };

  const QUIZ = [
    { c: 'medici', type: 'mc', q: 'Welche Familie lenkte Florenz zur Zeit von Machiavellis Geburt?', a: ['Die Medici', 'Die Borgia', 'Die Sforza', 'Die Habsburger'], ok: 0, ev: 'geburt1469', why: 'Lorenzo de’ Medici übernahm 1469 die Führung.' },
    { c: 'medici', type: 'mc', q: 'Wo griffen die Pazzi-Verschwörer die Medici an?', a: ['Im Dom während der Messe', 'Auf einem Fest', 'Auf der Jagd', 'Im Palast des Papstes'], ok: 0, ev: 'pazzi1478', why: 'Giuliano starb, Lorenzo entkam.' },
    { c: 'medici', type: 'mc', q: 'Wie beendete Lorenzo den Krieg mit Neapel?', a: ['Er reiste allein zum König und verhandelte.', 'Er gewann eine große Schlacht.', 'Er bestach den Papst.', 'Er bat Frankreich um Hilfe.'], ok: 0, ev: 'neapel1479', why: 'Mut und Verhandlungsgeschick ersetzten ein Heer.' },
    { c: 'krieg', type: 'mc', q: 'Wer lud den französischen König 1494 nach Italien ein?', a: ['Ludovico Sforza von Mailand', 'Lorenzo de’ Medici', 'Der Papst', 'Venedig'], ok: 0, ev: 'karl1494', why: 'Später verlor Ludovico selbst sein Herzogtum an Frankreich.' },
    { c: 'krieg', type: 'where', q: 'Tippe auf die Stadt, die sich 1494 von Florenz unabhängig machte.', a: ['pisa', 'siena', 'bologna', 'prato'], ok: 0, ev: 'piero1494', why: 'Pisa blieb 15 Jahre frei.' },
    { c: 'krieg', type: 'mc', q: 'Was verbrannten Savonarolas Anhänger 1497?', a: ['Schmuck, Spiegel, Bilder und Bücher', 'Die Häuser der Medici', 'Die Fahnen Frankreichs', 'Kirchen'], ok: 0, ev: 'savonarola1497', why: 'Das nannte man das Fegefeuer der Eitelkeiten.' },
    { c: 'kanzlei', type: 'mc', q: 'Welche Aufgabe hatte Machiavelli ab 1498?', a: ['Sekretär der Republik für Krieg und Außenpolitik', 'Papst', 'Herzog von Florenz', 'Bankier der Medici'], ok: 0, ev: 'kanzler1498', why: 'Er reiste als Gesandter zu Königen und Feldherren.' },
    { c: 'kanzlei', type: 'mc', q: 'Wer war Cesare Borgia?', a: ['Der Sohn von Papst Alexander VI.', 'Der König von Frankreich', 'Ein Mönch aus Florenz', 'Der Doge von Venedig'], ok: 0, ev: 'urbino1502', why: 'Er eroberte sich in der Romagna einen eigenen Staat.' },
    { c: 'kanzlei', type: 'where', q: 'Wo stellte Cesare Borgia seinen Söldnerführern eine Falle?', a: ['senigallia', 'urbino', 'forli', 'rom'], ok: 0, ev: 'senigallia1502', why: 'Machiavelli war als Gesandter dabei.' },
    { c: 'kanzlei', type: 'mc', q: 'Was stellte Machiavelli 1506 in Florenz auf?', a: ['Eine Bürgermiliz statt Söldnern', 'Eine Kriegsflotte', 'Eine Universität', 'Eine Bank'], ok: 0, ev: 'miliz1506', why: 'Er hielt Söldner für unzuverlässig.' },
    { c: 'kanzlei', type: 'when', q: 'Wann gewann Florenz Pisa zurück?', a: ['1509', '1494', '1527', '1478'], ok: 0, ev: 'pisa1509', why: 'Durch eine Blockade, nicht durch einen Sturm.' },
    { c: 'kanzlei', type: 'mc', q: 'Warum verlor Machiavelli 1512 sein Amt?', a: ['Die Medici kehrten nach Florenz zurück.', 'Er wurde zum Papst gewählt.', 'Er zog nach Frankreich.', 'Er war krank.'], ok: 0, ev: 'prato1512', why: 'Nach der Plünderung von Prato ergab sich Florenz.' },
    { c: 'exil', type: 'mc', q: 'Wie heißt Machiavellis berühmtestes Buch?', a: ['Der Fürst (Il Principe)', 'Die Göttliche Komödie', 'Der Prinz und der Bettelknabe', 'Utopia'], ok: 0, ev: 'principe1513', why: 'Er schrieb es 1513 auf seinem Landgut.' },
    { c: 'exil', type: 'mc', q: 'Welche Staatsform lobt Machiavelli in den „Discorsi“?', a: ['Die Republik', 'Die Diktatur', 'Das Kaisertum', 'Die Theokratie'], ok: 0, ev: 'discorsi1517', why: 'Vorbild war das alte Rom.' },
    { c: 'spaet', type: 'mc', q: 'Was geschah beim Sacco di Roma 1527?', a: ['Ein kaiserliches Heer plünderte Rom.', 'Rom wurde Hauptstadt Italiens.', 'Der Papst wurde Kaiser.', 'Ein Erdbeben zerstörte Rom.'], ok: 0, ev: 'sacco1527', why: 'Die Landsknechte hatten monatelang keinen Sold bekommen.' },
    { c: 'spaet', type: 'mc', q: 'Was bedeutet das Wort „machiavellistisch“ heute?', a: ['Skrupellose Machtpolitik', 'Besonders gerecht', 'Kunstvoll gemalt', 'Sehr fromm'], ok: 0, ev: 'druck1532', why: 'Machiavellis Werk wurde oft auf diesen Teil reduziert.' }
  ];

  window.HISTORY = {
    ID: 'machiavelli', TITLE: 'Machiavelli und die Italienischen Kriege', SHORT_TITLE: 'Machiavelli', ICON: '🦊',
    SUBTITLE: '1469–1532 · Medici, Borgia, Päpste und Könige – und was Machiavelli daraus lernte', ALL_LABEL: '1469–1532',
    VIEW: [11, 43.5, 1.6], VIEW_MOBILE: [11.5, 43], YEARS: 'ad', HOLD: 1.5, MAXZOOM: 60, RULER_GROUPS,
    KINDS: { person: ['👤', 'Person'], kultur: ['📜', 'Bücher und Ideen'] },
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(1469), END: T(1533)
  };
})();
