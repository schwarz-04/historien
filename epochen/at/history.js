// Das Alte Testament auf der Karte (ca. 1850–400 v. Chr.)
// Hinweis: Die Zeit vor etwa 1000 v. Chr. lässt sich nur grob datieren. Die Jahreszahlen folgen ungefähr
// der biblischen Überlieferung und gängigen Schätzungen; sie sind als „ca.“ zu verstehen.
(function () {
  const T = (y, m = 1) => -y + (m - 1) / 12;

  const FACTIONS = {
    IS: { color: '#1d5fae', name: 'Israel', short: 'Israel', bloc: 'isr' },
    JU: { color: '#5fb0dd', name: 'Juda', short: 'Juda', bloc: 'isr' },
    KA: { color: '#b5935a', name: 'Kanaanäer', short: 'Kanaanäer' },
    PH: { color: '#e07b39', name: 'Philister', short: 'Philister' },
    NV: { color: '#a589c0', name: 'Nachbarvölker (Moab, Ammon, Edom)', short: 'Moab, Ammon, Edom' },
    AR: { color: '#7f9a3b', name: 'Aramäer', short: 'Aramäer' },
    PO: { color: '#2f8f8f', name: 'Phöniker', short: 'Phöniker' },
    AE: { color: '#d9a521', name: 'Ägypten', short: 'Ägypten' },
    HE: { color: '#8c6d46', name: 'Hethiter', short: 'Hethiter' },
    AS: { color: '#b52a22', name: 'Assyrer', short: 'Assyrer' },
    BA: { color: '#a3477f', name: 'Babylonier', short: 'Babylonier' },
    ME: { color: '#556b8a', name: 'Meder', short: 'Meder' },
    PE: { color: '#6b3fa0', name: 'Perser', short: 'Perser' },
    N:  { color: '#cfc4a6', name: 'Andere Staaten', short: 'Andere' }
  };

  const PHASES = [
    { id: 'erzvaeter', name: 'Erzväter', short: 'Erzväter', from: T(1850), to: T(1650), color: '#a8742a', view: [39, 33.5, 1.0],
      legend: { KA: 'Kanaanäische Stadtstaaten', AE: 'Ägypten', BA: 'Babylonien (König Hammurabi)', AS: 'Assur', HE: 'Hethiter', N: 'Andere Staaten (z. B. Mari, Elam)' } },
    { id: 'aegypten', name: 'Ägypten und Auszug', short: 'Ägypten', from: T(1650), to: T(1200), color: '#d9a521', view: [33.5, 30.5, 1.4],
      legend: { AE: 'Ägypten (Reich der Pharaonen)', KA: 'Kanaanäer (ca. 1650–1550 als „Hyksos“ auch in Unterägypten)', HE: 'Hethiter', AS: 'Assyrer', BA: 'Babylonien',
        NV: 'Moab, Ammon und Edom', N: 'Andere Staaten (z. B. Mitanni, Elam)' } },
    { id: 'richter', name: 'Richterzeit', short: 'Richter', from: T(1200), to: T(1020), color: '#7f9a3b', view: [35.3, 32.0, 4.5],
      legend: { IS: 'Die Stämme Israels', KA: 'Kanaanäer', PH: 'Philister', NV: 'Moab, Ammon und Edom', PO: 'Phöniker', AR: 'Aramäer', AE: 'Ägypten', AS: 'Assyrer', N: 'Andere Staaten' } },
    { id: 'koenigreich', name: 'Königreich', short: 'Königreich', from: T(1020), to: T(926), color: '#1d5fae', view: [35.5, 32.2, 3.2],
      legend: { IS: 'Königreich Israel (Saul, David, Salomo)', PH: 'Philister', NV: 'Moab, Ammon und Edom', PO: 'Phöniker (Tyros, Sidon)', AR: 'Aramäer', AE: 'Ägypten', AS: 'Assyrer', N: 'Andere Staaten' } },
    { id: 'getrennt', name: 'Israel und Juda', short: 'Israel/Juda', from: T(926), to: T(587, 7), color: '#5fb0dd', view: [38, 33.5, 1.6],
      legend: { IS: 'Nordreich Israel (Hauptstadt Samaria, bis 722)', JU: 'Südreich Juda (Hauptstadt Jerusalem)', PH: 'Philister', NV: 'Moab, Ammon und Edom', PO: 'Phöniker', AR: 'Aramäer (Damaskus)',
        AE: 'Ägypten', AS: 'Assyrer', BA: 'Babylonier', ME: 'Meder', PE: 'Perser', N: 'Andere Staaten' } },
    { id: 'exil', name: 'Exil und Rückkehr', short: 'Exil', from: T(587, 7), to: T(400, 13), color: '#6b3fa0', view: [41, 32.5, 1.1],
      legend: { BA: 'Neubabylonisches Reich (Nebukadnezar)', PE: 'Perserreich (mit der Provinz Juda)', ME: 'Meder', AE: 'Ägypten', NV: 'Moab, Ammon und Edom', N: 'Andere Staaten' } }
  ];

  // ---------- Regionen ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const PERS = [T(539, 10), 'PE'];
  set('juda', [[T(1850), 'KA'], [T(1200), 'IS'], [T(926), 'JU'], [T(587, 7), 'BA'], PERS]);
  set('samaria', [[T(1850), 'KA'], [T(1200), 'IS'], [T(722), 'AS'], [T(609), 'AE'], [T(605), 'BA'], PERS]);
  set('galilaea peraea basan dekapolis', [[T(1850), 'KA'], [T(1200), 'IS'], [T(732), 'AS'], [T(609), 'AE'], [T(605), 'BA'], PERS]);
  set('scharon', [[T(1850), 'KA'], [T(1175), 'PH'], [T(1000), 'IS'], [T(732), 'AS'], [T(609), 'AE'], [T(605), 'BA'], PERS]);
  set('philistaea', [[T(1850), 'KA'], [T(1175), 'PH'], [T(734), 'AS'], [T(604), 'BA'], PERS]);
  set('negev', [[T(1850), '-'], [T(1200), 'IS'], [T(926), 'JU'], [T(587, 7), 'BA'], PERS]);
  set('ammon moab', [[T(1850), '-'], [T(1250), 'NV'], [T(990), 'IS'], [T(926), 'NV'], [T(582), 'BA'], PERS]);
  set('edom', [[T(1850), '-'], [T(1250), 'NV'], [T(990), 'IS'], [T(845), 'NV'], [T(552), 'BA'], PERS]);
  set('phoenikien', [[T(1850), 'KA'], [T(1200), 'PO'], [T(677), 'AS'], [T(626), 'PO'], [T(573), 'BA'], PERS]);
  set('ituraea', [[T(1850), 'KA'], [T(1100), 'AR'], [T(732), 'AS'], [T(605), 'BA'], PERS]);
  set('damaskus', [[T(1850), 'KA'], [T(1100), 'AR'], [T(990), 'IS'], [T(950), 'AR'], [T(732, 6), 'AS'], [T(605), 'BA'], PERS]);
  set('hamath syrien_kueste nordsyrien', [[T(1850), 'N'], [T(1350), 'HE'], [T(1180), 'AR'], [T(740), 'AS'], [T(605), 'BA'], PERS]);
  set('hatti galatien kappadokien lykaonien kilikien pisidien phrygien', [[T(1850), '-'], [T(1650), 'HE'], [T(1180), '-'], [T(547), 'PE']]);
  set('lydien troas karien lykien pamphylien bithynien paphlagonien pontus', [[T(1850), '-'], [T(546), 'PE']]);
  set('kommagene', [[T(1850), '-'], [T(1350), 'HE'], [T(1180), 'AR'], [T(708), 'AS'], [T(605), 'BA'], PERS]);
  set('zypern', [[T(1850), '-'], [T(709), 'AS'], [T(650), '-'], [T(570), 'AE'], [T(526), 'PE']]);
  set('aegypten_unter', [[T(1850), 'AE'], [T(1650), 'KA'], [T(1550), 'AE'], [T(671), 'AS'], [T(655), 'AE'], [T(525, 5), 'PE'], [T(404), 'AE']]);
  set('aegypten_ober', [[T(1850), 'AE'], [T(671), 'AS'], [T(655), 'AE'], [T(525, 5), 'PE'], [T(404), 'AE']]);
  set('nubien', [[T(1850), '-'], [T(1500), 'AE'], [T(1070), '-']]);
  set('obermesopotamien', [[T(1850), 'N'], [T(1300), 'AS'], [T(609), 'BA'], PERS]);
  set('assyrien', [[T(1850), 'AS'], [T(612, 8), 'ME'], [T(550, 6), 'PE']]);
  set('mittlerer_euphrat', [[T(1850), 'N'], [T(1761), 'BA'], [T(1595), 'N'], [T(1250), 'AS'], [T(609), 'BA'], PERS]);
  set('babylonien sumer', [[T(1850), 'BA'], [T(729), 'AS'], [T(626), 'BA'], PERS]);
  set('elam', [[T(1850), 'N'], [T(646), 'AS'], [T(612), 'N'], PERS]);
  set('medien atropatene', [[T(1850), '-'], [T(700), 'ME'], [T(550, 6), 'PE']]);
  set('armenien', [[T(1850), '-'], [T(850), 'N'], [T(590), 'ME'], [T(550, 6), 'PE']]);
  set('persis', [[T(1850), 'N'], [T(600), 'PE']]);
  set('karmanien parthien wueste_iran', [[T(1850), '-'], [T(540), 'PE']]);
  set('karakum', [[T(1850), '-']]);
  set('sinai ostwueste marmarica sahara libyen arabien oman syrische_wueste kaukasien skythen sarmaten', [[T(1850), '-']]);
  set('kreta kykladen rhodos ostaegaeis nordaegaeis thrakien makedonien attika boiotien mittelgriechenland euboia peloponnes sparta thessalien moesien dakien kyrenaika', [[T(1850), '-']]);

  const LABELS = [
    [35.15, 31.55, 'Juda', 'region', 4],
    [35.25, 32.25, 'Samaria', 'region', 5],
    [35.38, 32.85, 'Galiläa', 'region', 5],
    [34.55, 31.45, 'Philister', 'region', 4.5],
    [35.95, 31.95, 'Ammon', 'region', 5],
    [35.85, 31.35, 'Moab', 'region', 5],
    [35.55, 30.45, 'Edom', 'region', 4],
    [35.55, 33.6, 'Phönikien', 'region', 3.4],
    [36.5, 33.3, 'Aram', 'region', 3.2],
    [34.8, 30.7, 'Negev', 'region', 4.5],
    [35.75, 32.15, 'Gilead', 'region', 5.5],
    [35.3, 32.1, 'KANAAN', 'people', 1.6],
    [33.9, 29.3, 'Sinai', 'region', 1.8],
    [31.0, 27.5, 'ÄGYPTEN', 'people', 0.6],
    [31.2, 30.6, 'Goschen', 'region', 4],
    [43.5, 36.0, 'ASSYRIEN', 'people', 0.8],
    [44.6, 32.0, 'BABYLONIEN', 'people', 0.8],
    [48.6, 31.5, 'Elam', 'region', 1.2],
    [48.6, 35.2, 'MEDIEN', 'people', 0.9],
    [52.5, 29.2, 'PERSIS', 'people', 0.9],
    [34.6, 39.6, 'HETHITER (HATTI)', 'people', 0.8],
    [43.6, 39.4, 'Urartu / Armenien', 'region', 1.2],
    [39.8, 36.6, 'Mesopotamien', 'region', 1.4],
    [40.0, 28.5, 'ARABISCHE WÜSTE', 'people', 0.8],
    [38.5, 33.5, 'Syrische Wüste', 'region', 1.4],
    [29.5, 34.0, 'Mittelmeer', 'sea', 0],
    [35.5, 31.45, 'Totes Meer', 'sea', 7],
    [35.6, 32.82, 'See Gennesaret', 'sea', 8],
    [50.5, 27.5, 'Persischer Golf', 'sea', 0.6],
    [36.0, 26.0, 'Rotes Meer', 'sea', 0.6]
  ];

  const PLACES = [
    ['ur', 46.10, 30.96, 'Ur', 1, 'Heimatstadt Abrahams'],
    ['haran', 39.03, 36.86, 'Haran', 2, ''],
    ['mari', 40.89, 34.55, 'Mari', 3, ''],
    ['sichem', 35.28, 32.21, 'Sichem', 2, ''],
    ['bethel', 35.22, 31.93, 'Bet-El', 3, ''],
    ['hebron', 35.10, 31.53, 'Hebron', 2, 'Grab der Erzväter (Machpela)'],
    ['beerscheba', 34.80, 31.25, 'Beerscheba', 3, ''],
    ['jerusalem', 35.21, 31.78, 'Jerusalem', 1, 'Stadt Davids, Ort des Tempels'],
    ['bethlehem', 35.20, 31.70, 'Betlehem', 3, 'Heimat Davids'],
    ['jericho', 35.44, 31.87, 'Jericho', 2, ''],
    ['schilo', 35.29, 32.06, 'Schilo', 3, 'Hier stand die Bundeslade'],
    ['samaria', 35.19, 32.28, 'Samaria', 2, 'Hauptstadt des Nordreichs'],
    ['megiddo', 35.18, 32.58, 'Megiddo', 3, ''],
    ['hazor', 35.57, 33.02, 'Hazor', 3, ''],
    ['dan', 35.65, 33.25, 'Dan', 3, ''],
    ['karmel', 35.00, 32.73, 'Karmel', 3, 'Gebirge am Meer'],
    ['lachisch', 34.85, 31.56, 'Lachisch', 3, ''],
    ['gaza', 34.45, 31.50, 'Gaza', 3, ''],
    ['aschdod', 34.66, 31.80, 'Aschdod', 3, ''],
    ['gat', 34.85, 31.70, 'Gat', 3, 'Heimat Goliats'],
    ['nebo', 35.73, 31.77, 'Berg Nebo', 3, ''],
    ['kadeschbarnea', 34.43, 30.65, 'Kadesch-Barnea', 3, ''],
    ['sinai', 33.97, 28.54, 'Berg Sinai (traditionell)', 2, ''],
    ['pirameses', 31.83, 30.80, 'Pi-Ramesse', 3, 'Stadt Ramses’ II.'],
    ['memphis', 31.25, 29.85, 'Memphis', 2, ''],
    ['theben', 32.65, 25.70, 'Theben', 2, 'Hauptstadt Ägyptens im Neuen Reich'],
    ['tyros', 35.20, 33.27, 'Tyros', 2, ''],
    ['sidon', 35.37, 33.56, 'Sidon', 3, ''],
    ['damaskus', 36.30, 33.51, 'Damaskus', 2, ''],
    ['kadesch', 36.52, 34.56, 'Kadesch', 3, 'am Orontes'],
    ['karkar', 36.35, 35.75, 'Karkar', 3, ''],
    ['ribla', 36.55, 34.45, 'Ribla', 3, ''],
    ['karkemisch', 38.00, 36.83, 'Karkemisch', 3, ''],
    ['hattusa', 34.62, 40.02, 'Hattusa', 2, 'Hauptstadt der Hethiter'],
    ['ninive', 43.15, 36.36, 'Ninive', 1, 'Hauptstadt Assyriens'],
    ['assur', 43.26, 35.46, 'Assur', 3, ''],
    ['babylon', 44.42, 32.54, 'Babylon', 1, ''],
    ['nippur', 45.23, 32.13, 'Nippur', 3, 'Am Kanal Kebar lebte Ezechiel'],
    ['susa', 48.25, 32.19, 'Susa', 2, 'Residenz der Perserkönige'],
    ['ekbatana', 48.52, 34.80, 'Ekbatana', 3, ''],
    ['persepolis', 52.89, 29.93, 'Persepolis', 3, '']
  ];

  const ROUTES = {
    abraham: { f: 'KA', pts: [[46.1, 30.96], [44.42, 32.54], [42.0, 34.2], [40.89, 34.55], [40.0, 36.0], [39.03, 36.86], [37.5, 36.4], [36.3, 33.51], [35.6, 32.7], [35.28, 32.21], [35.22, 31.93], [35.10, 31.53]] },
    josef: { f: 'KA', pts: [[35.2, 32.4], [34.9, 31.9], [34.45, 31.5], [33.5, 31.1], [32.55, 31.04], [31.83, 30.8]] },
    exodus: { f: 'IS', pts: [[31.83, 30.8], [32.1, 30.55], [32.45, 30.35], [32.8, 29.9], [33.2, 29.1], [33.97, 28.54], [34.3, 29.5], [34.43, 30.65], [35.0, 30.0], [35.6, 29.9], [36.1, 30.6], [36.1, 31.3], [35.73, 31.77]] },
    landnahme: { f: 'IS', pts: [[35.73, 31.77], [35.55, 31.82], [35.44, 31.87], [35.26, 31.92], [35.28, 32.21], [35.57, 33.02]] },
    assur722: { f: 'AS', pts: [[43.15, 36.36], [41.0, 36.8], [38.0, 36.83], [36.75, 35.13], [36.3, 33.51], [35.6, 32.9], [35.19, 32.28]] },
    deportation722: { f: 'AS', pts: [[35.19, 32.28], [36.3, 33.51], [37.2, 35.5], [39.03, 36.86], [41.5, 36.7], [43.15, 36.36], [46.0, 35.5], [48.52, 34.8]] },
    sanherib701: { f: 'AS', pts: [[43.15, 36.36], [40.0, 36.5], [38.0, 36.83], [36.5, 35.5], [35.6, 34.1], [35.2, 33.27], [34.9, 32.3], [34.85, 31.56], [35.21, 31.78]] },
    babel587: { f: 'BA', pts: [[44.42, 32.54], [41.5, 34.5], [39.5, 36.0], [38.0, 36.83], [36.55, 34.45], [36.3, 33.51], [35.6, 32.6], [35.21, 31.78]] },
    exil587: { f: 'BA', pts: [[35.21, 31.78], [36.3, 33.51], [36.55, 34.45], [37.5, 36.0], [38.0, 36.83], [40.0, 35.8], [41.5, 34.6], [43.0, 33.6], [44.42, 32.54]] },
    rueckkehr538: { f: 'PE', pts: [[44.42, 32.54], [43.0, 33.6], [41.5, 34.6], [40.0, 35.5], [38.0, 36.4], [36.75, 35.13], [36.3, 33.51], [35.7, 32.6], [35.21, 31.78]] },
    jona: { f: 'IS', sea: true, pts: [[34.75, 32.05], [33.0, 33.0], [30.0, 34.2]] }
  };

  const EVENTS = [
    // ===== Erzväter =====
    { id: 'abraham1850', t: T(1850), c: 'erzvaeter', k: 'reise', key: true, title: 'Abraham bricht auf', date: 'ca. 1850 v. Chr. (unsicher)',
      at: [46.10, 30.96], z: 1.2, route: 'abraham',
      text: 'Die Bibel erzählt: Gott ruft Abram (später Abraham), seine Heimat zu verlassen, und verspricht ihm ein neues Land und unzählige Nachkommen. Mit seiner Frau Sara, seinem Neffen Lot und seinen Herden zieht er von Ur in Mesopotamien nach Haran und weiter nach Kanaan. Wann Abraham lebte, kann niemand genau sagen; oft wird die Zeit zwischen 1900 und 1700 v. Chr. genannt.',
      result: 'Abraham gilt als Stammvater von Juden, Christen und Muslimen.' },
    { id: 'kanaan1840', t: T(1840), c: 'erzvaeter', k: 'religion', key: true, title: 'Abraham in Kanaan', date: 'ca. 1840 v. Chr. (unsicher)',
      at: [35.10, 31.53], z: 5,
      text: 'In Sichem und Bet-El baut Abraham Altäre. Er lebt als Hirte mit Zelten bei Hebron unter den Eichen von Mamre. Im Alter bekommen Abraham und Sara endlich den versprochenen Sohn Isaak. Später kauft Abraham bei Hebron die Höhle Machpela als Familiengrab.',
      result: 'Kanaan wird das „Land der Verheißung“.' },
    { id: 'hammurabi1760', t: T(1760), c: 'erzvaeter', k: 'reform', title: 'Hammurabi von Babylon', date: 'ca. 1792–1750 v. Chr.',
      at: [44.42, 32.54], z: 2,
      text: 'In dieser Zeit herrscht in Babylon König Hammurabi. Er erobert ganz Mesopotamien, auch die Stadt Mari. Berühmt ist seine Gesetzessammlung, eingemeißelt in eine schwarze Steinsäule. Sie zeigt, wie die Welt aussah, aus der Abraham der Erzählung nach stammte.',
      result: 'Ein Beispiel für frühes geschriebenes Recht, älter als die Zehn Gebote.' },
    { id: 'jakob1750', t: T(1750), c: 'erzvaeter', k: 'religion', title: 'Jakob wird Israel', date: 'ca. 1750 v. Chr. (unsicher)',
      at: [35.22, 31.93], z: 5,
      text: 'Isaaks Sohn Jakob erschleicht sich den Segen seines Vaters und flieht vor seinem Bruder Esau nach Haran. In Bet-El träumt er von einer Leiter, die bis in den Himmel reicht. Nach vielen Jahren kehrt er zurück und erhält den Namen „Israel“. Seine zwölf Söhne werden die Stammväter der zwölf Stämme Israels.',
      result: 'Das Volk Israel hat seinen Namen von Jakob.' },
    { id: 'josef1700', t: T(1700), c: 'erzvaeter', k: 'reise', key: true, title: 'Josef in Ägypten', date: 'ca. 1700 v. Chr. (unsicher)',
      at: [31.83, 30.80], z: 3.4, route: 'josef',
      text: 'Josef ist Jakobs Lieblingssohn. Seine eifersüchtigen Brüder verkaufen ihn an Händler, die ihn nach Ägypten bringen. Dort deutet er die Träume des Pharaos von sieben fetten und sieben mageren Kühen und wird ein mächtiger Verwalter. Als eine Hungersnot kommt, zieht die ganze Familie Jakobs nach Ägypten ins Land Goschen.',
      result: 'Die Israeliten leben in Ägypten.', folge: 'Zu dieser Zeit herrschten tatsächlich Fremde aus Kanaan über Unterägypten, die Hyksos.' },
    // ===== Ägypten und Auszug =====
    { id: 'hyksos1550', t: T(1550), c: 'aegypten', k: 'land', title: 'Ägypten wird zum Großreich', date: 'ca. 1550–1450 v. Chr.',
      at: [32.65, 25.70], z: 1.6,
      text: 'Fürsten aus Theben vertreiben die Hyksos aus Unterägypten. Es beginnt das Neue Reich. Pharao Thutmosis III. siegt um 1457 v. Chr. bei Megiddo und beherrscht danach ganz Kanaan. Die Städte Kanaans müssen Ägypten Abgaben zahlen.',
      result: 'Kanaan steht unter ägyptischer Oberherrschaft.' },
    { id: 'unterdrueckung1290', t: T(1290), c: 'aegypten', k: 'religion', key: true, title: 'Unterdrückung und die Geburt des Mose', date: 'ca. 13. Jh. v. Chr. (unsicher)',
      at: [31.83, 30.80], z: 4,
      text: 'Die Bibel erzählt: Ein neuer Pharao lässt die Israeliten Zwangsarbeit leisten und Ziegel für Vorratsstädte formen, darunter eine Stadt namens Ramses. Er befiehlt, alle neugeborenen Jungen zu töten. Die Mutter des Mose versteckt ihr Kind in einem Körbchen am Nil, wo es eine Tochter des Pharaos findet und aufzieht.',
      result: 'Mose wächst am Hof des Pharaos auf.', folge: 'Viele Forscher verbinden die Erzählung mit der Zeit Ramses’ II. (1279–1213 v. Chr.), der die Stadt Pi-Ramesse bauen ließ.' },
    { id: 'kadesch1274', t: T(1274), c: 'aegypten', k: 'land', title: 'Schlacht bei Kadesch', date: '1274 v. Chr.',
      at: [36.52, 34.56], z: 3,
      text: 'Ramses II. kämpft am Fluss Orontes gegen die Hethiter um Syrien. Beide Seiten feiern sich als Sieger. Später schließen Ägypter und Hethiter einen Friedensvertrag, einen der ältesten der Welt. Eine Kopie hängt heute bei den Vereinten Nationen in New York.',
      sides: [{ f: 'AE', who: 'Ägypter', lead: 'Ramses II.', force: 'ca. 20 000' }, { f: 'HE', who: 'Hethiter', lead: 'Muwatalli II.', force: 'ca. 30 000 bis 40 000, viele Streitwagen' }],
      result: 'Unentschieden. Kanaan bleibt ägyptisch.' },
    { id: 'exodus1250', t: T(1250), c: 'aegypten', k: 'reise', key: true, title: 'Der Auszug aus Ägypten', date: 'ca. 1250 v. Chr. (unsicher)',
      at: [32.45, 30.35], z: 2.6, route: 'exodus',
      text: 'Gott spricht zu Mose aus einem brennenden Dornbusch und schickt ihn zum Pharao: „Lass mein Volk ziehen!“ Erst nach zehn Plagen lässt der Pharao die Israeliten gehen. Am Schilfmeer teilt sich das Wasser, das Volk zieht hindurch; die ägyptischen Verfolger ertrinken. Juden feiern dieses Ereignis bis heute am Pessach-Fest.',
      result: 'Das Volk Israel ist frei.', folge: 'Ägyptische Quellen berichten nicht von einem Auszug. Wie, wann und mit wie vielen Menschen er geschah, ist unter Forschern umstritten.' },
    { id: 'sinai1250', t: T(1249), c: 'aegypten', k: 'religion', key: true, title: 'Die Zehn Gebote am Sinai', date: 'ca. 1250 v. Chr. (unsicher)',
      at: [33.97, 28.54], z: 4,
      text: 'Am Berg Sinai schließt Gott einen Bund mit seinem Volk. Mose erhält die Zehn Gebote auf zwei Steintafeln, die in einer Truhe, der Bundeslade, aufbewahrt werden. Weil das Volk ein goldenes Kalb anbetet, zerbricht Mose die ersten Tafeln. Wo der Sinai genau lag, weiß niemand; der traditionelle Ort liegt im Süden der Halbinsel.',
      result: 'Die Zehn Gebote werden die Grundlage des Glaubens Israels.' },
    { id: 'wueste1210', t: T(1210), c: 'aegypten', k: 'reise', title: '40 Jahre in der Wüste', date: 'ca. 1250–1210 v. Chr. (unsicher)',
      at: [34.43, 30.65], z: 4,
      text: 'Das Volk zieht 40 Jahre durch die Wüste und lebt nach der Erzählung vom Manna, das jeden Morgen vom Himmel fällt. Von Kadesch-Barnea aus werden Kundschafter nach Kanaan geschickt. Am Ende steht Mose auf dem Berg Nebo, schaut ins verheißene Land und stirbt, ohne es zu betreten.',
      result: 'Josua wird der neue Anführer.' },
    { id: 'merenptah1208', t: T(1208), c: 'aegypten', k: 'kultur', title: 'Die erste Erwähnung Israels', date: 'ca. 1208 v. Chr.',
      at: [32.65, 25.70], z: 2,
      text: 'Pharao Merenptah, der Sohn Ramses’ II., lässt in Theben eine Siegessäule aufstellen. Darauf steht unter den besiegten Völkern Kanaans auch der Name „Israel“. Es ist die älteste bekannte Erwähnung Israels außerhalb der Bibel.',
      result: 'Um 1200 v. Chr. gibt es in Kanaan eine Gruppe namens Israel.' },
    // ===== Richterzeit =====
    { id: 'jericho1200', t: T(1200), c: 'richter', k: 'belagerung', key: true, title: 'Josua und die Mauern von Jericho', date: 'ca. 1200 v. Chr. (unsicher)',
      at: [35.44, 31.87], z: 6, route: 'landnahme',
      text: 'Die Israeliten überqueren den Jordan. Nach der Bibel ziehen sie sieben Tage lang um die Stadt Jericho, die Priester blasen Posaunen, und die Mauern stürzen ein. Danach wird das Land unter den zwölf Stämmen verteilt. Ausgrabungen zeigen eher, dass Israel langsam aus vielen kleinen Dörfern im Bergland entstand.',
      result: 'Die Stämme Israels siedeln in Kanaan.' },
    { id: 'philister1175', t: T(1175), c: 'richter', k: 'feldzug', key: true, title: 'Die Philister kommen', date: 'ca. 1177 v. Chr.',
      at: [34.55, 31.6], z: 5,
      text: 'Um 1200 v. Chr. brechen im östlichen Mittelmeer viele Reiche zusammen, auch das der Hethiter. Fremde „Seevölker“ greifen Ägypten an und werden von Ramses III. abgewehrt. Eines dieser Völker, die Philister, siedelt an der Küste Kanaans in fünf Städten. Nach ihnen ist der Name „Palästina“ gebildet.',
      result: 'Die Philister werden die gefährlichsten Feinde Israels.' },
    { id: 'debora1150', t: T(1150), c: 'richter', k: 'land', title: 'Die Richterin Debora', date: 'ca. 1150 v. Chr. (unsicher)',
      at: [35.4, 32.65], z: 6,
      text: 'In der Richterzeit hat Israel keinen König. In Notzeiten führen „Richter“ das Volk. Die Prophetin Debora ruft die Stämme gegen einen kanaanäischen König mit 900 eisernen Streitwagen zusammen. Ein Gewitter lässt den Bach Kischon anschwellen, und die Wagen bleiben im Schlamm stecken.',
      result: 'Sieg der Stämme Israels in der Jesreel-Ebene.' },
    { id: 'gideon1100', t: T(1100), c: 'richter', k: 'land', title: 'Gideon und die 300', date: 'ca. 1100 v. Chr. (unsicher)',
      at: [35.35, 32.55], z: 6,
      text: 'Die Midianiter, Kamelnomaden aus der Wüste, plündern jedes Jahr die Ernte. Gideon schickt die meisten seiner Kämpfer heim und greift nur mit 300 Männern nachts an. Mit Fackeln in Krügen und Hörnern verbreiten sie solchen Lärm, dass die Feinde in Panik fliehen.',
      result: 'Israel ist für eine Zeit sicher.' },
    { id: 'simson1080', t: T(1080), c: 'richter', k: 'politik', title: 'Simson gegen die Philister', date: 'ca. 1080 v. Chr. (unsicher)',
      at: [34.95, 31.75], z: 6,
      text: 'Simson ist unglaublich stark, solange er seine Haare nicht schneidet. Er kämpft allein gegen die Philister. Delila verrät sein Geheimnis, und die Philister nehmen ihn gefangen und blenden ihn. Im Tempel von Gaza bringt er mit letzter Kraft die Säulen zum Einsturz.',
      result: 'Die Philister bleiben überlegen.' },
    { id: 'samuel1050', t: T(1050), c: 'richter', k: 'land', key: true, title: 'Die Bundeslade wird geraubt', date: 'ca. 1050 v. Chr.',
      at: [35.29, 32.06], z: 6,
      text: 'Die Philister besiegen Israel bei Eben-Eser und erbeuten sogar die Bundeslade. Das Heiligtum in Schilo wird zerstört. Der Prophet Samuel führt das Volk. Doch die Israeliten wollen einen König haben, „wie alle Völker“.',
      result: 'Samuel salbt Saul zum ersten König.' },
    // ===== Königreich =====
    { id: 'saul1020', t: T(1020), c: 'koenigreich', k: 'politik', key: true, title: 'Saul, der erste König', date: 'ca. 1020 v. Chr.',
      at: [35.23, 31.82], z: 6,
      text: 'Saul aus dem Stamm Benjamin, ein großer und mutiger Mann, wird König. Er kämpft gegen Ammoniter und Philister. Doch er gehorcht Gott nicht mehr und wird schwermütig. Der junge Hirte David spielt ihm auf der Harfe vor. Saul fällt in der Schlacht am Gebirge Gilboa gegen die Philister.',
      result: 'Das Königtum in Israel beginnt.' },
    { id: 'goliat1015', t: T(1015), c: 'koenigreich', k: 'land', title: 'David und Goliat', date: 'ca. 1015 v. Chr. (unsicher)',
      at: [34.98, 31.69], z: 7,
      text: 'Im Tal Ela stehen sich Israeliten und Philister gegenüber. Der riesige Philister Goliat aus Gat fordert die Israeliten zum Zweikampf heraus. Der junge David tritt ohne Rüstung an und trifft ihn mit einem Stein aus seiner Schleuder an der Stirn.',
      result: 'David wird berühmt.', folge: 'Ein „Kampf David gegen Goliat“ steht heute für einen Kampf des Kleinen gegen den Großen.' },
    { id: 'david1000', t: T(1000), c: 'koenigreich', k: 'gruendung', key: true, title: 'David macht Jerusalem zur Hauptstadt', date: 'ca. 1000 v. Chr.',
      at: [35.21, 31.78], z: 6,
      text: 'David wird zuerst in Hebron König von Juda, dann König über ganz Israel. Er erobert die Stadt Jerusalem und macht sie zu seiner Hauptstadt, der „Stadt Davids“. Er holt die Bundeslade dorthin. David besiegt die Philister und herrscht über Moab, Ammon, Edom und Damaskus.',
      result: 'Jerusalem wird der Mittelpunkt Israels.', folge: 'Eine Inschrift aus Tel Dan aus dem 9. Jh. v. Chr. nennt das „Haus Davids“. Es ist der älteste Beleg für David außerhalb der Bibel.' },
    { id: 'salomo960', t: T(960), c: 'koenigreich', k: 'kultur', key: true, title: 'Salomo baut den Tempel', date: 'ca. 965–926 v. Chr.',
      at: [35.235, 31.778], z: 7,
      text: 'Davids Sohn Salomo ist berühmt für seine Weisheit. Mit Zedernholz und Handwerkern aus Tyros lässt er in Jerusalem einen prächtigen Tempel für Gott bauen; im Innersten steht die Bundeslade. Salomo treibt Handel bis nach Arabien. Die Königin von Saba besucht ihn. Die Untertanen klagen aber über hohe Steuern und Zwangsarbeit.',
      result: 'Der Tempel wird das Heiligtum Israels.' },
    // ===== Israel und Juda =====
    { id: 'teilung926', t: T(926), c: 'getrennt', k: 'politik', key: true, title: 'Das Reich zerbricht', date: '926 v. Chr.',
      at: [35.25, 32.05], z: 4.5,
      text: 'Nach Salomos Tod will sein Sohn Rehabeam die Steuern noch erhöhen. Die zehn Nordstämme sagen sich los und machen Jerobeam zum König. Es gibt nun zwei Reiche: Israel im Norden, später mit der Hauptstadt Samaria, und Juda im Süden mit Jerusalem.',
      result: 'Zwei getrennte Königreiche: Israel und Juda.' },
    { id: 'elija860', t: T(860), c: 'getrennt', k: 'religion', title: 'Elija auf dem Karmel', date: 'ca. 860 v. Chr.',
      at: [35.00, 32.73], z: 6,
      text: 'König Ahab von Israel und seine Frau Isebel aus Sidon fördern den Gott Baal. Der Prophet Elija fordert die Baalspriester auf dem Berg Karmel heraus: Welcher Gott schickt Feuer auf das Opfer? Nach der Erzählung antwortet nur der Gott Israels.',
      result: 'Elija wird zum Vorbild der Propheten.' },
    { id: 'karkar853', t: T(853), c: 'getrennt', k: 'land', title: 'Schlacht bei Karkar', date: '853 v. Chr.',
      at: [36.35, 35.75], z: 3,
      text: 'Die Assyrer drängen nach Westen. Bei Karkar am Orontes stellen sich ihnen zwölf Könige entgegen, darunter Ahab von Israel mit 2000 Streitwagen. Wir wissen das aus einer Inschrift des assyrischen Königs Salmanassar III. Ahab ist damit der erste König Israels, der in fremden Quellen erwähnt wird.',
      sides: [{ f: 'AS', who: 'Assyrer', lead: 'Salmanassar III.', force: 'unbekannt' }, { f: 'IS', who: 'Bündnis von zwölf Königen (u. a. Damaskus, Hamat, Israel)', lead: 'u. a. Ahab', force: 'nach assyrischer Inschrift über 60 000, darunter 2000 Streitwagen Ahabs' }],
      result: 'Die Assyrer werden vorerst aufgehalten.' },
    { id: 'samaria722', t: T(722), c: 'getrennt', k: 'brand', key: true, title: 'Das Nordreich Israel geht unter', date: '722 v. Chr.',
      at: [35.19, 32.28], z: 2.4, route: ['assur722', 'deportation722'],
      text: 'Die Propheten Amos und Hosea hatten Israel gewarnt. Die Assyrer erobern nach drei Jahren Belagerung Samaria. Zehntausende Israeliten werden nach Assyrien und Medien verschleppt, fremde Siedler werden im Land angesiedelt. Aus ihnen und den Zurückgebliebenen werden später die Samaritaner.',
      result: 'Das Nordreich Israel hört auf zu bestehen.', folge: 'Die „zehn verlorenen Stämme“ verschwinden aus der Geschichte. Nur Juda bleibt übrig.' },
    { id: 'sanherib701', t: T(701), c: 'getrennt', k: 'belagerung', key: true, title: 'Sanherib belagert Jerusalem', date: '701 v. Chr.',
      at: [35.21, 31.78], z: 3.2, route: 'sanherib701',
      text: 'König Hiskija von Juda verweigert den Assyrern die Abgaben. Er lässt einen Tunnel durch den Fels graben, um die Wasserversorgung Jerusalems zu sichern; man kann ihn heute noch durchwaten. Der Assyrerkönig Sanherib erobert die Festung Lachisch und belagert Jerusalem, zieht aber wieder ab. In seinem Palast in Ninive ließ er die Eroberung von Lachisch auf Steinreliefs darstellen.',
      result: 'Jerusalem bleibt verschont, Juda muss aber hohe Abgaben zahlen.' },
    { id: 'josia622', t: T(622), c: 'getrennt', k: 'religion', title: 'König Josias Reform', date: '622 v. Chr.',
      at: [35.21, 31.78], z: 6,
      text: 'Bei Arbeiten im Tempel wird ein altes „Gesetzbuch“ gefunden. König Josia lässt es vorlesen und schafft alle fremden Kulte ab. Nur noch im Tempel von Jerusalem soll Gott verehrt werden. Josia fällt 609 v. Chr. bei Megiddo im Kampf gegen den Pharao Necho.',
      result: 'Jerusalem wird das einzige Heiligtum Judas.' },
    { id: 'ninive612', t: T(612, 8), c: 'getrennt', k: 'brand', title: 'Ninive fällt', date: '612 v. Chr.',
      at: [43.15, 36.36], z: 3,
      text: 'Babylonier und Meder erobern Ninive, die Hauptstadt der gefürchteten Assyrer. Das Assyrerreich bricht zusammen. Der Prophet Nahum jubelt über den Fall der Stadt. 605 v. Chr. besiegt der babylonische Kronprinz Nebukadnezar bei Karkemisch die Ägypter.',
      result: 'Babylon wird die neue Großmacht.' },
    { id: 'jerusalem587', t: T(587, 7), c: 'getrennt', k: 'brand', key: true, title: 'Nebukadnezar zerstört Jerusalem', date: '597 und 587/586 v. Chr.',
      at: [35.21, 31.78], z: 2.6, route: 'babel587',
      text: 'Juda erhebt sich gegen Babylon. 597 erobert Nebukadnezar Jerusalem zum ersten Mal und verschleppt König Jojachin und viele Bewohner, darunter den Propheten Ezechiel. Als sich König Zidkija erneut auflehnt, wird Jerusalem 587/586 nach langer Belagerung erobert. Die Stadt und Salomos Tempel werden zerstört. Der Prophet Jeremia hatte davor gewarnt.',
      result: 'Das Königreich Juda endet.', folge: 'Was mit der Bundeslade geschah, weiß niemand.' },
    // ===== Exil und Rückkehr =====
    { id: 'exil586', t: T(586), c: 'exil', k: 'reise', key: true, title: 'Das Babylonische Exil', date: '586–539 v. Chr.',
      at: [44.42, 32.54], z: 1.6, route: 'exil587',
      text: 'Die Oberschicht Judas lebt nun in Babylonien, zum Beispiel am Kanal Kebar bei Nippur. Ein Psalm erzählt, wie die Verschleppten an den Flüssen Babylons sitzen und weinen. Ohne Tempel sammeln sich die Juden um ihre heiligen Schriften. In dieser Zeit werden viele Texte des Alten Testaments gesammelt und aufgeschrieben.',
      result: 'Der Glaube Israels überlebt ohne Land und Tempel.' },
    { id: 'daniel550', t: T(550), c: 'exil', k: 'religion', title: 'Daniel in der Löwengrube', date: 'spielt im 6. Jh. v. Chr.',
      at: [44.42, 32.54], z: 4,
      text: 'Das Buch Daniel erzählt von einem jungen Juden am Hof von Babylon. Er deutet Träume und die geheimnisvolle Schrift an der Wand beim Fest des Königs Belsazar. Weil er trotz Verbots zu seinem Gott betet, wird er in eine Grube mit Löwen geworfen, aber nach der Erzählung nicht angerührt.',
      result: 'Ein Vorbild für Treue im Glauben in der Fremde.' },
    { id: 'kyros539', t: T(539, 10), c: 'exil', k: 'politik', key: true, title: 'Kyros erlaubt die Heimkehr', date: '539/538 v. Chr.',
      at: [44.42, 32.54], z: 1.4, route: 'rueckkehr538',
      text: 'Der Perserkönig Kyros erobert Babylon fast ohne Kampf. 538 v. Chr. erlaubt er den Juden, nach Jerusalem zurückzukehren und den Tempel wieder aufzubauen. Er gibt sogar die geraubten Tempelgeräte zurück. Viele bleiben aber in Babylonien.',
      result: 'Juda wird eine Provinz im Perserreich.', folge: 'Das Buch Jesaja nennt Kyros einen „Gesalbten“ Gottes.' },
    { id: 'tempel515', t: T(515), c: 'exil', k: 'kultur', key: true, title: 'Der zweite Tempel', date: '520–515 v. Chr.',
      at: [35.235, 31.778], z: 7,
      text: 'Unter dem Statthalter Serubbabel und dem Hohepriester Jeschua beginnt der Neubau. Die Propheten Haggai und Sacharja ermutigen das Volk. 515 v. Chr., zur Zeit des Perserkönigs Dareios I., wird der zweite Tempel eingeweiht. Alte Leute, die den ersten noch gekannt hatten, weinen: Er ist viel kleiner.',
      result: 'Jerusalem hat wieder einen Tempel.', folge: 'Dieser Tempel wird später von Herodes prächtig ausgebaut und 70 n. Chr. von den Römern zerstört.' },
    { id: 'ester480', t: T(480), c: 'exil', k: 'politik', title: 'Ester am Hof von Susa', date: 'spielt um 480 v. Chr.',
      at: [48.25, 32.19], z: 4,
      text: 'Das Buch Ester spielt am Hof des Perserkönigs (meist mit Xerxes gleichgesetzt) in Susa. Die junge Jüdin Ester wird Königin. Als der Minister Haman alle Juden im Reich töten lassen will, setzt sie ihr Leben aufs Spiel und rettet ihr Volk. Daran erinnert das jüdische Purimfest.',
      result: 'Juden leben im ganzen Perserreich.' },
    { id: 'nehemia445', t: T(445), c: 'exil', k: 'reform', key: true, title: 'Esra und Nehemia', date: '458–ca. 430 v. Chr.',
      at: [35.21, 31.78], z: 6,
      text: 'Der Schriftgelehrte Esra kommt aus Babylon und lehrt das Gesetz des Mose. Nehemia, Mundschenk des Perserkönigs Artaxerxes I., wird Statthalter. In nur 52 Tagen lassen er und die Bewohner die zerstörten Mauern Jerusalems wieder aufbauen, mit der Kelle in der einen und dem Schwert in der anderen Hand.',
      result: 'Jerusalem ist wieder eine geschützte Stadt.', folge: 'Mit dieser Zeit endet die Geschichte, die das Alte Testament erzählt. Weiter geht es im Neuen Testament.' }
  ];

  const RULERS = [
    ['Ägypten', 'Thutmosis III.', -1479, -1425, 'AE', 'Pharao'],
    ['Ägypten', 'Echnaton', -1351, -1334, 'AE', 'Pharao, verehrt nur den Sonnengott Aton'],
    ['Ägypten', 'Ramses II.', -1279, -1213, 'AE', 'Pharao'],
    ['Ägypten', 'Merenptah', -1213, -1203, 'AE', 'Pharao'],
    ['Ägypten', 'Ramses III.', -1186, -1155, 'AE', 'Pharao'],
    ['Ägypten', 'Necho II.', -610, -595, 'AE', 'Pharao'],
    ['Israel', 'Abraham', -1850, -1800, 'IS', 'Erzvater (Datierung unsicher)'],
    ['Israel', 'Jakob', -1760, -1700, 'IS', 'Erzvater (Datierung unsicher)'],
    ['Israel', 'Josef', -1720, -1660, 'IS', 'Verwalter in Ägypten (Datierung unsicher)'],
    ['Israel', 'Mose', -1290, -1210, 'IS', 'Anführer beim Auszug (Datierung unsicher)'],
    ['Israel', 'Josua', -1210, -1180, 'IS', 'Anführer (Datierung unsicher)'],
    ['Israel', 'Debora', -1150, -1140, 'IS', 'Richterin'],
    ['Israel', 'Gideon', -1100, -1090, 'IS', 'Richter'],
    ['Israel', 'Simson', -1080, -1070, 'IS', 'Richter'],
    ['Israel', 'Samuel', -1050, -1020, 'IS', 'Prophet und Richter'],
    ['Israel', 'Saul', -1020, -1004, 'IS', 'König'],
    ['Israel', 'David', -1004, -965, 'IS', 'König'],
    ['Israel', 'Salomo', -965, -926, 'IS', 'König'],
    ['Israel', 'Jerobeam I.', -926, -907, 'IS', 'König des Nordreichs'],
    ['Israel', 'Omri', -882, -871, 'IS', 'König, gründet Samaria'],
    ['Israel', 'Ahab', -871, -852, 'IS', 'König'],
    ['Israel', 'Jehu', -845, -818, 'IS', 'König'],
    ['Israel', 'Jerobeam II.', -787, -747, 'IS', 'König'],
    ['Israel', 'Hoschea', -731, -722, 'IS', 'letzter König des Nordreichs'],
    ['Juda', 'Rehabeam', -926, -910, 'JU', 'König'],
    ['Juda', 'Joschafat', -870, -846, 'JU', 'König'],
    ['Juda', 'Usija', -787, -736, 'JU', 'König'],
    ['Juda', 'Hiskija', -725, -697, 'JU', 'König'],
    ['Juda', 'Manasse', -696, -642, 'JU', 'König'],
    ['Juda', 'Josia', -640, -609, 'JU', 'König'],
    ['Juda', 'Jojachin', -598, -597, 'JU', 'König, nach Babylon verschleppt'],
    ['Juda', 'Zidkija', -597, -587, 'JU', 'letzter König von Juda'],
    ['Juda', 'Serubbabel', -538, -515, 'JU', 'Statthalter, baut den Tempel'],
    ['Juda', 'Esra', -458, -440, 'JU', 'Schriftgelehrter'],
    ['Juda', 'Nehemia', -445, -432, 'JU', 'Statthalter'],
    ['Propheten', 'Elija', -870, -850, 'IS', 'Prophet im Nordreich'],
    ['Propheten', 'Elischa', -850, -800, 'IS', 'Prophet im Nordreich'],
    ['Propheten', 'Amos und Hosea', -760, -725, 'IS', 'Propheten im Nordreich'],
    ['Propheten', 'Jesaja', -740, -700, 'JU', 'Prophet in Jerusalem'],
    ['Propheten', 'Jeremia', -627, -587, 'JU', 'Prophet in Jerusalem'],
    ['Propheten', 'Ezechiel', -593, -571, 'JU', 'Prophet im Exil'],
    ['Propheten', 'Haggai und Sacharja', -520, -515, 'JU', 'Propheten'],
    ['Großreiche', 'Hammurabi', -1792, -1750, 'BA', 'König von Babylon'],
    ['Großreiche', 'Muwatalli II.', -1295, -1272, 'HE', 'König der Hethiter'],
    ['Großreiche', 'Salmanassar III.', -858, -824, 'AS', 'König von Assyrien'],
    ['Großreiche', 'Tiglat-Pileser III.', -745, -727, 'AS', 'König von Assyrien'],
    ['Großreiche', 'Sargon II.', -722, -705, 'AS', 'König von Assyrien'],
    ['Großreiche', 'Sanherib', -705, -681, 'AS', 'König von Assyrien'],
    ['Großreiche', 'Assurbanipal', -669, -631, 'AS', 'König von Assyrien'],
    ['Großreiche', 'Nebukadnezar II.', -605, -562, 'BA', 'König von Babylon'],
    ['Großreiche', 'Nabonid', -556, -539, 'BA', 'letzter König von Babylon'],
    ['Großreiche', 'Kyros II.', -559, -530, 'PE', 'König der Perser'],
    ['Großreiche', 'Dareios I.', -522, -486, 'PE', 'König der Perser'],
    ['Großreiche', 'Xerxes I.', -486, -465, 'PE', 'König der Perser'],
    ['Großreiche', 'Artaxerxes I.', -465, -424, 'PE', 'König der Perser']
  ];
  const RULER_GROUPS = [['Israel', 'IS'], ['Juda', 'JU'], ['Propheten', 'IS'], ['Ägypten', 'AE'], ['Großreiche', 'AS']];
  const RULER_NOTES = {
    'Israel': 'Jahreszahlen vor etwa 900 v. Chr. sind unsicher. Sie folgen ungefähr der biblischen Erzählung und gängigen Schätzungen.'
  };

  const OVERVIEW = {
    erzvaeter: {
      title: 'Die Erzväter (ca. 1850–1650 v. Chr.)',
      ursachen: ['Die Bibel erzählt von Gottes Ruf an Abraham und seinem Versprechen: Land und viele Nachkommen.'],
      verlauf: ['Abraham zieht von Ur über Haran nach Kanaan.', 'Isaak und Jakob, der den Namen Israel erhält.', 'Josef wird nach Ägypten verkauft, die Familie folgt ihm.'],
      folgen: ['Die zwölf Söhne Jakobs werden zu den zwölf Stämmen Israels.', 'Die Israeliten leben in Ägypten.'],
      merksatz: 'Abraham, Isaak und Jakob sind die drei Erzväter Israels.'
    },
    aegypten: {
      title: 'Ägypten und der Auszug (ca. 1650–1200 v. Chr.)',
      ursachen: ['Nach der Erzählung werden die Israeliten in Ägypten zu Zwangsarbeitern.'],
      verlauf: ['Geburt und Berufung des Mose.', 'Zehn Plagen und Auszug durch das Schilfmeer.', 'Die Zehn Gebote am Sinai.', '40 Jahre Wanderung durch die Wüste.'],
      folgen: ['Israel versteht sich als Volk, das Gott befreit hat.', 'Um 1208 v. Chr. wird „Israel“ zum ersten Mal auf einer ägyptischen Säule erwähnt.'],
      merksatz: 'Exodus heißt Auszug: Gott führt sein Volk aus der Sklaverei in die Freiheit.'
    },
    richter: {
      title: 'Die Richterzeit (ca. 1200–1020 v. Chr.)',
      ursachen: ['Die Stämme Israels siedeln im Bergland Kanaans, aber ohne gemeinsamen König.'],
      verlauf: ['Josua und Jericho.', 'Richter wie Debora, Gideon und Simson retten in Notzeiten.', 'Die Philister siedeln an der Küste und werden übermächtig.', 'Samuel führt das Volk.'],
      folgen: ['Das Volk verlangt einen König.'],
      merksatz: 'Richter waren keine Gerichtsbeamten, sondern Retter und Anführer in Notzeiten.'
    },
    koenigreich: {
      title: 'Das Königreich (ca. 1020–926 v. Chr.)',
      ursachen: ['Gegen die Philister brauchen die Stämme einen gemeinsamen Anführer.'],
      verlauf: ['Saul wird erster König.', 'David besiegt Goliat und macht Jerusalem zur Hauptstadt.', 'Salomo baut den Tempel.'],
      folgen: ['Jerusalem wird die heilige Stadt.', 'Nach Salomos Tod zerbricht das Reich.'],
      merksatz: 'Saul, David, Salomo: die drei Könige des vereinten Reiches.'
    },
    getrennt: {
      title: 'Israel und Juda (926–587 v. Chr.)',
      ursachen: ['Hohe Steuern und Streit führen 926 zur Teilung.', 'Die Großreiche Assyrien und Babylon wollen die Levante beherrschen.'],
      verlauf: ['Propheten wie Elija, Amos, Jesaja und Jeremia mahnen die Könige.', '722: Die Assyrer zerstören Samaria, das Nordreich endet.', '701: Jerusalem überlebt die Belagerung durch Sanherib.', '587/586: Nebukadnezar zerstört Jerusalem und den Tempel.'],
      folgen: ['Beide Königreiche sind untergegangen.', 'Viele Menschen werden verschleppt.'],
      merksatz: '722 fällt Samaria, 587 fällt Jerusalem.'
    },
    exil: {
      title: 'Exil und Rückkehr (587–ca. 400 v. Chr.)',
      ursachen: ['Die Babylonier verschleppen die Oberschicht Judas.'],
      verlauf: ['Leben im Babylonischen Exil.', '539/538: Kyros erlaubt die Heimkehr.', '515: Der zweite Tempel wird eingeweiht.', '445: Nehemia baut die Mauern Jerusalems wieder auf.'],
      folgen: ['Das Judentum mit seinen heiligen Schriften entsteht in der Form, die wir kennen.', 'Juda ist eine Provinz im Perserreich.'],
      merksatz: 'Ohne Tempel und König bewahrten die Juden ihren Glauben: durch die Heilige Schrift.'
    }
  };

  const QUIZ = [
    { c: 'erzvaeter', type: 'where', q: 'Tippe auf Ur, die Stadt, aus der Abraham aufbrach.', a: ['ur', 'babylon', 'ninive', 'jerusalem'], ok: 0, ev: 'abraham1850', why: 'Ur lag im Süden Mesopotamiens, im heutigen Irak.' },
    { c: 'erzvaeter', type: 'mc', q: 'Welchen Namen erhielt Jakob?', a: ['Israel', 'Abraham', 'Juda', 'Mose'], ok: 0, ev: 'jakob1750', why: 'Nach Jakob-Israel heißt das ganze Volk.' },
    { c: 'erzvaeter', type: 'mc', q: 'Wie kam Josef nach Ägypten?', a: ['Seine Brüder verkauften ihn.', 'Er floh vor einer Flut.', 'Der Pharao lud ihn ein.', 'Er wurde dort geboren.'], ok: 0, ev: 'josef1700', why: 'Aus Eifersucht verkauften ihn seine Brüder an Händler.' },
    { c: 'aegypten', type: 'mc', q: 'Was erhielt Mose am Berg Sinai?', a: ['Die Zehn Gebote', 'Eine Krone', 'Ein Schwert', 'Einen goldenen Thron'], ok: 0, ev: 'sinai1250', why: 'Die Gebote standen auf zwei Steintafeln.' },
    { c: 'aegypten', type: 'mc', q: 'Welches Fest erinnert an den Auszug aus Ägypten?', a: ['Pessach', 'Purim', 'Weihnachten', 'Chanukka'], ok: 0, ev: 'exodus1250', why: 'Juden feiern Pessach bis heute jedes Jahr im Frühling.' },
    { c: 'aegypten', type: 'mc', q: 'Wo wird „Israel“ zum ersten Mal außerhalb der Bibel erwähnt?', a: ['Auf einer Siegessäule des Pharaos Merenptah', 'In einem Brief der Römer', 'Auf einer Münze aus Athen', 'Im Gesetz des Hammurabi'], ok: 0, ev: 'merenptah1208', why: 'Die Säule stammt aus der Zeit um 1208 v. Chr.' },
    { c: 'richter', type: 'where', q: 'Tippe auf Jericho, die Stadt, deren Mauern der Erzählung nach einstürzten.', a: ['jericho', 'gaza', 'samaria', 'hebron'], ok: 0, ev: 'jericho1200', why: 'Jericho liegt im Jordantal nördlich des Toten Meeres.' },
    { c: 'richter', type: 'mc', q: 'Welches Volk kam um 1175 v. Chr. übers Meer und siedelte an der Küste Kanaans?', a: ['Die Philister', 'Die Römer', 'Die Perser', 'Die Assyrer'], ok: 0, ev: 'philister1175', why: 'Die Philister gehörten zu den „Seevölkern“.' },
    { c: 'koenigreich', type: 'mc', q: 'Wer war der erste König Israels?', a: ['Saul', 'David', 'Salomo', 'Samuel'], ok: 0, ev: 'saul1020', why: 'Der Prophet Samuel salbte Saul zum König.' },
    { c: 'koenigreich', type: 'mc', q: 'Womit besiegte David den Riesen Goliat?', a: ['Mit einer Schleuder und einem Stein', 'Mit einem Schwert', 'Mit einem Speer', 'Mit Pfeil und Bogen'], ok: 0, ev: 'goliat1015', why: 'David trat ohne Rüstung nur mit seiner Hirtenschleuder an.' },
    { c: 'koenigreich', type: 'mc', q: 'Wer baute den ersten Tempel in Jerusalem?', a: ['Salomo', 'David', 'Mose', 'Nehemia'], ok: 0, ev: 'salomo960', why: 'Salomo ließ ihn mit Zedernholz aus dem Libanon bauen.' },
    { c: 'getrennt', type: 'where', q: 'Tippe auf Samaria, die Hauptstadt des Nordreichs Israel.', a: ['samaria', 'jerusalem', 'damaskus', 'tyros'], ok: 0, ev: 'samaria722', why: 'Samaria wurde 722 v. Chr. von den Assyrern erobert.' },
    { c: 'getrennt', type: 'when', q: 'Wann wurde Jerusalem mit dem Tempel von den Babyloniern zerstört?', a: ['587/586 v. Chr.', '722 v. Chr.', '1000 v. Chr.', '70 n. Chr.'], ok: 0, ev: 'jerusalem587', why: '722 fiel Samaria, 587/586 Jerusalem. 70 n. Chr. zerstörten die Römer den zweiten Tempel.' },
    { c: 'getrennt', type: 'mc', q: 'Welches Volk zerstörte 722 v. Chr. das Nordreich Israel?', a: ['Die Assyrer', 'Die Babylonier', 'Die Ägypter', 'Die Philister'], ok: 0, ev: 'samaria722', why: 'Die Hauptstadt der Assyrer war Ninive.' },
    { c: 'exil', type: 'mc', q: 'Welcher König erlaubte den Juden 538 v. Chr. die Heimkehr?', a: ['Kyros von Persien', 'Nebukadnezar', 'Ramses II.', 'Alexander der Große'], ok: 0, ev: 'kyros539', why: 'Kyros eroberte 539 Babylon und ließ verschleppte Völker heimkehren.' },
    { c: 'exil', type: 'where', q: 'In welcher Stadt lebten die verschleppten Juden im Exil? Tippe auf die Hauptstadt.', a: ['babylon', 'susa', 'ur', 'ninive'], ok: 0, ev: 'exil586', why: 'Daher spricht man vom „Babylonischen Exil“.' },
    { c: 'exil', type: 'mc', q: 'Was baute Nehemia in Jerusalem wieder auf?', a: ['Die Stadtmauern', 'Den Königspalast', 'Den Turm zu Babel', 'Die Bundeslade'], ok: 0, ev: 'nehemia445', why: 'Nach der Erzählung brauchten die Bewohner dafür nur 52 Tage.' }
  ];

  window.HISTORY = {
    ID: 'at', TITLE: 'Das Alte Testament', ICON: '📜',
    SUBTITLE: 'ca. 1850–400 v. Chr. · Von Abraham bis Nehemia', ALL_LABEL: 'ca. 1850–400',
    VIEW: [37.5, 32.5, 1.0], VIEW_MOBILE: [35.5, 32.5], YEARS: 'signed', HOLD: 40, MAXZOOM: 30, RULER_GROUPS, RULER_NOTES,
    KINDS: { reise: ['🧭', 'Reise und Wanderung'], religion: ['✡️', 'Glaube und Offenbarung'], reform: ['⚖️', 'Gesetz und Reform'], gruendung: ['🏙️', 'Hauptstadt'], kultur: ['🏛️', 'Bauwerk und Fund'] },
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(1850), END: T(400, 13)
  };
})();
