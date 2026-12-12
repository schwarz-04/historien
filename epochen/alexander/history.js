// Alexander der Große (359–301 v. Chr.)
(function () {
  const T = (y, m = 1) => -y + (m - 1) / 12;

  const FACTIONS = {
    MA: { color: '#c0392b', name: 'Makedonien und Alexanders Reich', short: 'Makedonien', bloc: 'ma' },
    MV: { color: '#f0a08f', name: 'Verbündete und abhängige Gebiete Makedoniens', short: 'Verbündete Makedoniens', bloc: 'ma' },
    GR: { color: '#3f7cc4', name: 'Freie griechische Staaten', short: 'Freie Griechen' },
    PE: { color: '#6b3fa0', name: 'Perserreich', short: 'Perserreich' },
    ID: { color: '#e08a2a', name: 'Indische Reiche', short: 'Indien' },
    SK: { color: '#7d6b5a', name: 'Skythen (Saken)', short: 'Skythen' },
    PT: { color: '#d9b021', name: 'Ptolemaios (Ägypten)', short: 'Ptolemaios' },
    SE: { color: '#2b8a8a', name: 'Seleukos', short: 'Seleukos' },
    AN: { color: '#5c6f2b', name: 'Antigonos und Demetrios', short: 'Antigonos' },
    LY: { color: '#8a6d3b', name: 'Lysimachos', short: 'Lysimachos' },
    IN: { color: '#16a085', name: 'Aufstand gegen Makedonien', short: 'Aufstand', hatch: true },
    N:  { color: '#cfc4a6', name: 'Unabhängig oder neutral', short: 'Neutral' }
  };

  const PHASES = [
    { id: 'aufstieg', name: 'Aufstieg Makedoniens', short: 'Aufstieg', from: T(359), to: T(334, 4), color: '#8e5b3a', view: [23, 39.5, 5],
      legend: { MA: 'Makedonien unter Philipp II. und Alexander', MV: 'Verbündete und abhängige Gebiete (ab 337 Korinthischer Bund)', GR: 'Freie griechische Städte (Athen, Theben u. a.)',
        PE: 'Perserreich', N: 'Unabhängig oder neutral (z. B. Sparta)', IN: 'Aufstand gegen Makedonien (Theben 335)' } },
    { id: 'persien', name: 'Sieg über Persien', short: 'Persien', from: T(334, 4), to: T(330, 7), color: '#c0392b', view: [35, 35, 1.6],
      legend: { MA: 'Von Alexander erobert', MV: 'Verbündete und unterworfene Gebiete', PE: 'Perserreich (Großkönig Dareios III.)', GR: 'Freie Griechen', N: 'Unabhängig oder neutral (z. B. Sparta)', IN: 'Aufstand (Sparta 331)' } },
    { id: 'osten', name: 'Zug nach Osten', short: 'Osten', from: T(330, 7), to: T(325, 8), color: '#d35400', view: [62, 34, 1.4],
      legend: { MA: 'Alexanders Reich', MV: 'Verbündete und abhängige Fürsten', PE: 'Reste des Perserreichs', IN: 'Aufstand gegen Alexander (z. B. Spitamenes)', ID: 'Indische Königreiche', SK: 'Skythen (Saken)', N: 'Unabhängig' } },
    { id: 'ende', name: 'Rückkehr und Tod', short: 'Rückkehr', from: T(325, 8), to: T(323, 7), color: '#7f1f1f', view: [50, 31, 1.5],
      legend: { MA: 'Alexanders Reich', MV: 'Verbündete und abhängige Fürsten', ID: 'Indische Königreiche', SK: 'Skythen (Saken)', N: 'Unabhängig' } },
    { id: 'diadochen', name: 'Diadochen', short: 'Diadochen', from: T(323, 7), to: T(301, 13), color: '#5c6f2b', view: [38, 35, 1.3],
      legend: { MA: 'Makedonien (Antipatros, dann Kassander) und Reichsverwaltung', PT: 'Ptolemaios (Ägypten)', SE: 'Seleukos (Babylon und der Osten)', AN: 'Antigonos und sein Sohn Demetrios',
        LY: 'Lysimachos (Thrakien)', ID: 'Indien (ab etwa 317 Maurya-Reich)', GR: 'Griechen im Aufstand (Lamischer Krieg)', N: 'Unabhängig (z. B. Rhodos, Sparta)', MV: 'Abhängige Gebiete' } }
  ];

  // ---------- Regionen ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const D = T(323, 6.5); // nach Alexanders Tod
  // Makedonien und Griechenland
  set('makedonien', [[T(359), 'MA']]);
  set('thessalien', [[T(359), 'N'], [T(352), 'MV']]);
  set('thrakien', [[T(359), '-'], [T(342), 'MA'], [D, 'LY']]);
  set('epirus', [[T(359), 'N'], [T(342), 'MV']]);
  set('attika', [[T(359), 'GR'], [T(337, 8), 'MV'], [T(323, 9), 'GR'], [T(322, 9), 'MA'], [T(307, 6), 'AN'], [T(301, 9), 'N']]);
  set('boiotien', [[T(359), 'GR'], [T(338, 9), 'MV'], [T(335, 9), 'IN'], [T(335, 10), 'MA'], [T(307, 6), 'AN'], [T(301, 9), 'MA']]);
  set('mittelgriechenland', [[T(359), 'GR'], [T(338, 9), 'MV'], [T(323, 9), 'GR'], [T(322, 9), 'N']]);
  set('euboia', [[T(359), 'GR'], [T(338, 9), 'MV'], [T(307, 6), 'AN'], [T(301, 9), 'MA']]);
  set('peloponnes', [[T(359), 'GR'], [T(337, 8), 'MV'], [T(307, 6), 'AN']]);
  set('sparta', [[T(359), 'N'], [T(331, 6), 'IN'], [T(331, 10), 'N']]);
  set('kykladen nordaegaeis', [[T(359), 'GR'], [T(337, 8), 'MV'], [T(315), 'AN']]);
  set('ostaegaeis', [[T(359), 'PE'], [T(332, 6), 'MA'], [T(315), 'AN']]);
  set('rhodos', [[T(359), 'N'], [T(332, 6), 'MV'], [D, 'N']]);
  set('kreta', [[T(359), 'N']]);
  set('zypern', [[T(359), 'PE'], [T(332, 4), 'MV'], [T(313), 'PT'], [T(306), 'AN']]);
  set('illyrien dalmatien pannonien jazygen moesien dakien kaukasien karakum pamir arabien oman nubien ostwueste wueste_iran thar himalaya sahara', [[T(359), '-']]);
  // Kleinasien
  const KA_WEST = (m) => [[T(359), 'PE'], m, [T(321), 'AN'], [T(301, 9), 'LY']];
  set('troas', KA_WEST([T(334, 5), 'MA']));
  set('lydien', KA_WEST([T(334, 6), 'MA']));
  set('karien', KA_WEST([T(334, 9), 'MA']));
  set('lykien pamphylien', KA_WEST([T(333, 1), 'MA']));
  set('pisidien', KA_WEST([T(333, 2), 'MA']));
  set('phrygien', KA_WEST([T(333, 4), 'MA']));
  set('lykaonien', KA_WEST([T(333, 5), 'MA']));
  set('galatien hatti', [[T(359), 'PE'], [T(333, 5), 'MA'], [T(321), 'AN'], [T(301, 9), 'SE']]);
  set('paphlagonien', [[T(359), 'PE'], [T(333, 5), 'MV'], [T(321), 'AN'], [T(301, 9), '-']]);
  set('kappadokien', [[T(359), 'PE'], [T(333, 6), 'MA'], [T(321), 'AN'], [T(301, 9), '-']]);
  set('bithynien pontus', [[T(359), 'PE'], [T(334, 6), '-']]);
  set('kilikien', [[T(359), 'PE'], [T(333, 8), 'MA'], [T(321), 'AN'], [T(301, 9), 'SE']]);
  set('kommagene', [[T(359), 'PE'], [T(333, 11), 'MA'], [T(315), 'AN'], [T(301, 9), 'SE']]);
  set('armenien', [[T(359), 'PE'], [T(331, 11), 'MV'], [D, '-']]);
  // Syrien, Levante, Ägypten
  set('syrien_kueste nordsyrien hamath', [[T(359), 'PE'], [T(333, 12), 'MA'], [T(315), 'AN'], [T(301, 9), 'SE']]);
  set('damaskus ituraea', [[T(359), 'PE'], [T(333, 12), 'MA'], [T(319), 'PT'], [T(315), 'AN'], [T(301, 9), 'PT']]);
  set('phoenikien', [[T(359), 'PE'], [T(333, 12), 'MV'], [T(332, 8), 'MA'], [T(319), 'PT'], [T(315), 'AN'], [T(301, 9), 'PT']]);
  set('galilaea samaria juda scharon peraea dekapolis basan ammon moab', [[T(359), 'PE'], [T(332, 10), 'MA'], [T(319), 'PT'], [T(315), 'AN'], [T(301, 9), 'PT']]);
  set('philistaea edom negev sinai', [[T(359), 'PE'], [T(332, 11), 'MA'], [T(319), 'PT'], [T(315), 'AN'], [T(301, 9), 'PT']]);
  set('aegypten_unter aegypten_ober', [[T(359), 'PE'], [T(332, 12), 'MA'], [D, 'PT']]);
  set('marmarica kyrenaika', [[T(359), 'N'], [T(331, 2), 'MV'], [T(322), 'PT']]);
  set('libyen apulien lukanien bruttium messapien sizilien_ost noricum tripolitanien syrische_wueste', [[T(359), '-']]);
  set('grossgriechenland', [[T(359), 'GR']]);
  // Mesopotamien und Iran
  set('obermesopotamien mittlerer_euphrat', [[T(359), 'PE'], [T(331, 8), 'MA'], [T(315), 'AN'], [T(311), 'SE']]);
  set('assyrien', [[T(359), 'PE'], [T(331, 10), 'MA'], [T(315), 'AN'], [T(311), 'SE']]);
  set('babylonien sumer', [[T(359), 'PE'], [T(331, 10.5), 'MA'], [T(315), 'AN'], [T(311), 'SE']]);
  set('elam', [[T(359), 'PE'], [T(331, 12), 'MA'], [T(315), 'AN'], [T(311), 'SE']]);
  set('persis', [[T(359), 'PE'], [T(330, 1), 'MA'], [T(315), 'AN'], [T(311), 'SE']]);
  set('medien', [[T(359), 'PE'], [T(330, 6), 'MA'], [T(315), 'AN'], [T(311), 'SE']]);
  set('atropatene', [[T(359), 'PE'], [T(330, 7), 'MV'], [D, '-']]);
  set('parthien', [[T(359), 'PE'], [T(330, 7), 'MA'], [T(315), 'AN'], [T(305), 'SE']]);
  set('karmanien', [[T(359), 'PE'], [T(330, 12), 'MA'], [T(315), 'AN'], [T(305), 'SE']]);
  set('areia', [[T(359), 'PE'], [T(330, 9), 'MA'], [T(330, 11), 'IN'], [T(329, 2), 'MA'], [T(305), 'SE']]);
  set('drangiana', [[T(359), 'PE'], [T(330, 10), 'MA'], [T(305), 'SE']]);
  set('arachosien', [[T(359), 'PE'], [T(330, 12), 'MA'], [T(305), 'SE'], [T(303), 'ID']]);
  set('gedrosien', [[T(359), 'PE'], [T(325, 10), 'MA'], [T(305), 'SE'], [T(303), 'ID']]);
  set('paropamisaden', [[T(359), 'PE'], [T(329, 3), 'MA'], [T(305), 'SE'], [T(303), 'ID']]);
  set('baktrien', [[T(359), 'PE'], [T(329, 5), 'MA'], [T(305), 'SE']]);
  set('margiana', [[T(359), 'PE'], [T(328), 'MA'], [T(305), 'SE']]);
  set('sogdien', [[T(359), 'PE'], [T(329, 6), 'MA'], [T(329, 9), 'IN'], [T(327, 4), 'MA'], [T(305), 'SE']]);
  set('choresmien', [[T(359), '-'], [T(328), 'MV'], [D, '-']]);
  set('saken skythen sarmaten', [[T(359), 'SK']]);
  // Indien
  set('gandhara', [[T(359), 'ID'], [T(327, 10), 'MV'], [T(317), 'ID']]);
  set('punjab', [[T(359), 'ID'], [T(326, 6), 'MV'], [T(317), 'ID']]);
  set('indus_mitte', [[T(359), 'ID'], [T(325, 2), 'MA'], [T(317), 'ID']]);
  set('sindh', [[T(359), 'ID'], [T(325, 7), 'MA'], [T(317), 'ID']]);
  set('indien_ost', [[T(359), 'ID']]);

  const LABELS = [
    [52.0, 33.0, 'PERSERREICH', 'power', 0],
    [22.0, 40.9, 'MAKEDONIEN', 'people', 1.4],
    [22.3, 38.2, 'Hellas', 'region', 2.5],
    [26.0, 42.4, 'THRAKER', 'people', 1.4],
    [31.5, 39.3, 'Kleinasien', 'region', 1.3],
    [37.5, 34.6, 'Syrien', 'region', 1.6],
    [30.8, 27.8, 'ÄGYPTEN', 'people', 1],
    [43.5, 32.4, 'Babylonien', 'region', 1.4],
    [43.6, 36.2, 'Assyrien', 'region', 2],
    [48.6, 34.6, 'Medien', 'region', 1.6],
    [52.6, 29.6, 'Persis', 'region', 1.6],
    [55.8, 36.6, 'Parthien', 'region', 1.6],
    [62.5, 34.6, 'Areia', 'region', 1.8],
    [66.6, 36.4, 'Baktrien', 'region', 1.4],
    [66.8, 39.4, 'Sogdien', 'region', 1.4],
    [66.2, 31.4, 'Arachosien', 'region', 1.8],
    [62.5, 26.2, 'Gedrosien', 'region', 1.6],
    [57.3, 28.8, 'Karmanien', 'region', 1.8],
    [61.6, 31.2, 'Drangiana', 'region', 2.2],
    [69.0, 34.2, 'Paropamisaden', 'region', 2.4],
    [72.4, 33.4, 'Gandhara', 'region', 2.4],
    [74.4, 31.4, 'Pandschab', 'region', 2],
    [69.0, 26.6, 'Indus', 'region', 2],
    [76.5, 27.5, 'INDIEN', 'people', 1],
    [68.0, 43.0, 'SAKEN (SKYTHEN)', 'people', 1],
    [33.0, 46.0, 'SKYTHEN', 'people', 1],
    [43.0, 41.6, 'Kaukasus', 'region', 1.6],
    [40.5, 27.5, 'ARABER', 'people', 1],
    [56.5, 33.0, 'Wüste', 'region', 2],
    [69.0, 36.0, 'Hindukusch', 'region', 2.6],
    [26.5, 34.5, 'Mittelmeer', 'sea', 0],
    [51.0, 41.5, 'Kaspisches Meer', 'sea', 0.8],
    [34.0, 43.4, 'Schwarzes Meer', 'sea', 0],
    [51.5, 27.3, 'Persischer Golf', 'sea', 1],
    [62.0, 23.5, 'Arabisches Meer', 'sea', 0.8],
    [38.0, 22.5, 'Rotes Meer', 'sea', 1.2]
  ];

  const PLACES = [
    ['pella', 22.52, 40.76, 'Pella', 1, 'Hauptstadt Makedoniens'],
    ['aigai', 22.32, 40.48, 'Aigai', 3, 'Alte Königsstadt'],
    ['mieza', 22.12, 40.64, 'Mieza', 3, 'Hier unterrichtete Aristoteles'],
    ['amphipolis', 23.85, 40.82, 'Amphipolis', 3, ''],
    ['olynthos', 23.36, 40.29, 'Olynthos', 3, ''],
    ['chaironeia', 22.84, 38.50, 'Chaironeia', 3, ''],
    ['theben', 23.32, 38.32, 'Theben', 2, ''],
    ['athen', 23.73, 37.98, 'Athen', 2, ''],
    ['korinth', 22.88, 37.91, 'Korinth', 2, ''],
    ['sparta', 22.43, 37.07, 'Sparta', 3, ''],
    ['megalopolis', 22.13, 37.40, 'Megalopolis', 3, ''],
    ['krannon', 22.29, 39.50, 'Krannon', 3, ''],
    ['byzantion', 28.98, 41.01, 'Byzantion', 3, ''],
    ['sestos', 26.40, 40.23, 'Sestos', 3, ''],
    ['troja', 26.24, 39.96, 'Troja', 2, 'Stadt aus Homers Ilias'],
    ['granikos', 27.25, 40.25, 'Granikos', 2, 'Fluss'],
    ['sardes', 28.04, 38.48, 'Sardes', 2, ''],
    ['ephesos', 27.34, 37.94, 'Ephesos', 3, ''],
    ['milet', 27.28, 37.53, 'Milet', 3, ''],
    ['halikarnassos', 27.42, 37.04, 'Halikarnassos', 3, ''],
    ['gordion', 31.99, 39.65, 'Gordion', 2, ''],
    ['tarsos', 34.90, 36.92, 'Tarsos', 3, ''],
    ['issos', 36.20, 36.85, 'Issos', 2, ''],
    ['damaskus', 36.30, 33.51, 'Damaskus', 3, ''],
    ['tyros', 35.20, 33.27, 'Tyros', 2, 'Inselstadt der Phöniker'],
    ['jerusalem', 35.21, 31.78, 'Jerusalem', 3, ''],
    ['gaza', 34.45, 31.50, 'Gaza', 3, ''],
    ['memphis', 31.25, 29.85, 'Memphis', 2, ''],
    ['alexandria', 29.92, 31.20, 'Alexandria', 1, 'Gegründet 331 v. Chr.'],
    ['siwa', 25.52, 29.20, 'Siwa', 2, 'Oase mit dem Orakel des Ammon'],
    ['thapsakos', 38.20, 35.95, 'Thapsakos', 3, 'Übergang über den Euphrat'],
    ['gaugamela', 43.47, 36.36, 'Gaugamela', 2, ''],
    ['arbela', 44.01, 36.19, 'Arbela', 3, ''],
    ['babylon', 44.42, 32.54, 'Babylon', 1, ''],
    ['opis', 44.50, 33.36, 'Opis', 3, ''],
    ['susa', 48.25, 32.19, 'Susa', 1, 'Residenz der Großkönige'],
    ['persertor', 51.80, 30.60, 'Persische Tore', 3, 'Gebirgspass'],
    ['persepolis', 52.89, 29.93, 'Persepolis', 1, 'Prunkstadt der Großkönige'],
    ['pasargadai', 53.18, 30.20, 'Pasargadai', 3, 'Grab des Kyros'],
    ['ekbatana', 48.52, 34.80, 'Ekbatana', 2, ''],
    ['hekatompylos', 54.60, 36.12, 'Hekatompylos', 3, ''],
    ['herat', 62.20, 34.35, 'Alexandria in Areia', 3, 'Heute Herat'],
    ['phrada', 62.10, 32.40, 'Phrada', 3, ''],
    ['kandahar', 65.71, 31.61, 'Alexandria in Arachosien', 3, 'Heute Kandahar'],
    ['kaukasus_alex', 69.20, 35.00, 'Alexandria am Kaukasus', 3, ''],
    ['baktra', 66.90, 36.76, 'Baktra', 2, ''],
    ['marakanda', 66.96, 39.65, 'Marakanda', 2, 'Heute Samarkand'],
    ['eschate', 69.63, 40.28, 'Alexandria Eschate', 3, '„die Äußerste“'],
    ['fels', 67.60, 38.40, 'Sogdischer Fels', 3, ''],
    ['aornos', 72.60, 34.80, 'Aornos', 3, 'Bergfestung'],
    ['taxila', 72.83, 33.75, 'Taxila', 2, ''],
    ['hydaspes', 73.48, 32.95, 'Hydaspes', 2, 'Fluss, heute Jhelum'],
    ['hyphasis', 75.20, 31.60, 'Hyphasis', 2, 'Fluss, heute Beas'],
    ['malli', 71.47, 30.20, 'Stadt der Maller', 3, 'Heute Multan'],
    ['patala', 68.40, 25.40, 'Patala', 3, ''],
    ['pura', 60.70, 27.20, 'Pura', 3, ''],
    ['ipsos', 30.90, 38.70, 'Ipsos', 3, '']
  ];

  const ROUTES = {
    r334: { f: 'MA', pts: [[22.52, 40.76], [23.85, 40.82], [25.0, 40.95], [26.6, 40.6], [26.4, 40.23], [26.41, 40.19], [26.24, 39.96], [27.25, 40.25], [28.04, 38.48], [27.34, 37.94], [27.28, 37.53], [27.42, 37.04], [29.4, 36.4], [30.85, 36.96], [31.2, 38.3], [31.99, 39.65]] },
    r333: { f: 'MA', pts: [[31.99, 39.65], [32.86, 39.93], [34.0, 38.7], [34.75, 37.3], [34.9, 36.92], [36.2, 36.85]] },
    r332: { f: 'MA', pts: [[36.2, 36.85], [35.9, 35.6], [35.65, 34.12], [35.37, 33.56], [35.2, 33.27], [34.8, 32.1], [34.45, 31.5], [32.55, 31.04], [31.25, 29.85], [29.92, 31.2], [27.2, 31.3], [25.52, 29.2]] },
    r331: { f: 'MA', pts: [[31.25, 29.85], [32.5, 31.0], [34.45, 31.5], [35.2, 33.27], [36.3, 33.51], [37.0, 35.3], [38.2, 35.95], [40.5, 36.8], [42.6, 36.9], [43.47, 36.36], [44.01, 36.19], [44.2, 34.5], [44.42, 32.54], [46.5, 32.4], [48.25, 32.19], [50.5, 31.2], [51.8, 30.6], [52.89, 29.93]] },
    r330: { f: 'MA', pts: [[52.89, 29.93], [51.5, 32.5], [48.52, 34.8], [51.43, 35.59], [52.1, 35.4], [54.6, 36.12], [54.4, 36.85], [57.5, 36.5], [60.5, 35.0], [62.2, 34.35], [62.1, 32.4], [63.5, 31.4], [65.71, 31.61], [67.5, 32.8], [69.2, 35.0]] },
    r329: { f: 'MA', pts: [[69.2, 35.0], [69.9, 35.7], [68.9, 36.7], [66.9, 36.76], [66.5, 37.5], [66.96, 39.65], [68.2, 40.1], [69.63, 40.28], [68.0, 40.1], [66.96, 39.65], [67.6, 38.4], [66.9, 36.76]] },
    r327: { f: 'MA', pts: [[66.9, 36.76], [68.5, 35.6], [69.2, 35.0], [69.17, 34.53], [70.5, 34.4], [71.57, 34.01], [72.6, 34.8], [72.83, 33.75], [73.48, 32.95], [74.3, 32.5], [75.2, 31.6]] },
    r326: { f: 'MA', pts: [[75.2, 31.6], [74.3, 32.4], [73.48, 32.95], [72.8, 31.8], [72.2, 31.0], [71.47, 30.2], [70.5, 28.8], [69.0, 27.0], [68.4, 25.4]] },
    r325: { f: 'MA', pts: [[68.4, 25.4], [66.5, 25.6], [64.5, 25.6], [62.5, 25.6], [60.7, 27.2], [58.5, 28.0], [57.2, 28.4], [55.0, 29.4], [53.18, 30.2], [52.89, 29.93], [50.5, 31.2], [48.25, 32.19]] },
    nearchos: { f: 'MA', sea: true, pts: [[68.4, 25.4], [67.3, 24.4], [65.0, 25.1], [62.0, 25.0], [59.0, 25.4], [57.0, 26.6], [56.3, 27.0], [54.0, 26.4], [51.5, 27.8], [50.0, 29.3], [48.6, 30.1], [48.25, 32.19]] },
    r324: { f: 'MA', pts: [[48.25, 32.19], [46.5, 32.8], [44.5, 33.36], [46.8, 34.6], [48.52, 34.8], [46.5, 33.5], [44.42, 32.54]] },
    leichnam: { f: 'PT', pts: [[44.42, 32.54], [40.5, 34.6], [36.3, 33.51], [35.0, 32.0], [34.45, 31.5], [32.55, 31.04], [31.25, 29.85]] }
  };

  const EVENTS = [
    // ===== Aufstieg =====
    { id: 'philipp359', t: T(359), c: 'aufstieg', k: 'politik', key: true, title: 'Philipp II. wird König', date: '359 v. Chr.',
      at: [22.52, 40.76], z: 7,
      text: 'Makedonien ist ein armes Königreich im Norden Griechenlands, bedroht von Illyrern und Thrakern. Der junge Philipp II. übernimmt die Macht. Er hatte als Geisel in Theben gelebt und dort die beste Kriegskunst Griechenlands kennengelernt. Er schafft ein Berufsheer mit der Phalanx: Soldaten mit bis zu sechs Meter langen Lanzen (Sarissen).',
      result: 'Makedonien wird zur stärksten Militärmacht Griechenlands.' },
    { id: 'geburt356', t: T(356, 7), c: 'aufstieg', k: 'gruendung', key: true, title: 'Alexander wird geboren', date: 'Juli 356 v. Chr.',
      at: [22.52, 40.76], z: 7,
      text: 'In Pella kommt Alexander zur Welt, Sohn Philipps und der Prinzessin Olympias aus Epirus. Die Legende erzählt, am Tag seiner Geburt sei der berühmte Tempel der Artemis in Ephesos abgebrannt. Als Junge zähmt er das wilde Pferd Bukephalos, das ihn später bis nach Indien trägt.',
      result: 'Der spätere Weltherrscher ist geboren.' },
    { id: 'olynthos348', t: T(348), c: 'aufstieg', k: 'brand', title: 'Philipp erobert Thessalien und Olynthos', date: '352–348 v. Chr.',
      at: [23.36, 40.29], z: 6,
      text: 'Philipp wird Anführer des Thessalischen Bundes und zerstört 348 die Stadt Olynthos auf der Chalkidike. In Athen warnt der Redner Demosthenes in flammenden Reden, den „Philippiken“, vor dem Makedonen.',
      result: 'Nordgriechenland gehört Philipp.' },
    { id: 'aristoteles343', t: T(343), c: 'aufstieg', k: 'kultur', title: 'Aristoteles unterrichtet Alexander', date: '343–340 v. Chr.',
      at: [22.12, 40.64], z: 8,
      text: 'Philipp holt den berühmten Philosophen Aristoteles als Lehrer für seinen Sohn. In Mieza lernt Alexander Naturkunde, Medizin, Politik und Literatur. Homers Ilias wird sein Lieblingsbuch; er sieht sich als neuer Achilles.',
      result: 'Alexander wird umfassend gebildet.' },
    { id: 'chaironeia338', t: T(338, 8), c: 'aufstieg', k: 'land', key: true, title: 'Schlacht bei Chaironeia', date: 'August 338 v. Chr.',
      at: [22.84, 38.50], z: 7,
      text: 'Athen und Theben verbünden sich gegen Philipp. Bei Chaironeia siegen die Makedonen. Der 18-jährige Alexander führt die Reiterei und durchbricht die „Heilige Schar“ der Thebaner.',
      sides: [{ f: 'MA', who: 'Makedonen', lead: 'Philipp II., Alexander', force: 'ca. 30 000 Fußsoldaten, 2000 Reiter' }, { f: 'GR', who: 'Athener, Thebaner und Verbündete', lead: '', force: 'ca. 35 000' }],
      result: 'Philipp beherrscht Griechenland.', folge: '337 gründet er den Korinthischen Bund. Die Griechen sollen mit ihm gegen Persien ziehen.' },
    { id: 'aigai336', t: T(336, 7), c: 'aufstieg', k: 'politik', key: true, title: 'Philipp wird ermordet, Alexander König', date: 'Sommer 336 v. Chr.',
      at: [22.32, 40.48], z: 7,
      text: 'Bei der Hochzeit seiner Tochter in Aigai wird Philipp von einem Leibwächter erstochen. Der erst 20-jährige Alexander wird König. Schnell beseitigt er Rivalen und lässt sich vom Korinthischen Bund als Anführer gegen Persien bestätigen.',
      result: 'Alexander III. ist König von Makedonien.' },
    { id: 'theben335', t: T(335, 9), c: 'aufstieg', k: 'brand', key: true, title: 'Alexander zerstört Theben', date: 'Herbst 335 v. Chr.',
      at: [23.32, 38.32], z: 7,
      text: 'Während Alexander im Norden bis an die Donau kämpft, verbreitet sich das Gerücht, er sei tot. Theben erhebt sich. Alexander erscheint überraschend schnell, erobert die Stadt und lässt sie zerstören. Nur die Tempel und das Haus des Dichters Pindar bleiben stehen. Die Bewohner werden versklavt.',
      result: 'Ganz Griechenland fürchtet Alexander.' },
    // ===== Persien =====
    { id: 'hellespont334', t: T(334, 4), c: 'persien', k: 'feldzug', key: true, title: 'Über den Hellespont nach Asien', date: 'Frühjahr 334 v. Chr.',
      at: [26.3, 40.1], z: 4, route: 'r334',
      text: 'Mit etwa 37 000 Soldaten setzt Alexander nach Asien über. Er wirft einen Speer in den Boden: Asien sei von den Göttern gewonnen. In Troja ehrt er das Grab des Achilles. Sein Ziel: Rache für die Zerstörungen der Perser in Griechenland 150 Jahre zuvor.',
      sides: [{ f: 'MA', who: 'Makedonen und Griechen', lead: 'Alexander', force: 'ca. 32 000 Fußsoldaten, 5000 Reiter' }],
      result: 'Der Feldzug gegen das Perserreich beginnt.' },
    { id: 'granikos334', t: T(334, 5), c: 'persien', k: 'land', key: true, title: 'Schlacht am Granikos', date: 'Mai 334 v. Chr.',
      at: [27.25, 40.25], z: 7,
      text: 'Die Satrapen Kleinasiens erwarten Alexander am steilen Ufer des Flusses Granikos. Alexander stürmt mit der Reiterei durch den Fluss und gerät in Lebensgefahr: Sein Offizier Kleitos rettet ihm das Leben. Die Perser werden geschlagen.',
      sides: [{ f: 'MA', who: 'Makedonen', lead: 'Alexander', force: 'ca. 18 000 in der Schlacht' }, { f: 'PE', who: 'Perser und griechische Söldner', lead: 'Satrapen, Memnon von Rhodos', force: 'ca. 20 000 Reiter, 5000–20 000 Söldner' }],
      result: 'Kleinasien steht Alexander offen.' },
    { id: 'halikarnassos334', t: T(334, 9), c: 'persien', k: 'belagerung', title: 'Belagerung von Halikarnassos', date: 'Herbst 334 v. Chr.',
      at: [27.42, 37.04], z: 7,
      text: 'Sardes ergibt sich kampflos, die griechischen Städte Ioniens werden befreit. Die Hafenstadt Halikarnassos verteidigt der Grieche Memnon für die Perser. Alexander erobert die Stadt mit Belagerungstürmen.',
      result: 'Die Westküste Kleinasiens gehört Alexander.' },
    { id: 'gordion333', t: T(333, 4), c: 'persien', k: 'politik', key: true, title: 'Der Gordische Knoten', date: 'Frühjahr 333 v. Chr.',
      at: [31.99, 39.65], z: 6,
      text: 'In Gordion steht ein alter Wagen mit einem kunstvollen Knoten. Wer ihn löst, so heißt es, wird Herr über Asien. Alexander zögert nicht lange und durchschlägt den Knoten mit dem Schwert.',
      result: 'Ein Zeichen: Alexander will Asien beherrschen.', folge: 'Ein schwieriges Problem mit einem einzigen kühnen Schlag lösen nennt man bis heute „den gordischen Knoten durchschlagen“.' },
    { id: 'issos333', t: T(333, 11), c: 'persien', k: 'land', key: true, title: 'Schlacht bei Issos', date: 'November 333 v. Chr.',
      at: [36.20, 36.85], z: 6, route: 'r333',
      text: 'Großkönig Dareios III. stellt sich selbst mit einem großen Heer. Auf dem engen Küstenstreifen bei Issos kann er seine Überzahl nicht nutzen. Alexander greift mit der Reiterei direkt auf Dareios zu, der flieht. Seine Mutter, Frau und Kinder geraten in Gefangenschaft; Alexander behandelt sie ehrenvoll.',
      sides: [{ f: 'MA', who: 'Makedonen und Griechen', lead: 'Alexander', force: 'ca. 40 000' }, { f: 'PE', who: 'Perser', lead: 'Dareios III.', force: 'heute geschätzt 50 000–100 000 (antik: 600 000)' }],
      result: 'Großer Sieg Alexanders.', folge: 'Merksatz: „333, bei Issos Keilerei.“' },
    { id: 'tyros332', t: T(332, 8), c: 'persien', k: 'belagerung', key: true, title: 'Belagerung von Tyros', date: 'Januar–August 332 v. Chr.',
      at: [35.20, 33.27], z: 6, route: 'r332',
      text: 'Die phönikische Inselstadt Tyros verweigert Alexander den Zutritt. Sie liegt fast einen Kilometer vor der Küste. Alexander lässt einen Damm durchs Meer aufschütten und greift mit Schiffen und Belagerungstürmen an. Nach sieben Monaten fällt die Stadt.',
      result: 'Die persische Flotte verliert ihre wichtigsten Häfen.', folge: 'Der Damm verlandete später. Tyros liegt seitdem auf einer Halbinsel.' },
    { id: 'aegypten332', t: T(332, 12), c: 'persien', k: 'gruendung', key: true, title: 'Ägypten und die Gründung Alexandrias', date: '332–331 v. Chr.',
      at: [29.92, 31.20], z: 4,
      text: 'Die Ägypter empfangen Alexander als Befreier von den Persern, er wird als Pharao verehrt. An der Küste gründet er Alexandria, die bekannteste von vielen Städten, die seinen Namen tragen. Danach reist er durch die Wüste zur Oase Siwa. Das Orakel des Gottes Ammon soll ihn als Sohn des Zeus begrüßt haben.',
      result: 'Ägypten gehört zu Alexanders Reich.', folge: 'Alexandria wird mit Leuchtturm und Bibliothek eine der größten Städte der Antike.' },
    { id: 'gaugamela331', t: T(331, 10), c: 'persien', k: 'land', key: true, title: 'Schlacht bei Gaugamela', date: '1. Oktober 331 v. Chr.',
      at: [43.47, 36.36], z: 6, route: 'r331',
      text: 'Dareios sammelt die Truppen des ganzen Reiches, mit Sichelwagen und Elefanten, in einer weiten Ebene östlich des Tigris. Alexanders Heer wird überflügelt, doch in der persischen Linie öffnet sich eine Lücke. Alexander stößt mit der Reiterei hinein, Dareios flieht erneut.',
      sides: [{ f: 'MA', who: 'Makedonen und Griechen', lead: 'Alexander', force: 'ca. 47 000' }, { f: 'PE', who: 'Perserreich', lead: 'Dareios III.', force: 'heute geschätzt 50 000–100 000 und mehr' }],
      result: 'Entscheidender Sieg. Das Perserreich bricht zusammen.' },
    { id: 'babylon331', t: T(331, 10.6), c: 'persien', k: 'politik', title: 'Einzug in Babylon und Susa', date: 'Oktober–Dezember 331 v. Chr.',
      at: [44.42, 32.54], z: 5,
      text: 'Babylon öffnet die Tore, die Bewohner streuen Blumen. In Susa findet Alexander riesige Schätze: Tausende Talente Gold und Silber. Er lässt persische Statthalter im Amt, wenn sie sich ihm unterwerfen.',
      result: 'Alexander ist reicher als jeder Herrscher vor ihm.' },
    { id: 'persepolis330', t: T(330, 5), c: 'persien', k: 'brand', key: true, title: 'Persepolis brennt', date: 'Mai 330 v. Chr.',
      at: [52.89, 29.93], z: 6,
      text: 'Nach dem Kampf an den Persischen Toren, einem Gebirgspass, erreicht Alexander die Prunkstadt Persepolis. Die Paläste werden geplündert und bei einem Fest niedergebrannt, vielleicht als Rache für die Zerstörung Athens 480 v. Chr. Später soll Alexander das bereut haben.',
      result: 'Das Symbol der persischen Großkönige ist zerstört.' },
    { id: 'dareios330', t: T(330, 7), c: 'persien', k: 'politik', key: true, title: 'Der Tod des Dareios', date: 'Juli 330 v. Chr.',
      at: [54.60, 36.12], z: 5,
      text: 'Alexander verfolgt den fliehenden Dareios. Kurz bevor er ihn einholt, wird der Großkönig von seinem eigenen Satrapen Bessos erstochen. Alexander lässt Dareios königlich bestatten und sieht sich als sein Nachfolger.',
      result: 'Alexander ist nun „König von Asien“.' },
    // ===== Osten =====
    { id: 'philotas330', t: T(330, 10), c: 'osten', k: 'politik', title: 'Persische Sitten und Misstrauen', date: 'Herbst 330 v. Chr.',
      at: [62.10, 32.40], z: 4, route: 'r330',
      text: 'Alexander trägt nun persische Kleidung und verlangt, dass man sich vor ihm niederwirft. Viele Makedonen sind empört. In Phrada wird eine Verschwörung aufgedeckt. Alexander lässt den Offizier Philotas hinrichten und dessen Vater, den alten Feldherrn Parmenion, ermorden.',
      result: 'Zwischen Alexander und seinen Makedonen wächst das Misstrauen.' },
    { id: 'baktrien329', t: T(329, 6), c: 'osten', k: 'feldzug', key: true, title: 'Über den Hindukusch nach Baktrien', date: '329 v. Chr.',
      at: [66.90, 36.76], z: 3.5, route: 'r329',
      text: 'Im Frühjahr überquert das Heer den verschneiten Hindukusch. Bessos, der Mörder des Dareios, wird gefangen und hingerichtet. Am Fluss Jaxartes (Syr-Darja), der Grenze zu den Skythen, gründet Alexander „Alexandria Eschate“, die äußerste Stadt.',
      result: 'Alexander erreicht die Nordgrenze des alten Perserreichs.' },
    { id: 'spitamenes329', t: T(329, 9), c: 'osten', k: 'aufstand', title: 'Der Aufstand des Spitamenes', date: '329–328 v. Chr.',
      at: [66.96, 39.65], z: 4,
      text: 'Der sogdische Adlige Spitamenes führt einen Kleinkrieg gegen die Makedonen. Mit skythischen Reitern überfällt er Garnisonen und verschwindet wieder in der Steppe. Erst nach zwei Jahren harter Kämpfe wird er von seinen eigenen Verbündeten getötet.',
      result: 'Die schwersten Kämpfe des ganzen Feldzugs.' },
    { id: 'kleitos328', t: T(328, 9), c: 'osten', k: 'politik', title: 'Alexander tötet Kleitos', date: 'Herbst 328 v. Chr.',
      at: [66.96, 39.65], z: 6,
      text: 'Bei einem Trinkgelage in Marakanda (Samarkand) streiten Alexander und sein alter Offizier Kleitos, der ihm am Granikos das Leben gerettet hatte. Kleitos wirft ihm vor, die Makedonen zu verachten. Im Zorn ersticht Alexander ihn mit einer Lanze und bereut es danach tief.',
      result: 'Ein Zeichen, wie sehr sich Alexander verändert hat.' },
    { id: 'roxane327', t: T(327, 4), c: 'osten', k: 'belagerung', title: 'Der Sogdische Fels und Roxane', date: 'Frühjahr 327 v. Chr.',
      at: [67.60, 38.40], z: 6,
      text: 'Die Verteidiger einer Felsenfestung spotten, nur Männer mit Flügeln könnten sie erobern. Alexanders Soldaten klettern nachts mit Seilen und Zeltpflöcken die Felswand hinauf, und die Festung ergibt sich. Alexander heiratet Roxane, die Tochter eines sogdischen Fürsten.',
      result: 'Sogdien und Baktrien sind befriedet.' },
    { id: 'indien327', t: T(327, 10), c: 'osten', k: 'feldzug', key: true, title: 'Aufbruch nach Indien', date: '327–326 v. Chr.',
      at: [72.83, 33.75], z: 4, route: 'r327',
      text: 'Alexander will bis ans Ende der Welt, an den „Ozean“. Er zieht über den Khyberpass ins Industal. Der König von Taxila schließt sich ihm an und stellt Truppen und Elefanten. Die Bergfestung Aornos, die angeblich nicht einmal Herakles einnehmen konnte, wird erobert.',
      result: 'Alexander erreicht Indien.' },
    { id: 'hydaspes326', t: T(326, 5), c: 'osten', k: 'land', key: true, title: 'Schlacht am Hydaspes', date: 'Mai 326 v. Chr.',
      at: [73.48, 32.95], z: 4,
      text: 'König Poros erwartet Alexander am anderen Ufer des Flusses Hydaspes mit etwa 200 Kriegselefanten. In einer stürmischen Nacht überquert Alexander den Fluss weiter oben und greift von der Seite an. Nach hartem Kampf siegt er. Er ist von Poros so beeindruckt, dass er ihm sein Königreich lässt. Bald darauf stirbt das Pferd Bukephalos.',
      sides: [{ f: 'MA', who: 'Makedonen und Verbündete', lead: 'Alexander', force: 'ca. 34 000 (davon ca. 11 000 im Angriff)' }, { f: 'ID', who: 'Inder', lead: 'Poros', force: 'ca. 20 000–30 000 und ca. 200 Elefanten' }],
      result: 'Sieg Alexanders. Poros wird sein Verbündeter.' },
    { id: 'hyphasis326', t: T(326, 8), c: 'osten', k: 'aufstand', key: true, title: 'Meuterei am Hyphasis', date: 'Sommer 326 v. Chr.',
      at: [75.20, 31.60], z: 6,
      text: 'Am Fluss Hyphasis weigern sich die Soldaten weiterzugehen. Sie sind seit acht Jahren unterwegs, erschöpft vom Monsunregen und haben von riesigen Reichen mit noch mehr Elefanten gehört. Alexander zieht sich drei Tage beleidigt in sein Zelt zurück, dann gibt er nach.',
      result: 'Der östlichste Punkt des Feldzugs. Alexander kehrt um.' },
    { id: 'malli325', t: T(325, 2), c: 'osten', k: 'belagerung', title: 'Alexander wird schwer verwundet', date: 'Anfang 325 v. Chr.',
      at: [71.47, 30.20], z: 5, route: 'r326',
      text: 'Auf Schiffen fährt das Heer die Flüsse hinab zum Indus. Beim Sturm auf eine Stadt der Maller springt Alexander als Erster über die Mauer und wird von einem Pfeil in die Brust getroffen. Er überlebt nur knapp.',
      result: 'Das Heer erreicht die Mündung des Indus.' },
    // ===== Rückkehr =====
    { id: 'gedrosien325', t: T(325, 9), c: 'ende', k: 'feldzug', key: true, title: 'Der Marsch durch die Gedrosische Wüste', date: 'Herbst 325 v. Chr.',
      at: [62.5, 25.8], z: 3.5, route: ['r325', 'nearchos'],
      text: 'Alexander teilt das Heer. Die Flotte unter Nearchos erkundet die Küste bis zum Persischen Golf. Alexander selbst führt einen Teil des Heeres durch die glühend heiße Wüste Gedrosiens. Hitze, Durst und Sturzfluten kosten Tausende das Leben.',
      result: 'Die schlimmsten Verluste des ganzen Feldzugs.' },
    { id: 'susa324', t: T(324, 3), c: 'ende', k: 'politik', key: true, title: 'Die Massenhochzeit von Susa', date: 'Frühjahr 324 v. Chr.',
      at: [48.25, 32.19], z: 5,
      text: 'Alexander will Makedonen und Perser zu einem Volk verbinden. In Susa heiraten er und 90 seiner Offiziere persische Adlige. Auch 10 000 Soldaten, die mit Asiatinnen zusammenleben, werden beschenkt. 30 000 junge Perser werden nach makedonischer Art ausgebildet.',
      result: 'Ein Plan für ein Reich, in dem Griechen und Perser gemeinsam leben.' },
    { id: 'opis324', t: T(324, 7), c: 'ende', k: 'aufstand', title: 'Meuterei in Opis', date: 'Sommer 324 v. Chr.',
      at: [44.50, 33.36], z: 5, route: 'r324',
      text: 'Als Alexander alte Soldaten nach Hause schicken will, meutert das Heer in Opis. Sie fürchten, durch Perser ersetzt zu werden. Alexander gewinnt sie mit einer Rede und einem großen Versöhnungsfest zurück. Im Herbst stirbt in Ekbatana sein engster Freund Hephaistion.',
      result: 'Alexander ist tief getroffen.' },
    { id: 'tod323', t: T(323, 6.3), c: 'ende', k: 'politik', key: true, title: 'Alexanders Tod in Babylon', date: '10./11. Juni 323 v. Chr.',
      at: [44.42, 32.54], z: 6,
      text: 'Alexander plant schon neue Feldzüge, etwa nach Arabien. Nach einem Fest bekommt er hohes Fieber und stirbt nach etwa zehn Tagen mit nur 32 Jahren. Ob es eine Krankheit wie Malaria war oder Gift, ist bis heute unklar. Auf die Frage, wem er sein Reich vermache, soll er geantwortet haben: „Dem Stärksten.“',
      result: 'Das Weltreich hat keinen erwachsenen Erben.', folge: 'Seine Generäle, die Diadochen („Nachfolger“), kämpfen um das Erbe.' },
    // ===== Diadochen =====
    { id: 'babylon323', t: T(323, 7), c: 'diadochen', k: 'vertrag', title: 'Die Reichsordnung von Babylon', date: 'Sommer 323 v. Chr.',
      at: [44.42, 32.54], z: 3,
      text: 'Die Generäle einigen sich: Alexanders geistig behinderter Halbbruder Philipp III. und sein noch ungeborener Sohn Alexander IV. sollen gemeinsam König sein. Perdikkas verwaltet das Reich. Die anderen Generäle werden Statthalter: Ptolemaios in Ägypten, Antipatros in Makedonien, Lysimachos in Thrakien, Antigonos in Kleinasien.',
      result: 'Das Reich bleibt nur dem Namen nach vereint.' },
    { id: 'lamisch322', t: T(322, 8), c: 'diadochen', k: 'land', title: 'Der Lamische Krieg', date: '323–322 v. Chr.',
      at: [22.29, 39.50], z: 6,
      text: 'Athen und andere Griechen erheben sich nach Alexanders Tod. Sie belagern Antipatros in Lamia, werden aber 322 bei Krannon besiegt. Athen muss eine makedonische Besatzung aufnehmen. Der Redner Demosthenes nimmt Gift.',
      result: 'Griechenland bleibt unter makedonischer Herrschaft.' },
    { id: 'leichnam321', t: T(321, 6), c: 'diadochen', k: 'feldzug', title: 'Der Raub von Alexanders Leichnam', date: '321 v. Chr.',
      at: [31.25, 29.85], z: 3, route: 'leichnam',
      text: 'Ein prächtiger Leichenwagen soll Alexanders Körper nach Makedonien bringen. Ptolemaios fängt ihn ab und bringt ihn nach Ägypten, erst nach Memphis, später nach Alexandria. Wer Alexanders Grab besitzt, gewinnt Ansehen. Perdikkas greift Ägypten an und wird von seinen eigenen Offizieren getötet.',
      result: 'Ptolemaios macht Ägypten zu seinem Reich.' },
    { id: 'koenigsfamilie310', t: T(310), c: 'diadochen', k: 'politik', title: 'Das Ende von Alexanders Familie', date: '317–309 v. Chr.',
      at: [22.52, 40.76], z: 5,
      text: 'In den Kämpfen werden alle Angehörigen Alexanders getötet: Philipp III. (317), seine Mutter Olympias (316), seine Frau Roxane und sein Sohn Alexander IV. (um 310) und sein Sohn Herakles (309). Kassander, der Herr Makedoniens, ist für die meisten Morde verantwortlich.',
      result: 'Es gibt keinen Erben Alexanders mehr.' },
    { id: 'koenige306', t: T(306), c: 'diadochen', k: 'politik', title: 'Das Jahr der Könige', date: '306/305 v. Chr.',
      at: [33.9, 35.18], z: 3,
      text: 'Nachdem Demetrios, der Sohn des Antigonos, bei Salamis auf Zypern die Flotte des Ptolemaios besiegt hat, nennen sich Antigonos und Demetrios Könige. Ptolemaios, Seleukos, Kassander und Lysimachos tun es ihnen nach. Seleukos gibt um 303 seine indischen Gebiete an den Maurya-König Chandragupta ab und erhält dafür 500 Kriegselefanten.',
      result: 'Aus einem Reich werden mehrere Königreiche.' },
    { id: 'ipsos301', t: T(301, 8), c: 'diadochen', k: 'land', key: true, title: 'Schlacht bei Ipsos', date: '301 v. Chr.',
      at: [30.90, 38.70], z: 4,
      text: 'Antigonos will das ganze Reich. Seleukos, Lysimachos und Kassander verbünden sich gegen ihn. Bei Ipsos in Phrygien entscheiden die Elefanten des Seleukos die Schlacht. Der über 80-jährige Antigonos fällt.',
      sides: [{ f: 'AN', who: 'Antigonos und Demetrios', lead: 'Antigonos, Demetrios', force: 'ca. 80 000, 75 Elefanten' }, { f: 'SE', who: 'Seleukos und Lysimachos', lead: 'Seleukos, Lysimachos', force: 'ca. 80 000, 400 Elefanten' }],
      result: 'Das Reich zerfällt endgültig.', folge: 'Es entstehen die hellenistischen Reiche der Ptolemäer, Seleukiden und Antigoniden. Griechische Sprache und Kultur prägen den Orient für Jahrhunderte.' }
  ];

  const RULERS = [
    ['Makedonien', 'Philipp II.', -359, -336, 'MA', 'König, Vater Alexanders'],
    ['Makedonien', 'Olympias', -356, -316, 'MA', 'Mutter Alexanders'],
    ['Makedonien', 'Alexander III. der Große', -336, -323, 'MA', 'König'],
    ['Makedonien', 'Parmenion', -336, -330, 'MA', 'erfahrener Feldherr'],
    ['Makedonien', 'Hephaistion', -334, -324, 'MA', 'engster Freund Alexanders'],
    ['Makedonien', 'Antipatros', -334, -319, 'MA', 'Statthalter in Makedonien'],
    ['Makedonien', 'Philipp III. Arrhidaios', -323, -317, 'MA', 'König, Halbbruder Alexanders'],
    ['Makedonien', 'Alexander IV.', -323, -310, 'MA', 'König, Sohn Alexanders'],
    ['Makedonien', 'Perdikkas', -323, -321, 'MA', 'Reichsverweser'],
    ['Makedonien', 'Kassander', -317, -301, 'MA', 'Herr Makedoniens, ab 305 König'],
    ['Diadochen', 'Ptolemaios I.', -323, -301, 'PT', 'Ägypten, ab 305 König'],
    ['Diadochen', 'Antigonos I.', -321, -301, 'AN', 'Kleinasien, ab 306 König'],
    ['Diadochen', 'Demetrios', -307, -301, 'AN', 'Sohn des Antigonos'],
    ['Diadochen', 'Seleukos I.', -321, -301, 'SE', 'Babylon, ab 305 König'],
    ['Diadochen', 'Lysimachos', -323, -301, 'LY', 'Thrakien, ab 305 König'],
    ['Perserreich', 'Artaxerxes III.', -358, -338, 'PE', 'Großkönig'],
    ['Perserreich', 'Dareios III.', -336, -330, 'PE', 'letzter Großkönig'],
    ['Perserreich', 'Memnon von Rhodos', -336, -333, 'PE', 'griechischer Feldherr der Perser'],
    ['Perserreich', 'Bessos', -330, -329, 'PE', 'Satrap, Mörder des Dareios'],
    ['Griechen', 'Demosthenes', -351, -322, 'GR', 'Redner in Athen, Gegner Makedoniens'],
    ['Griechen', 'Aristoteles', -343, -335, 'N', 'Philosoph, Lehrer Alexanders'],
    ['Griechen', 'Agis III.', -338, -331, 'N', 'König von Sparta'],
    ['Osten', 'Spitamenes', -329, -328, 'IN', 'Anführer des Aufstands in Sogdien'],
    ['Osten', 'Roxane', -327, -310, 'MA', 'Frau Alexanders'],
    ['Osten', 'Taxiles', -327, -317, 'MV', 'König von Taxila, Verbündeter'],
    ['Osten', 'Poros', -326, -317, 'ID', 'indischer König'],
    ['Osten', 'Chandragupta Maurya', -322, -301, 'ID', 'Gründer des Maurya-Reichs']
  ];
  const RULER_GROUPS = [['Makedonien', 'MA'], ['Diadochen', 'SE'], ['Perserreich', 'PE'], ['Griechen', 'GR'], ['Osten', 'ID']];
  const RULER_NOTES = { 'Diadochen': '„Diadochen“ heißt „Nachfolger“: die Generäle, die nach Alexanders Tod um sein Reich kämpften.' };

  const OVERVIEW = {
    aufstieg: {
      title: 'Aufstieg Makedoniens (359–334 v. Chr.)',
      ursachen: ['Die griechischen Stadtstaaten sind nach dem Peloponnesischen Krieg zerstritten und geschwächt.', 'Philipp II. schafft ein modernes Berufsheer mit Phalanx und Reiterei.'],
      verlauf: ['359: Philipp wird König.', '356: Alexander wird geboren.', '338: Sieg bei Chaironeia über Athen und Theben.', '336: Philipp wird ermordet, Alexander König.', '335: Zerstörung Thebens.'],
      folgen: ['Makedonien beherrscht Griechenland.', 'Der Feldzug gegen Persien ist vorbereitet.'],
      merksatz: 'Philipp schuf das Heer, mit dem Alexander die Welt eroberte.'
    },
    persien: {
      title: 'Sieg über Persien (334–330 v. Chr.)',
      ursachen: ['Rache für die Perserkriege, Befreiung der Griechen in Kleinasien.', 'Alexanders Ehrgeiz und die Schätze des Perserreichs.'],
      verlauf: ['334: Granikos.', '333: Gordischer Knoten, Sieg bei Issos.', '332: Tyros, Ägypten, Gründung Alexandrias (331).', '331: Gaugamela, Babylon, Susa.', '330: Persepolis brennt, Dareios stirbt.'],
      folgen: ['Das Perserreich ist erobert.', 'Alexander sieht sich als Nachfolger der Großkönige.'],
      merksatz: '333 – bei Issos Keilerei.'
    },
    osten: {
      title: 'Zug nach Osten (330–325 v. Chr.)',
      ursachen: ['Alexander will das ganze ehemalige Perserreich und mehr: bis ans Ende der Welt.'],
      verlauf: ['329: Über den Hindukusch nach Baktrien und Sogdien.', '329–327: Harte Kämpfe gegen Spitamenes.', '326: Sieg am Hydaspes über Poros.', '326: Meuterei am Hyphasis, Umkehr.'],
      folgen: ['Das Reich reicht vom Balkan bis an den Indus.', 'Viele neue Städte, oft „Alexandria“ genannt.'],
      merksatz: 'Am Hyphasis sagten die Soldaten: Bis hierhin und nicht weiter.'
    },
    ende: {
      title: 'Rückkehr und Tod (325–323 v. Chr.)',
      ursachen: ['Das Heer will nach Hause. Alexander will das riesige Reich ordnen.'],
      verlauf: ['325: Marsch durch die Gedrosische Wüste.', '324: Massenhochzeit von Susa, Meuterei von Opis.', '323: Tod in Babylon mit 32 Jahren.'],
      folgen: ['Das Weltreich hat keinen erwachsenen Erben.'],
      merksatz: 'In nur 13 Jahren schuf Alexander das größte Reich, das die Welt bis dahin gesehen hatte.'
    },
    diadochen: {
      title: 'Die Diadochen (323–301 v. Chr.)',
      ursachen: ['Kein fähiger Erbe, ehrgeizige Generäle mit eigenen Heeren.'],
      verlauf: ['323: Reichsordnung von Babylon.', '321: Ptolemaios raubt Alexanders Leichnam.', '310: Alexanders Sohn wird ermordet.', '306/305: Die Generäle nennen sich Könige.', '301: Schlacht bei Ipsos.'],
      folgen: ['Drei große hellenistische Reiche: Ptolemäer (Ägypten), Seleukiden (Asien), Antigoniden (Makedonien).', 'Das Zeitalter des Hellenismus: griechische Kultur von Ägypten bis Afghanistan.'],
      merksatz: 'Diadochen = Nachfolger. Sie teilten Alexanders Reich unter sich auf.'
    }
  };

  const QUIZ = [
    { c: 'aufstieg', type: 'mc', q: 'Wer war der Vater Alexanders?', a: ['Philipp II.', 'Dareios III.', 'Perikles', 'Leonidas'], ok: 0, ev: 'philipp359', why: 'Philipp II. machte Makedonien zur Großmacht.' },
    { c: 'aufstieg', type: 'mc', q: 'Welcher berühmte Philosoph war Alexanders Lehrer?', a: ['Aristoteles', 'Sokrates', 'Platon', 'Diogenes'], ok: 0, ev: 'aristoteles343', why: 'Aristoteles unterrichtete Alexander ab 343 v. Chr. in Mieza.' },
    { c: 'aufstieg', type: 'where', q: 'Tippe auf Pella, die Hauptstadt Makedoniens.', a: ['pella', 'athen', 'theben', 'byzantion'], ok: 0, ev: 'geburt356', why: 'In Pella wurde Alexander 356 v. Chr. geboren.' },
    { c: 'aufstieg', type: 'mc', q: 'Welche Stadt ließ Alexander 335 v. Chr. zerstören?', a: ['Theben', 'Athen', 'Sparta', 'Korinth'], ok: 0, ev: 'theben335', why: 'Theben hatte sich erhoben. Die Zerstörung sollte alle Griechen abschrecken.' },
    { c: 'persien', type: 'when', q: 'Wann siegte Alexander bei Issos?', a: ['333 v. Chr.', '480 v. Chr.', '323 v. Chr.', '44 v. Chr.'], ok: 0, ev: 'issos333', why: 'Merksatz: 333 – bei Issos Keilerei.' },
    { c: 'persien', type: 'mc', q: 'Was tat Alexander mit dem Gordischen Knoten?', a: ['Er durchschlug ihn mit dem Schwert.', 'Er löste ihn geduldig.', 'Er ließ ihn verbrennen.', 'Er schenkte ihn Dareios.'], ok: 0, ev: 'gordion333', why: 'Daher sagt man: einen gordischen Knoten durchschlagen.' },
    { c: 'persien', type: 'where', q: 'Tippe auf die Inselstadt, die Alexander sieben Monate belagerte.', a: ['tyros', 'gaza', 'damaskus', 'jerusalem'], ok: 0, ev: 'tyros332', why: 'Für Tyros ließ Alexander einen Damm durch das Meer bauen.' },
    { c: 'persien', type: 'where', q: 'Wo gründete Alexander 331 v. Chr. seine berühmteste Stadt?', a: ['alexandria', 'memphis', 'siwa', 'babylon'], ok: 0, ev: 'aegypten332', why: 'Alexandria in Ägypten wurde eine der größten Städte der Antike.' },
    { c: 'persien', type: 'mc', q: 'Wer war der Gegner Alexanders bei Issos und Gaugamela?', a: ['Großkönig Dareios III.', 'Xerxes I.', 'König Poros', 'Hannibal'], ok: 0, ev: 'gaugamela331', why: 'Dareios III. floh in beiden Schlachten.' },
    { c: 'osten', type: 'mc', q: 'Wie hieß Alexanders berühmtes Pferd?', a: ['Bukephalos', 'Pegasus', 'Incitatus', 'Sleipnir'], ok: 0, ev: 'hydaspes326', why: 'Bukephalos starb nach der Schlacht am Hydaspes. Alexander gründete eine Stadt mit seinem Namen.' },
    { c: 'osten', type: 'where', q: 'Wo kämpfte Alexander gegen König Poros und seine Elefanten?', a: ['hydaspes', 'gaugamela', 'granikos', 'issos'], ok: 0, ev: 'hydaspes326', why: 'Der Hydaspes ist ein Fluss im heutigen Pakistan.' },
    { c: 'osten', type: 'mc', q: 'Warum kehrte Alexander am Hyphasis um?', a: ['Seine Soldaten weigerten sich weiterzugehen.', 'Er wurde besiegt.', 'Das Meer war erreicht.', 'Er hatte kein Geld mehr.'], ok: 0, ev: 'hyphasis326', why: 'Nach acht Jahren Feldzug waren die Soldaten erschöpft.' },
    { c: 'ende', type: 'where', q: 'Tippe auf die Stadt, in der Alexander 323 v. Chr. starb.', a: ['babylon', 'susa', 'persepolis', 'pella'], ok: 0, ev: 'tod323', why: 'Alexander starb in Babylon mit nur 32 Jahren.' },
    { c: 'ende', type: 'mc', q: 'Was wollte Alexander mit der Massenhochzeit von Susa erreichen?', a: ['Makedonen und Perser zu einem Volk verbinden', 'Geld für den Krieg sammeln', 'Die Perser bestrafen', 'Einen Nachfolger wählen'], ok: 0, ev: 'susa324', why: 'Er und 90 Offiziere heirateten persische Adlige.' },
    { c: 'diadochen', type: 'mc', q: 'Was bedeutet „Diadochen“?', a: ['Nachfolger', 'Feinde', 'Elefanten', 'Priester'], ok: 0, ev: 'babylon323', why: 'Die Diadochen waren Alexanders Generäle, die sein Reich unter sich aufteilten.' },
    { c: 'diadochen', type: 'mc', q: 'Welcher General wurde Herrscher über Ägypten?', a: ['Ptolemaios', 'Seleukos', 'Antigonos', 'Lysimachos'], ok: 0, ev: 'leichnam321', why: 'Seine Familie, die Ptolemäer, regierte Ägypten bis zu Kleopatra (30 v. Chr.).' }
  ];

  window.HISTORY = {
    ID: 'alexander', TITLE: 'Alexander der Große', ICON: '⚔️',
    SUBTITLE: '359–301 v. Chr. · Makedonien, Persien, Indien, Diadochen', ALL_LABEL: '359–301',
    VIEW: [42, 34, 1.0], VIEW_MOBILE: [30, 36], YEARS: 'signed', HOLD: 1.2, MAXZOOM: 30, RULER_GROUPS, RULER_NOTES,
    KINDS: { gruendung: ['🏙️', 'Geburt oder Gründung'], kultur: ['📚', 'Bildung und Kultur'] },
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(359), END: T(301, 13)
  };
})();
