// Griechische Sagen: Heldensagen, Trojanischer Krieg, Odyssee und Aeneas – und wie Homer sie aufschrieb.
// Die Jahreszahlen der Sagen folgen der antiken Zählung (z. B. Eratosthenes: Fall Trojas 1184 v. Chr.); sie sind keine historischen Daten.
(function () {
  const T = (y, m = 1) => -y + (m - 1) / 12;

  const FACTIONS = {
    GR: { color: '#c0392b', name: 'Griechische Königreiche (die „Achaier“ Homers)', short: 'Achaier', bloc: 'gr' },
    TR: { color: '#2f6db3', name: 'Troja', short: 'Troja', bloc: 'tr' },
    TV: { color: '#8fb6e0', name: 'Verbündete Trojas', short: 'Verbündete Trojas', bloc: 'tr' },
    KR: { color: '#d68a1c', name: 'Kreta des Königs Minos', short: 'Kreta' },
    KO: { color: '#7a4fa0', name: 'Kolchis (Land des Goldenen Vlieses)', short: 'Kolchis' },
    HE: { color: '#6b8e23', name: 'Hethiterreich', short: 'Hethiter' },
    AE: { color: '#d9b021', name: 'Ägypten', short: 'Ägypten' },
    PH: { color: '#a0522d', name: 'Phöniker', short: 'Phöniker' },
    SV: { color: '#16a085', name: 'Seevölker (Wanderung und Zerstörung)', short: 'Seevölker', hatch: true },
    N:  { color: '#cfc4a6', name: 'Andere Völker und Reiche', short: 'Andere' }
  };

  const PHASES = [
    { id: 'helden', name: 'Heldensagen', short: 'Helden', from: T(1300), to: T(1196), color: '#b5651d', view: [27, 39.5, 1.5],
      legend: { GR: 'Griechische Königreiche (Mykene, Theben, Athen, Iolkos …)', KR: 'Kreta des Königs Minos', KO: 'Kolchis am Schwarzen Meer', HE: 'Hethiterreich', AE: 'Ägypten', N: 'Andere Völker' } },
    { id: 'troja', name: 'Trojanischer Krieg', short: 'Troja', from: T(1196), to: T(1184, 6.5), color: '#c0392b', view: [24.8, 39, 3.2],
      legend: { GR: 'Achaier: das Heer der Griechen unter Agamemnon', TR: 'Troja (König Priamos)', TV: 'Verbündete Trojas (Dardaner, Lykier, Thraker …)', HE: 'Hethiterreich', AE: 'Ägypten', N: 'Andere Völker' } },
    { id: 'heimkehr', name: 'Irrfahrten und Heimkehr', short: 'Heimkehr', from: T(1184, 6.5), to: T(1170), color: '#1f7a8c', view: [18, 37.5, 1.3],
      legend: { GR: 'Griechische Königreiche', SV: 'Seevölker: Wanderungen und Zerstörungen (geschichtlich, um 1200–1177)', AE: 'Ägypten', N: 'Andere Völker, zerstörtes Troja' } },
    { id: 'homer', name: 'Wie Homer die Sagen aufschrieb', short: 'Homer', from: T(1170), to: T(540), color: '#5b4a8a', view: [22, 38, 1.4],
      legend: { GR: 'Griechen (ab etwa 800 v. Chr. Stadtstaaten)', PH: 'Phöniker', AE: 'Ägypten', N: 'Andere Völker' } }
  ];

  // ---------- Regionen ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  set('chalkidike amphipolis thasos nordaegaeis', [[T(1300), 'N'], [T(900), 'GR']]);
  set('argos akte korinth megaris attika dekeleia aigina boiotien plataiai phokis lokris thessalien achaia arkadien mantineia elis messenien pylos lakonien aitolien naupaktos akarnanien euboia kephallenia leukas sporaden kykladen melos makedonien', [[T(1300), 'GR']]);
  set('kreta thera', [[T(1300), 'KR'], [T(1235), 'GR']]);
  set('rhodos dodekanes', [[T(1300), 'N'], [T(1240), 'GR']]);
  set('ambrakia epirus kerkyra', [[T(1300), 'N'], [T(1100), 'GR']]);
  set('troas', [[T(1300), 'TR'], [T(1184, 6), 'N'], [T(1050), 'GR']]);
  set('propontis_as lydien lykien karien', [[T(1300), 'N'], [T(1194), 'TV'], [T(1184, 6), 'N']]);
  set('karien_kueste ionien aiolis', [[T(1300), 'N'], [T(1194), 'TV'], [T(1184, 6), 'N'], [T(1050), 'GR']]);
  set('lesbos chios samos', [[T(1300), 'N'], [T(1050), 'GR']]);
  set('thrakien thrakien_kueste chersones propontis_eu', [[T(1300), 'N'], [T(1194), 'TV'], [T(1184, 6), 'N']]);
  set('phrygien', [[T(1300), 'HE'], [T(1194), 'TV'], [T(1184, 6), 'N']]);
  set('anatolien', [[T(1300), 'HE'], [T(1185), 'SV'], [T(1175), 'N']]);
  set('kilikien', [[T(1300), 'HE'], [T(1185), 'SV'], [T(1175), 'N']]);
  set('kypros', [[T(1300), 'N'], [T(1185), 'SV'], [T(1175), 'N'], [T(1100), 'GR']]);
  set('levante', [[T(1300), 'AE'], [T(1180), 'SV'], [T(1175), 'N'], [T(1100), 'PH']]);
  set('aegypten aegypten_ober', [[T(1300), 'AE']]);
  set('kaukasus', [[T(1300), 'KO'], [T(1170), 'N']]);
  set('karthago', [[T(1300), 'N'], [T(814), 'PH']]);
  set('grossgriechenland rhegion sizilien_chalkid syrakus', [[T(1300), 'N'], [T(740), 'GR']]);
  set('sizilien_mitte sizilien_sued segesta selinous punisch_sizilien italien kyrene libyen illyrer inner_balkan mesopotamien medien armenien arabien skythen', [[T(1300), 'N']]);
  set('kaspi_west arabien_sued libysche_wueste ostwueste skythen_nord', [[T(1300), '-']]);

  const LABELS = [
    [22.4, 37.6, 'Peloponnes', 'region', 2.4],
    [22.2, 39.4, 'Thessalien', 'region', 2.6],
    [23.0, 38.6, 'Hellas', 'region', 2.6],
    [26.6, 39.75, 'TROJA', 'power', 2.2],
    [33.5, 39.3, 'HETHITERREICH', 'power', 0.9],
    [30.6, 27.6, 'ÄGYPTEN', 'power', 0.9],
    [42.0, 42.6, 'KOLCHIS', 'people', 1.3],
    [24.8, 35.1, 'Kreta', 'region', 1.8],
    [26.0, 42.0, 'THRAKER', 'people', 1.4],
    [36.5, 33.6, 'Kanaan / Phönikien', 'region', 1.6],
    [13.0, 42.6, 'Italien', 'region', 1.4],
    [14.2, 37.4, 'Sizilien', 'region', 2],
    [10.0, 34.0, 'Afrika', 'region', 1.6],
    [33.5, 46.2, 'SKYTHEN', 'people', 1.4],
    [18.5, 35.5, 'Mittelmeer', 'sea', 0],
    [25.0, 38.8, 'Ägäisches Meer', 'sea', 1.6],
    [19.2, 38.2, 'Ionisches Meer', 'sea', 2],
    [12.0, 40.2, 'Tyrrhenisches Meer', 'sea', 1.6],
    [34.0, 43.4, 'Schwarzes Meer', 'sea', 0.6],
    [17.0, 42.5, 'Adria', 'sea', 1.8]
  ];

  const PLACES = [
    ['mykene', 22.76, 37.73, 'Mykene', 1, 'Burg des Agamemnon'],
    ['tiryns', 22.80, 37.60, 'Tiryns', 3, 'Burg mit riesigen Mauern'],
    ['sparta', 22.43, 37.07, 'Sparta', 2, 'Königreich des Menelaos'],
    ['pylos', 21.67, 37.03, 'Pylos', 2, 'Palast des Nestor'],
    ['theben', 23.32, 38.32, 'Theben', 2, 'Stadt des Ödipus'],
    ['athen', 23.73, 37.98, 'Athen', 2, 'Stadt des Theseus'],
    ['knossos', 25.16, 35.30, 'Knossos', 2, 'Palast mit dem Labyrinth'],
    ['naxos', 25.38, 37.10, 'Naxos', 3, ''],
    ['iolkos', 22.95, 39.36, 'Iolkos', 2, 'Heimat Jasons'],
    ['delphi', 22.50, 38.48, 'Delphi', 2, 'Orakel des Apollon'],
    ['olymp', 22.35, 40.08, 'Olymp', 2, 'Berg der Götter'],
    ['nemea', 22.71, 37.82, 'Nemea', 3, ''],
    ['lerna', 22.72, 37.55, 'Lerna', 3, ''],
    ['aulis', 23.60, 38.43, 'Aulis', 2, 'Sammelplatz der Flotte'],
    ['phthia', 22.40, 39.10, 'Phthia', 3, 'Heimat des Achilleus'],
    ['ithaka', 20.68, 38.40, 'Ithaka', 1, 'Insel des Odysseus'],
    ['troja', 26.24, 39.96, 'Troja', 1, 'Auch Ilion genannt'],
    ['tenedos', 26.05, 39.83, 'Tenedos', 3, ''],
    ['lemnos', 25.25, 39.90, 'Lemnos', 3, ''],
    ['symplegaden', 29.08, 41.22, 'Symplegaden', 3, 'Zusammenschlagende Felsen am Bosporus'],
    ['kolchis', 41.67, 42.15, 'Aia (Kolchis)', 2, 'Hier hing das Goldene Vlies'],
    ['ismaros', 25.50, 40.90, 'Ismaros', 3, 'Stadt der Kikonen'],
    ['lotophagen', 10.90, 33.80, 'Lotophagen', 2, 'Nach antiker Deutung die Insel Djerba'],
    ['kyklopen', 15.17, 37.56, 'Kyklopen', 2, 'Nach antiker Deutung am Ätna'],
    ['aiolos', 14.95, 38.48, 'Insel des Aiolos', 3, 'Liparische Inseln'],
    ['laistrygonen', 13.60, 41.25, 'Laistrygonen', 3, ''],
    ['kirke', 13.05, 41.23, 'Kirke', 2, 'Heute Monte Circeo'],
    ['unterwelt', 14.08, 40.84, 'Eingang zur Unterwelt', 3, 'Avernus-See bei Cumae'],
    ['sirenen', 14.43, 40.55, 'Sirenen', 3, 'Inselchen Li Galli'],
    ['skylla', 15.63, 38.25, 'Skylla und Charybdis', 2, 'Straße von Messina'],
    ['ogygia', 14.25, 36.05, 'Ogygia (Kalypso)', 3, 'Nach antiker Deutung Gozo bei Malta'],
    ['scheria', 19.92, 39.62, 'Scheria (Phäaken)', 2, 'Nach antiker Deutung Korfu'],
    ['pharos', 29.88, 31.21, 'Pharos (Ägypten)', 3, ''],
    ['hattusa', 34.62, 40.02, 'Hattusa', 2, 'Hauptstadt der Hethiter'],
    ['karthago', 10.32, 36.85, 'Karthago', 2, 'Stadt der Dido'],
    ['drepanum', 12.50, 37.95, 'Drepanum', 3, ''],
    ['cumae', 14.05, 40.85, 'Cumae', 3, 'Sitz der Sibylle'],
    ['lavinium', 12.44, 41.66, 'Lavinium (Latium)', 2, ''],
    ['olympia', 21.63, 37.64, 'Olympia', 2, ''],
    ['smyrna', 27.14, 38.42, 'Smyrna', 3, 'Angeblich Geburtsort Homers'],
    ['chios', 26.13, 38.37, 'Chios', 3, 'Insel der „Homeriden“'],
    ['askra', 23.10, 38.33, 'Askra', 3, 'Heimat Hesiods'],
    ['lefkandi', 23.68, 38.42, 'Lefkandi', 3, ''],
    ['medinet', 32.60, 25.72, 'Theben (Ägypten)', 3, 'Tempel von Medinet Habu'],
    ['sounion', 24.02, 37.65, 'Kap Sounion', 3, '']
  ];

  const ROUTES = {
    herakles: { f: 'GR', pts: [[22.80, 37.60], [22.71, 37.82], [22.72, 37.55], [22.2, 37.75], [21.80, 37.97], [21.38, 37.90], [22.0, 37.95], [22.45, 37.85], [22.80, 37.60]] },
    theseus: { f: 'GR', sea: true, pts: [[23.63, 37.94], [23.8, 37.6], [24.4, 37.0], [25.0, 36.2], [25.2, 35.4], [25.16, 35.30], [25.4, 35.7], [25.5, 36.6], [25.38, 37.10], [24.6, 37.5], [24.1, 37.6], [23.63, 37.94]] },
    argo: { f: 'GR', sea: true, pts: [[22.95, 39.34], [23.1, 39.2], [23.4, 39.12], [23.9, 39.15], [24.6, 39.5], [25.25, 39.85], [25.8, 40.0], [26.18, 40.03], [26.4, 40.2], [26.7, 40.4], [27.2, 40.55], [27.9, 40.45], [28.9, 40.85], [29.05, 41.1], [29.2, 41.3], [31.0, 41.45], [33.0, 42.05], [35.0, 42.1], [36.3, 41.65], [38.0, 41.15], [39.7, 41.05], [41.3, 41.6], [41.67, 42.15]] },
    helena: { f: 'TR', sea: true, pts: [[22.43, 37.07], [22.57, 36.76], [22.9, 36.4], [23.6, 36.6], [24.4, 37.3], [25.1, 38.2], [25.6, 39.2], [26.05, 39.9], [26.24, 39.96]] },
    flotte: { f: 'GR', sea: true, pts: [[23.60, 38.43], [23.6, 38.62], [23.25, 38.9], [23.2, 39.05], [23.5, 39.15], [24.3, 39.4], [25.3, 39.7], [26.0, 39.85], [26.17, 39.99]] },
    agamemnon: { f: 'GR', sea: true, pts: [[26.15, 39.95], [25.6, 39.4], [24.9, 38.4], [24.6, 37.6], [23.9, 37.25], [23.3, 37.4], [22.8, 37.55], [22.76, 37.73]] },
    menelaos: { f: 'GR', sea: true, pts: [[26.15, 39.95], [25.6, 38.6], [26.2, 36.5], [26.55, 35.6], [26.6, 34.8], [28.4, 32.8], [29.88, 31.25], [28.0, 33.5], [25.0, 34.7], [23.2, 35.95], [22.65, 36.5], [22.57, 36.76], [22.43, 37.07]] },
    od1: { f: 'GR', sea: true, pts: [[26.15, 39.97], [26.0, 40.4], [25.5, 40.85], [25.3, 40.5], [24.8, 39.6], [24.8, 38.5], [24.3, 37.6], [23.6, 36.9], [23.25, 36.35], [22.9, 36.0], [21.0, 35.5], [17.0, 34.6], [13.0, 34.0], [11.1, 33.85]] },
    od2: { f: 'GR', sea: true, pts: [[11.1, 33.9], [11.8, 35.0], [13.5, 36.2], [14.5, 36.5], [15.3, 36.65], [15.35, 37.1], [15.2, 37.53]] },
    od3: { f: 'GR', sea: true, pts: [[15.2, 37.55], [15.35, 37.9], [15.6, 38.2], [15.4, 38.45], [14.95, 38.5], [15.4, 38.4], [15.62, 38.22], [16.2, 38.1], [17.5, 38.3], [19.5, 38.4], [20.5, 38.38], [19.5, 38.5], [17.5, 38.4], [16.2, 38.2], [15.62, 38.27], [15.3, 38.5], [14.95, 38.52]] },
    od4: { f: 'GR', sea: true, pts: [[14.9, 38.6], [14.5, 39.5], [13.9, 40.5], [13.6, 41.18], [13.3, 41.12], [13.07, 41.2]] },
    od5: { f: 'GR', sea: true, pts: [[13.07, 41.2], [13.4, 41.0], [13.9, 40.72], [14.05, 40.82], [14.0, 40.62], [14.2, 40.55], [14.43, 40.55], [15.0, 40.0], [15.6, 39.2], [15.65, 38.3], [15.45, 37.8], [15.3, 37.3], [15.2, 36.8], [14.6, 36.2], [14.28, 36.08]] },
    od6: { f: 'GR', sea: true, pts: [[14.3, 36.05], [16.0, 36.8], [18.8, 38.6], [19.6, 39.1], [20.15, 39.3], [20.0, 39.55], [19.93, 39.62], [20.2, 39.4], [20.4, 38.8], [20.55, 38.5], [20.68, 38.40]] },
    aen1: { f: 'TR', sea: true, pts: [[26.2, 39.97], [26.0, 40.3], [26.05, 40.7], [25.4, 39.9], [25.27, 37.4], [25.1, 36.6], [25.13, 35.45], [24.0, 35.7], [23.0, 36.0], [21.6, 36.8], [21.0, 37.25], [20.5, 38.0], [20.4, 38.6], [20.1, 39.2], [20.02, 39.7], [19.0, 39.9], [18.5, 40.05], [17.5, 39.5], [16.6, 38.4], [15.7, 38.0], [15.2, 37.4], [15.1, 36.7], [14.0, 36.9], [12.8, 37.5], [12.5, 37.95]] },
    aen2: { f: 'TR', sea: true, pts: [[12.45, 37.9], [12.2, 37.6], [11.3, 37.2], [10.5, 37.0], [10.32, 36.87]] },
    aen3: { f: 'TR', sea: true, pts: [[10.32, 36.87], [11.0, 37.3], [12.4, 38.0], [13.0, 38.5], [14.0, 39.6], [14.0, 40.6], [14.05, 40.84], [13.7, 41.0], [13.0, 41.2], [12.6, 41.5], [12.44, 41.64]] }
  };

  const EVENTS = [
    // ===== Heldensagen =====
    { id: 'goetter', t: T(1300), c: 'helden', k: 'goetter', key: true, title: 'Die Götter auf dem Olymp', date: 'Zeit der Sagen',
      at: [22.35, 40.08], z: 5,
      text: 'Nach dem Glauben der Griechen wohnen die zwölf großen Götter auf dem Olymp, dem höchsten Berg Griechenlands. Zeus herrscht mit dem Blitz, seine Frau Hera wacht über die Ehe, Poseidon über das Meer, Athene über Weisheit und Handwerk. Die Götter streiten, lieben und mischen sich in das Leben der Menschen ein. Ihre Kinder mit Sterblichen sind die Helden der Sagen.',
      result: 'Die Sagen erklären die Welt mit dem Wirken der Götter.', folge: 'Viele Wörter kommen daher: „Panik“ (vom Gott Pan), „Echo“, „Atlas“ oder „Museum“ (von den Musen).' },
    { id: 'herakles', t: T(1260), c: 'helden', k: 'monster', key: true, title: 'Die zwölf Arbeiten des Herakles', date: 'nach der Sage um 1260 v. Chr.',
      at: [22.80, 37.60], z: 7, route: 'herakles',
      text: 'Herakles, Sohn des Zeus, ist der stärkste aller Helden. Hera hasst ihn und schlägt ihn mit Wahnsinn. Zur Sühne muss er König Eurystheus von Tiryns zwölf Aufgaben erfüllen: Er erwürgt den Nemeischen Löwen, besiegt die vielköpfige Hydra von Lerna, fängt den Erymanthischen Eber und reinigt die Ställe des Augias an einem Tag, indem er zwei Flüsse hindurchleitet. Zuletzt holt er sogar den Höllenhund Kerberos aus der Unterwelt.',
      sides: [{ f: 'GR', who: 'Herakles', lead: 'im Dienst des Königs Eurystheus von Tiryns', force: 'allein, mit Keule, Bogen und Löwenfell' }],
      result: 'Herakles wird nach seinem Tod unter die Götter aufgenommen.', folge: 'Eine „Herkulesaufgabe“ ist bis heute eine fast unlösbare Arbeit. Die Römer nannten ihn Herkules.' },
    { id: 'minotaurus', t: T(1235), c: 'helden', k: 'monster', key: true, title: 'Theseus und der Minotaurus', date: 'nach der Sage um 1235 v. Chr.',
      at: [25.16, 35.30], z: 5, route: 'theseus',
      text: 'König Minos von Kreta zwingt Athen, alle neun Jahre sieben junge Männer und sieben junge Frauen zu schicken. Sie werden dem Minotaurus vorgeworfen, einem Ungeheuer, halb Mensch, halb Stier, das im Labyrinth des Palastes von Knossos haust. Der Königssohn Theseus fährt freiwillig mit. Die Königstochter Ariadne gibt ihm ein Wollknäuel; so findet er nach dem Kampf aus dem Labyrinth heraus. Auf der Heimfahrt lässt er Ariadne auf Naxos zurück.',
      sides: [{ f: 'GR', who: 'Athener', lead: 'Theseus', force: '14 junge Leute' }, { f: 'KR', who: 'Kreta', lead: 'König Minos', force: 'Minotaurus im Labyrinth' }],
      result: 'Athen ist befreit. Theseus wird König von Athen.', folge: 'Theseus vergisst, das weiße Segel zu setzen. Sein Vater Aigeus glaubt ihn tot und stürzt sich ins Meer, das seitdem Ägäis heißt. Den „Ariadnefaden“ nennt man bis heute einen Leitfaden aus einem Durcheinander. Wirklich gab es auf Kreta eine reiche Palastkultur, die heute „minoisch“ heißt (nach Minos).' },
    { id: 'argonauten', t: T(1225), c: 'helden', k: 'abenteuer', key: true, title: 'Jason und die Argonauten', date: 'nach der Sage um 1225 v. Chr.',
      at: [41.67, 42.15], z: 2, route: 'argo',
      text: 'Jason aus Iolkos soll das Goldene Vlies holen, das Fell eines goldenen Widders, das im fernen Kolchis am Schwarzen Meer hängt. Mit dem Schiff Argo und den besten Helden Griechenlands, darunter Herakles und der Sänger Orpheus, fährt er los. Am Bosporus entkommen sie knapp den zusammenschlagenden Felsen, den Symplegaden. In Kolchis hilft ihm die Königstochter Medea mit Zauberkraft: Jason spannt feuerspeiende Stiere ein und raubt das Vlies, das ein Drache bewacht.',
      sides: [{ f: 'GR', who: 'Argonauten', lead: 'Jason', force: 'ca. 50 Helden auf der Argo' }, { f: 'KO', who: 'Kolchis', lead: 'König Aietes', force: 'Drache, feuerspeiende Stiere' }],
      result: 'Jason kehrt mit dem Vlies und Medea zurück.', folge: 'Die Sage spiegelt die Seefahrt der Griechen ins Schwarze Meer. Gold wurde in Kolchis tatsächlich mit Schaffellen aus Flüssen gewaschen.' },
    { id: 'oedipus', t: T(1220), c: 'helden', k: 'sage', title: 'Ödipus und die Sphinx', date: 'nach der Sage um 1220 v. Chr.',
      at: [23.32, 38.32], z: 7,
      text: 'Das Orakel von Delphi sagt König Laios von Theben, sein Sohn werde ihn töten. Er lässt das Kind aussetzen, doch es überlebt und wächst als Ödipus in Korinth auf. Unwissend erschlägt Ödipus seinen Vater bei einem Streit. Vor Theben löst er das Rätsel der Sphinx: „Was geht morgens auf vier, mittags auf zwei und abends auf drei Beinen?“ Antwort: der Mensch. Zum Dank wird er König und heiratet die Witwe – seine eigene Mutter.',
      result: 'Als die Wahrheit herauskommt, blendet sich Ödipus und geht in die Verbannung.', folge: 'Die Dichter Athens machten daraus berühmte Tragödien (Sophokles). Seine Söhne kämpfen später gegeneinander („Sieben gegen Theben“).' },
    { id: 'delphi', t: T(1215), c: 'helden', k: 'goetter', title: 'Das Orakel von Delphi', date: 'Zeit der Sagen',
      at: [22.50, 38.48], z: 7,
      text: 'In Delphi soll Apollon den Drachen Python getötet haben. Hier galt der „Nabel der Welt“. Die Priesterin Pythia sitzt auf einem Dreifuß und verkündet Sprüche des Gottes, die oft doppeldeutig sind. Könige und Helden fragen hier um Rat, bevor sie etwas Großes beginnen.',
      result: 'Delphi wird das wichtigste Heiligtum der Griechen.', folge: 'Über dem Eingang stand: „Erkenne dich selbst“.' },
    { id: 'zankapfel', t: T(1200), c: 'helden', k: 'goetter', key: true, title: 'Der Zankapfel und das Urteil des Paris', date: 'nach der Sage um 1200 v. Chr.',
      at: [26.6, 39.75], z: 5,
      text: 'Zur Hochzeit des Helden Peleus mit der Meeresgöttin Thetis ist Eris, die Göttin des Streits, nicht eingeladen. Aus Rache wirft sie einen goldenen Apfel mit der Aufschrift „Der Schönsten“ unter die Gäste. Hera, Athene und Aphrodite streiten darum. Zeus lässt den trojanischen Prinzen Paris entscheiden. Aphrodite verspricht ihm die schönste Frau der Welt – und bekommt den Apfel.',
      result: 'Paris ist Aphrodite verpflichtet, Hera und Athene hassen Troja.', folge: 'Ein „Zankapfel“ ist bis heute der Grund für einen Streit.' },
    // ===== Trojanischer Krieg =====
    { id: 'helena', t: T(1195), c: 'troja', k: 'politik', key: true, title: 'Paris entführt Helena', date: 'nach der Sage 1195 v. Chr.',
      at: [22.43, 37.07], z: 4, route: 'helena',
      text: 'Die schönste Frau der Welt ist Helena, Frau des Königs Menelaos von Sparta. Paris besucht Sparta als Gast und fährt mit Helena und den Schätzen des Palastes nach Troja. Ob sie freiwillig mitgeht, erzählen die Sagen verschieden. Alle Fürsten, die einst um Helena geworben hatten, hatten geschworen, ihrem Ehemann zu helfen.',
      result: 'Menelaos ruft die Griechen zum Krieg gegen Troja.' },
    { id: 'aulis', t: T(1194, 6), c: 'troja', k: 'feldzug', key: true, title: 'Die Flotte in Aulis', date: 'nach der Sage 1194 v. Chr.',
      at: [23.60, 38.43], z: 4, route: 'flotte',
      text: 'In Aulis sammelt sich die größte Flotte der Sage. Agamemnon, König von Mykene und Bruder des Menelaos, führt das Heer. Dabei sind Achilleus, der beste Kämpfer, der listige Odysseus von Ithaka und der alte Nestor von Pylos. Doch die Göttin Artemis schickt Windstille. Agamemnon soll seine Tochter Iphigenie opfern; nach einer Fassung rettet die Göttin sie im letzten Augenblick.',
      sides: [{ f: 'GR', who: 'Achaier (Griechen)', lead: 'Agamemnon, Menelaos, Achilleus, Odysseus, Nestor, Aias', force: '1186 Schiffe laut Homers „Schiffskatalog“' }],
      result: 'Der Wind dreht, die Flotte segelt nach Troja.' },
    { id: 'landung', t: T(1193), c: 'troja', k: 'land', title: 'Landung vor Troja', date: 'nach der Sage 1193 v. Chr.',
      at: [26.17, 39.99], z: 7,
      text: 'Die Griechen landen am Strand vor Troja. Wer als Erster an Land springt, muss sterben, sagt ein Orakel: Protesilaos wagt es und fällt. Troja hat hohe, von Göttern gebaute Mauern. Die Griechen können die Stadt nicht stürmen und schlagen ein Lager am Strand auf.',
      sides: [{ f: 'GR', who: 'Achaier', lead: 'Agamemnon', force: 'nach Homer über 100 000 Krieger' }, { f: 'TR', who: 'Troer und Verbündete', lead: 'König Priamos, Hektor', force: 'nach Homer ca. 50 000 (1000 Lagerfeuer mit je 50 Kriegern)' }],
      result: 'Eine zehnjährige Belagerung beginnt.' },
    { id: 'belagerung', t: T(1190), c: 'troja', k: 'belagerung', title: 'Neun Jahre Belagerung', date: 'nach der Sage 1193–1185 v. Chr.',
      at: [26.24, 39.96], z: 6,
      text: 'Jahrelang plündern die Griechen die Städte rund um Troja, auf Lesbos, Tenedos und in der Troas. Achilleus zieht von Ort zu Ort. Troja erhält Hilfe von Verbündeten: Lykier, Thraker, später die Amazonenkönigin Penthesilea und der Äthiopierkönig Memnon.',
      sides: [{ f: 'GR', who: 'Achaier', lead: 'Achilleus', force: 'Raubzüge mit Schiffen' }, { f: 'TV', who: 'Verbündete Trojas', lead: 'Sarpedon (Lykier), Rhesos (Thraker)', force: 'Hilfstruppen aus Kleinasien und Thrakien' }],
      result: 'Keine Seite kann siegen.' },
    { id: 'zorn', t: T(1185, 3), c: 'troja', k: 'sage', key: true, title: 'Der Zorn des Achilleus', date: 'nach der Sage 1185 v. Chr. (Beginn der Ilias)',
      at: [26.17, 39.99], z: 7,
      text: 'Hier beginnt Homers „Ilias“: Agamemnon nimmt Achilleus seine Beutesklavin Briseis weg. Beleidigt zieht sich Achilleus mit seinen Kriegern zurück. Ohne ihn verlieren die Griechen Schlacht um Schlacht, Hektor treibt sie bis zu den Schiffen. Da schickt Achilleus seinen Freund Patroklos in seiner Rüstung in den Kampf. Hektor tötet Patroklos.',
      result: 'Achilleus kehrt in den Kampf zurück – voller Wut und Trauer.', folge: 'Die Ilias erzählt nur rund 50 Tage aus dem zehnten Kriegsjahr.' },
    { id: 'hektor', t: T(1185, 4), c: 'troja', k: 'land', key: true, title: 'Achilleus gegen Hektor', date: 'nach der Sage 1185 v. Chr.',
      at: [26.24, 39.94], z: 8,
      text: 'Achilleus treibt die Troer in die Stadt zurück. Nur Hektor, der älteste Sohn des Priamos, bleibt vor dem Tor. Er flieht dreimal um die Mauern, dann stellt er sich und fällt. Achilleus schleift den Toten hinter seinem Wagen her. Nachts kommt der alte König Priamos heimlich ins Lager und bittet um den Leichnam seines Sohnes. Achilleus weint mit ihm und gibt Hektor heraus.',
      sides: [{ f: 'GR', who: 'Achaier', lead: 'Achilleus', force: '' }, { f: 'TR', who: 'Troja', lead: 'Hektor', force: '' }],
      result: 'Mit Hektors Begräbnis endet die Ilias.' },
    { id: 'achilles', t: T(1184, 2), c: 'troja', k: 'sage', title: 'Der Tod des Achilleus', date: 'nach der Sage 1184 v. Chr.',
      at: [26.20, 39.97], z: 8,
      text: 'Als Kind hatte Thetis ihren Sohn in den Fluss Styx getaucht. Seitdem ist er unverwundbar – bis auf die Ferse, an der sie ihn festhielt. Paris schießt einen Pfeil ab, den der Gott Apollon lenkt, und trifft Achilleus genau dort.',
      result: 'Der größte Held der Griechen ist tot.', folge: 'Die „Achillesferse“ ist bis heute eine verwundbare Stelle. Auch die Achillessehne ist nach ihm benannt.' },
    { id: 'pferd', t: T(1184, 6), c: 'troja', k: 'brand', key: true, title: 'Das Trojanische Pferd', date: 'nach der Sage 1184 v. Chr.',
      at: [26.24, 39.96], z: 7,
      text: 'Odysseus hat eine List: Die Griechen bauen ein riesiges hölzernes Pferd, in dessen Bauch sich Krieger verstecken. Dann segeln sie scheinbar ab und verstecken sich hinter der Insel Tenedos. Die Troer ziehen das Pferd als Geschenk in die Stadt, obwohl die Seherin Kassandra und der Priester Laokoon warnen. Nachts klettern die Krieger heraus und öffnen die Tore. Troja wird zerstört, Priamos getötet, Helena kehrt zu Menelaos zurück.',
      sides: [{ f: 'GR', who: 'Achaier', lead: 'Odysseus (List), Agamemnon', force: 'ca. 30–40 Krieger im Pferd' }, { f: 'TR', who: 'Troja', lead: 'Priamos', force: '' }],
      result: 'Troja fällt nach zehn Jahren Krieg.', folge: 'Ein „Trojaner“ ist heute auch ein Computerprogramm, das sich als harmlos tarnt.' },
    // ===== Heimkehr =====
    { id: 'agamemnon', t: T(1184, 9), c: 'heimkehr', k: 'sage', title: 'Agamemnons Heimkehr', date: 'nach der Sage 1184 v. Chr.',
      at: [22.76, 37.73], z: 5, route: 'agamemnon',
      text: 'Agamemnon kehrt mit der Seherin Kassandra nach Mykene zurück. Seine Frau Klytaimnestra hat ihm die Opferung Iphigenies nie verziehen. Sie und ihr Geliebter Aigisthos ermorden ihn beim Bad. Jahre später rächt sein Sohn Orestes den Vater.',
      result: 'Das Haus des Agamemnon versinkt in Blutrache.', folge: 'Der Dichter Aischylos schrieb darüber die Tragödien-Reihe „Orestie“. Eine prächtige Goldmaske aus Mykene wird „Maske des Agamemnon“ genannt, ist aber rund 300 Jahre älter.' },
    { id: 'menelaos', t: T(1183), c: 'heimkehr', k: 'abenteuer', title: 'Menelaos und Helena in Ägypten', date: 'nach der Sage 1184–1176 v. Chr.',
      at: [29.88, 31.21], z: 3, route: 'menelaos',
      text: 'Ein Sturm treibt Menelaos und Helena nach Ägypten. Auf der Insel Pharos überlistet Menelaos den Meeresgreis Proteus, der sich in Löwe, Schlange und Wasser verwandelt, und erfährt den Weg nach Hause. Erst nach acht Jahren erreichen sie Sparta.',
      result: 'Helena lebt wieder als Königin in Sparta.' },
    { id: 'kikonen', t: T(1184, 8), c: 'heimkehr', k: 'abenteuer', key: true, title: 'Odysseus bricht auf', date: 'nach der Sage 1184 v. Chr.',
      at: [11.1, 33.85], z: 1.6, route: 'od1',
      text: 'Hier beginnt Homers „Odyssee“, die zehn Jahre Irrfahrt des Odysseus. Mit zwölf Schiffen verlässt er Troja. Bei den Kikonen in Thrakien plündern seine Männer und verlieren viele Kameraden. Am Kap Malea packt sie ein Sturm und treibt sie neun Tage übers Meer – zu den Lotophagen. Wer von ihrer Lotosfrucht isst, vergisst die Heimat. Odysseus muss seine Männer mit Gewalt zurück auf die Schiffe bringen.',
      sides: [{ f: 'GR', who: 'Odysseus und seine Gefährten', lead: 'Odysseus', force: '12 Schiffe' }],
      result: 'Die Irrfahrt in unbekannte Meere beginnt.', folge: 'Eine „Odyssee“ ist heute eine lange, abenteuerliche Reise.' },
    { id: 'polyphem', t: T(1183, 1), c: 'heimkehr', k: 'monster', key: true, title: 'Der Kyklop Polyphem', date: 'nach der Sage 1183 v. Chr.',
      at: [15.17, 37.56], z: 5, route: 'od2',
      text: 'Auf der Insel der Kyklopen, einäugiger Riesen, geraten Odysseus und zwölf Männer in die Höhle des Polyphem, eines Sohnes des Poseidon. Er sperrt sie ein und frisst jeden Tag zwei von ihnen. Odysseus nennt sich „Niemand“, macht den Riesen mit Wein betrunken und sticht ihm mit einem glühenden Pfahl das Auge aus. Als Polyphem um Hilfe schreit, „Niemand tut mir etwas!“, kommt keiner. Unter dem Bauch der Schafe entkommen die Griechen.',
      result: 'Poseidon verfolgt Odysseus von nun an mit seinem Zorn.' },
    { id: 'aiolos', t: T(1183, 3), c: 'heimkehr', k: 'goetter', title: 'Der Windsack des Aiolos', date: 'nach der Sage 1183 v. Chr.',
      at: [14.95, 38.48], z: 5, route: 'od3',
      text: 'Der Windgott Aiolos schenkt Odysseus einen Sack, in dem alle Stürme eingeschlossen sind. Mit sanftem Westwind segeln sie bis in Sichtweite von Ithaka. Da schläft Odysseus ein. Seine Männer glauben, im Sack sei Gold, und öffnen ihn. Die Stürme brechen heraus und treiben die Schiffe zurück zu Aiolos, der sie nun fortjagt.',
      result: 'Die Heimat war so nah – und ist wieder fern.' },
    { id: 'kirke', t: T(1183, 6), c: 'heimkehr', k: 'goetter', key: true, title: 'Laistrygonen und die Zauberin Kirke', date: 'nach der Sage 1183–1182 v. Chr.',
      at: [13.05, 41.23], z: 5, route: 'od4',
      text: 'Die riesigen Laistrygonen zerschmettern elf der zwölf Schiffe mit Felsbrocken. Nur Odysseus entkommt. Auf der Insel Aiaia verwandelt die Zauberin Kirke seine Gefährten in Schweine. Mit einem Kraut, das ihm der Götterbote Hermes gibt, ist Odysseus gegen den Zauber geschützt und zwingt Kirke, die Männer zurückzuverwandeln.',
      result: 'Odysseus bleibt ein Jahr bei Kirke.' },
    { id: 'unterwelt', t: T(1182, 5), c: 'heimkehr', k: 'goetter', title: 'Reise in die Unterwelt', date: 'nach der Sage 1182 v. Chr.',
      at: [14.08, 40.84], z: 6, route: 'od5',
      text: 'Kirke schickt Odysseus in die Unterwelt zum Seher Teiresias. Er trifft dort die Seelen seiner Mutter und des Achilleus, der sagt, er wäre lieber ein armer Knecht auf Erden als König der Toten. Dann segelt Odysseus an den Sirenen vorbei, deren Gesang Seeleute ins Verderben lockt: Die Männer stopfen sich Wachs in die Ohren, Odysseus lässt sich an den Mast binden. In der Meerenge zwischen Skylla, einem sechsköpfigen Ungeheuer, und dem Strudel Charybdis verliert er sechs Männer.',
      result: 'Als die Gefährten die heiligen Rinder des Sonnengottes essen, zerschmettert Zeus das letzte Schiff. Nur Odysseus überlebt.', folge: 'Wer „zwischen Skylla und Charybdis“ steht, hat nur die Wahl zwischen zwei Übeln.' },
    { id: 'kalypso', t: T(1181), c: 'heimkehr', k: 'sage', title: 'Sieben Jahre bei Kalypso', date: 'nach der Sage 1181–1174 v. Chr.',
      at: [14.25, 36.05], z: 6,
      text: 'Auf der Insel Ogygia lebt die Nymphe Kalypso. Sie verliebt sich in Odysseus und verspricht ihm Unsterblichkeit, wenn er bleibt. Doch er sitzt jeden Tag am Strand und sehnt sich nach Penelope und Ithaka. Nach sieben Jahren befiehlt Zeus, ihn ziehen zu lassen. Odysseus baut ein Floß.',
      result: 'Odysseus bricht allein auf.' },
    { id: 'seevoelker', t: T(1177), c: 'heimkehr', k: 'archaeo', key: true, title: 'Was wirklich geschah: Die Seevölker', date: 'um 1200–1177 v. Chr. (Geschichte)',
      at: [32.60, 25.72], z: 1.3,
      text: 'Kein Sagen-Ereignis, sondern Geschichte: Um 1200 v. Chr. brechen im östlichen Mittelmeer die großen Reiche zusammen. Die Paläste von Mykene und Pylos brennen, das Hethiterreich zerfällt, Städte in Syrien werden zerstört. Wanderer und Plünderer, die Ägypter nennen sie „Seevölker“, ziehen übers Meer und an Land. Pharao Ramses III. besiegt sie um 1177 v. Chr. und lässt den Sieg im Tempel von Medinet Habu abbilden. Gründe waren wohl Dürren, Hunger, Erdbeben und Kriege.',
      sides: [{ f: 'AE', who: 'Ägypten', lead: 'Ramses III.', force: 'Flotte und Heer' }, { f: 'SV', who: 'Seevölker', lead: '', force: 'Schiffe, Familien mit Ochsenkarren' }],
      result: 'Die Welt der Paläste geht unter. Die Schrift (Linear B) wird vergessen.', folge: 'Die Erinnerung an die reiche Zeit vorher lebt in den Sagen weiter. Ein Volk der Seevölker, die Philister, gab dem Land Palästina seinen Namen.' },
    { id: 'phaeaken', t: T(1174, 3), c: 'heimkehr', k: 'abenteuer', title: 'Bei den Phäaken', date: 'nach der Sage 1174 v. Chr.',
      at: [19.92, 39.62], z: 5, route: 'od6',
      text: 'Poseidon zerschlägt das Floß, Odysseus rettet sich schwimmend an die Küste der Phäaken. Die Königstochter Nausikaa findet ihn am Strand. Beim Festmahl erzählt Odysseus seine Abenteuer – so erfahren wir sie in der Odyssee. Die Phäaken bringen ihn im Schlaf mit einem Zauberschiff nach Ithaka.',
      result: 'Nach zwanzig Jahren ist Odysseus wieder zu Hause.' },
    { id: 'freier', t: T(1174, 5), c: 'heimkehr', k: 'sage', key: true, title: 'Heimkehr nach Ithaka', date: 'nach der Sage 1174 v. Chr.',
      at: [20.68, 38.40], z: 7,
      text: 'In Odysseus’ Palast haben sich über hundert Freier breitgemacht. Sie wollen Penelope heiraten und prassen von seinem Besitz. Penelope hält sie hin: Sie webt tagsüber ein Leichentuch und trennt es nachts wieder auf. Odysseus kommt als Bettler verkleidet. Nur sein alter Hund Argos erkennt ihn. Bei einem Wettkampf spannt er als Einziger seinen Bogen und schießt durch zwölf Axtringe. Mit seinem Sohn Telemachos besiegt er die Freier.',
      sides: [{ f: 'GR', who: 'Odysseus', lead: 'Odysseus, Telemachos', force: 'mit zwei treuen Hirten' }, { f: 'N', who: 'Die Freier', lead: 'Antinoos', force: '108 Freier' }],
      result: 'Odysseus und Penelope sind wieder vereint.' },
    { id: 'aeneas', t: T(1184, 7), c: 'heimkehr', k: 'abenteuer', key: true, title: 'Aeneas flieht aus Troja', date: 'nach der Sage 1184–1177 v. Chr.',
      at: [12.5, 37.95], z: 1.6, route: 'aen1',
      text: 'Der Troer Aeneas, Sohn der Göttin Aphrodite, flieht aus dem brennenden Troja. Er trägt seinen alten Vater Anchises auf dem Rücken und führt seinen Sohn an der Hand. Mit 20 Schiffen sucht er eine neue Heimat. Ein Orakel schickt ihn nach Westen, in das Land seiner Ahnen. Über Thrakien, Delos, Kreta und Epirus kommt er nach Sizilien, wo Anchises stirbt.',
      sides: [{ f: 'TR', who: 'Überlebende Troer', lead: 'Aeneas', force: '20 Schiffe' }],
      result: 'Die Troer irren sieben Jahre übers Meer.', folge: 'Diese Sage erzählt der Römer Vergil um 20 v. Chr. in der „Aeneis“.' },
    { id: 'dido', t: T(1177, 4), c: 'heimkehr', k: 'sage', title: 'Aeneas und Dido', date: 'nach der Sage um 1177 v. Chr.',
      at: [10.32, 36.85], z: 5, route: 'aen2',
      text: 'Ein Sturm wirft Aeneas an die Küste Afrikas. Dort baut Königin Dido gerade die Stadt Karthago. Die beiden verlieben sich. Doch Jupiter erinnert Aeneas an seinen Auftrag, und er segelt heimlich davon. Dido verflucht ihn und tötet sich.',
      result: 'Aus dem Fluch wird nach der Sage die ewige Feindschaft zwischen Rom und Karthago.', folge: 'Die Sage ist nicht genau: Karthago wurde erst um 814 v. Chr. gegründet, Jahrhunderte nach Troja.' },
    { id: 'latium', t: T(1176), c: 'heimkehr', k: 'gruendung', key: true, title: 'Aeneas landet in Latium', date: 'nach der Sage um 1176 v. Chr.',
      at: [12.44, 41.66], z: 5, route: 'aen3',
      text: 'In Cumae führt die Seherin Sibylle Aeneas in die Unterwelt; dort zeigt ihm sein Vater die künftigen Helden Roms. Dann landet er an der Mündung des Tiber in Latium. Er kämpft gegen den König Turnus, heiratet Lavinia, die Tochter des Königs Latinus, und gründet die Stadt Lavinium.',
      sides: [{ f: 'TR', who: 'Troer', lead: 'Aeneas', force: '' }, { f: 'N', who: 'Rutuler', lead: 'Turnus', force: '' }],
      result: 'Nach der Sage stammen von Aeneas Romulus und Remus ab, die Gründer Roms.', folge: 'Die Römer sahen sich deshalb als Nachfahren der Troer. Kaiser Augustus führte seine Familie auf Aeneas zurück.' },
    // ===== Homer =====
    { id: 'dunkel', t: T(1100), c: 'homer', k: 'archaeo', title: 'Die „Dunklen Jahrhunderte“', date: 'um 1100–800 v. Chr. (Geschichte)',
      at: [22.76, 37.73], z: 3,
      text: 'Nach dem Untergang der Paläste leben die Griechen in kleinen Dörfern. Es gibt keine Schrift mehr, deshalb heißen diese Jahrhunderte „dunkel“. Griechen ziehen über die Ägäis an die Küste Kleinasiens (Ionien). Sänger tragen die Geschichten von Helden, Göttern und Troja mündlich weiter, von Generation zu Generation.',
      result: 'Die Sagen leben mündlich weiter.' },
    { id: 'alphabet', t: T(800), c: 'homer', k: 'kultur', key: true, title: 'Die Griechen lernen das Alphabet', date: 'um 800 v. Chr. (Geschichte)',
      at: [23.68, 38.42], z: 4,
      text: 'Von den Phönikern, Händlern aus dem heutigen Libanon, übernehmen die Griechen die Buchstabenschrift. Sie fügen Zeichen für Vokale hinzu: Das ist das erste vollständige Alphabet. Der Name kommt von den ersten Buchstaben: Alpha und Beta. Fast gleichzeitig gründen die Phöniker Karthago in Nordafrika (um 814 v. Chr.).',
      result: 'Jetzt können die Sagen aufgeschrieben werden.', folge: 'Aus dem griechischen Alphabet entstanden das lateinische, das wir heute benutzen, und das kyrillische.' },
    { id: 'olympia', t: T(776), c: 'homer', k: 'kultur', title: 'Die ersten Olympischen Spiele', date: '776 v. Chr. (Überlieferung)',
      at: [21.63, 37.64], z: 6,
      text: 'In Olympia feiern die Griechen zu Ehren des Zeus Wettkämpfe. Nach der Überlieferung beginnt 776 v. Chr. die Liste der Sieger. Die Sage sagt, Herakles selbst habe die Spiele gegründet. Während der Spiele herrscht Frieden zwischen allen griechischen Städten.',
      result: 'Ab hier zählen die Griechen ihre Jahre nach Olympiaden (Vierjahresabschnitten).' },
    { id: 'ilias', t: T(730), c: 'homer', k: 'dichtung', key: true, title: 'Homer dichtet die Ilias', date: 'um 730 v. Chr.',
      at: [27.14, 38.42], z: 4,
      text: 'Ein Dichter namens Homer fasst die Lieder über Troja zur „Ilias“ zusammen: über 15 000 Verse über den Zorn des Achilleus. Über Homer selbst wissen wir fast nichts. Sieben Städte stritten sich, seine Heimat zu sein, etwa Smyrna und Chios. Die Sage machte ihn zu einem blinden Sänger.',
      result: 'Die Ilias wird das wichtigste Buch der Griechen.', folge: 'Heinrich Schliemann las als Kind die Ilias und grub ab 1870 am Hügel Hisarlık in der Türkei. Er fand eine Stadt mit vielen Schichten. Heute gilt: Dort lag tatsächlich eine große Stadt der Bronzezeit, um 1180 v. Chr. zerstört. Ob es den Krieg der Sage gab, weiß niemand.' },
    { id: 'odyssee', t: T(700), c: 'homer', k: 'dichtung', key: true, title: 'Die Odyssee und Hesiod', date: 'um 700 v. Chr.',
      at: [23.10, 38.33], z: 4,
      text: 'Etwas später entsteht die „Odyssee“ über die Heimkehr des Odysseus, ebenfalls Homer zugeschrieben. Der Bauer und Dichter Hesiod aus Askra in Böotien schreibt die „Theogonie“: wie die Welt aus dem Chaos entstand und wie Zeus die Herrschaft der Götter gewann.',
      result: 'Ilias, Odyssee und Hesiod werden die Schulbücher Griechenlands.', folge: 'Bis heute werden Ilias und Odyssee gelesen und verfilmt. Die Römer Vergil und Ovid erzählten die Sagen neu.' },
    { id: 'peisistratos', t: T(550), c: 'homer', k: 'kultur', title: 'Homer wird aufgeschrieben', date: 'um 550 v. Chr.',
      at: [23.73, 37.98], z: 6,
      text: 'In Athen lässt der Herrscher Peisistratos, so wird erzählt, die Gesänge Homers sammeln und aufschreiben. Beim großen Fest der Panathenäen tragen Sänger (Rhapsoden) sie der Reihe nach vor. Kinder lernen sie in der Schule auswendig.',
      result: 'Die Sagen sind in der Form erhalten, in der wir sie heute lesen.' }
  ];

  const RULERS = [
    ['Helden der Griechen', 'Herakles', -1270, -1240, 'GR', 'stärkster Held, Sohn des Zeus'],
    ['Helden der Griechen', 'Theseus', -1240, -1205, 'GR', 'Held und König von Athen'],
    ['Helden der Griechen', 'Jason', -1230, -1210, 'GR', 'Anführer der Argonauten, aus Iolkos'],
    ['Helden der Griechen', 'Ödipus', -1225, -1205, 'GR', 'König von Theben'],
    ['Helden der Griechen', 'Agamemnon', -1200, -1184, 'GR', 'König von Mykene, Heerführer vor Troja'],
    ['Helden der Griechen', 'Menelaos', -1200, -1170, 'GR', 'König von Sparta, Mann der Helena'],
    ['Helden der Griechen', 'Achilleus', -1194, -1184, 'GR', 'bester Krieger, aus Phthia'],
    ['Helden der Griechen', 'Odysseus', -1194, -1170, 'GR', 'König von Ithaka, der Listenreiche'],
    ['Helden der Griechen', 'Penelope', -1194, -1170, 'GR', 'Frau des Odysseus'],
    ['Helden der Griechen', 'Nestor', -1200, -1180, 'GR', 'alter König von Pylos'],
    ['Helden der Griechen', 'Orestes', -1176, -1170, 'GR', 'Sohn Agamemnons'],
    ['Troja', 'Priamos', -1210, -1184, 'TR', 'König von Troja'],
    ['Troja', 'Hektor', -1194, -1185, 'TR', 'ältester Sohn, bester Kämpfer Trojas'],
    ['Troja', 'Paris', -1200, -1184, 'TR', 'Prinz, entführt Helena'],
    ['Troja', 'Helena', -1195, -1184, 'TR', 'die schönste Frau, aus Sparta'],
    ['Troja', 'Kassandra', -1194, -1184, 'TR', 'Seherin, der niemand glaubt'],
    ['Troja', 'Aeneas', -1194, -1170, 'TR', 'Held, Stammvater der Römer'],
    ['Andere', 'Minos', -1270, -1235, 'KR', 'König von Kreta'],
    ['Andere', 'Aietes', -1240, -1220, 'KO', 'König von Kolchis'],
    ['Andere', 'Medea', -1230, -1215, 'KO', 'Zauberin, Tochter des Aietes'],
    ['Andere', 'Dido', -1180, -1177, 'PH', 'Königin von Karthago (in der Sage)'],
    ['Geschichte', 'Ramses II.', -1279, -1213, 'AE', 'Pharao'],
    ['Geschichte', 'Hattusili III.', -1267, -1237, 'HE', 'König der Hethiter'],
    ['Geschichte', 'Ramses III.', -1186, -1155, 'AE', 'Pharao, Sieger über die Seevölker'],
    ['Geschichte', 'Homer', -750, -700, 'GR', 'Dichter der Ilias und Odyssee'],
    ['Geschichte', 'Hesiod', -710, -670, 'GR', 'Dichter der Göttersagen'],
    ['Geschichte', 'Peisistratos', -561, -527, 'GR', 'Herrscher von Athen']
  ];
  const RULER_GROUPS = [['Helden der Griechen', 'GR'], ['Troja', 'TR'], ['Andere', 'KO'], ['Geschichte', 'AE']];
  const RULER_NOTES = { 'Helden der Griechen': 'Gestalten der Sage; die Jahre folgen der antiken Zählung.', 'Geschichte': 'Wirkliche Personen der Geschichte.' };

  const OVERVIEW = {
    helden: {
      title: 'Heldensagen (Zeit vor Troja)',
      ursachen: ['Die Griechen erklärten sich die Welt mit Göttern und Helden.', 'Viele Sagen erinnern an die reiche Bronzezeit mit Palästen in Mykene, Pylos, Theben und auf Kreta.'],
      verlauf: ['Herakles erfüllt zwölf Aufgaben.', 'Theseus besiegt den Minotaurus auf Kreta.', 'Jason holt mit den Argonauten das Goldene Vlies.', 'Ödipus löst das Rätsel der Sphinx.', 'Der Zankapfel führt zum Urteil des Paris.'],
      folgen: ['Die Helden werden Vorbilder für die Griechen.', 'Viele Redewendungen: Herkulesaufgabe, Ariadnefaden, Zankapfel.'],
      merksatz: 'Götter auf dem Olymp, Helden auf der Erde – dazwischen spielen die Sagen.'
    },
    troja: {
      title: 'Der Trojanische Krieg (nach der Sage 1194–1184 v. Chr.)',
      ursachen: ['Paris entführt Helena, die Frau des Menelaos.', 'Die Griechen haben geschworen, Menelaos zu helfen.'],
      verlauf: ['Die Flotte sammelt sich in Aulis.', 'Neun Jahre Belagerung.', 'Im zehnten Jahr: Zorn des Achilleus, Tod des Patroklos und Hektors (die Ilias).', 'Achilleus stirbt durch einen Pfeil in die Ferse.', 'Mit dem Trojanischen Pferd erobern die Griechen die Stadt.'],
      folgen: ['Troja wird zerstört.', 'Die Heimkehr der Helden wird zum nächsten Abenteuer.'],
      merksatz: 'Zehn Jahre Krieg, eine List: das Trojanische Pferd.'
    },
    heimkehr: {
      title: 'Irrfahrten und Heimkehr (nach der Sage 1184–1174 v. Chr.)',
      ursachen: ['Die Götter zürnen den Siegern, Poseidon verfolgt Odysseus.'],
      verlauf: ['Agamemnon wird bei seiner Heimkehr ermordet.', 'Odysseus irrt zehn Jahre: Polyphem, Aiolos, Kirke, Unterwelt, Sirenen, Skylla und Charybdis, Kalypso.', 'Aeneas flieht aus Troja über Karthago nach Latium.', 'Geschichte: Um 1200 v. Chr. brechen die Reiche des Mittelmeers zusammen.'],
      folgen: ['Odysseus besiegt die Freier und ist wieder mit Penelope vereint.', 'Aeneas wird zum Stammvater der Römer.'],
      merksatz: 'Eine Odyssee ist eine lange Irrfahrt – wie die des Odysseus.'
    },
    homer: {
      title: 'Wie Homer die Sagen aufschrieb (1100–550 v. Chr.)',
      ursachen: ['Nach dem Ende der Paläste gibt es keine Schrift; Sänger erzählen die Sagen mündlich weiter.', 'Um 800 v. Chr. übernehmen die Griechen das Alphabet der Phöniker.'],
      verlauf: ['776 v. Chr.: erste Olympische Spiele.', 'Um 730 v. Chr.: Homers Ilias.', 'Um 700 v. Chr.: Odyssee und Hesiods Göttersagen.', 'Um 550 v. Chr.: In Athen werden Homers Gesänge gesammelt.'],
      folgen: ['Die Sagen werden zum gemeinsamen Erbe aller Griechen und später Europas.', 'Ab 1870 sucht Heinrich Schliemann Troja und findet eine bronzezeitliche Stadt.'],
      merksatz: 'Erst erzählt, dann gedichtet, dann aufgeschrieben: So kamen die Sagen zu uns.'
    }
  };

  const QUIZ = [
    { c: 'helden', type: 'mc', q: 'Wo wohnten nach dem Glauben der Griechen die Götter?', a: ['Auf dem Olymp', 'In Delphi', 'Auf Kreta', 'In Troja'], ok: 0, ev: 'goetter', why: 'Der Olymp ist der höchste Berg Griechenlands.' },
    { c: 'helden', type: 'mc', q: 'Was bekam Theseus von Ariadne, um aus dem Labyrinth zu finden?', a: ['Ein Wollknäuel', 'Eine Fackel', 'Eine Landkarte', 'Ein Zauberschwert'], ok: 0, ev: 'minotaurus', why: 'Daher kommt das Wort „Ariadnefaden“.' },
    { c: 'helden', type: 'where', q: 'Tippe auf Knossos, wo der Minotaurus im Labyrinth hauste.', a: ['knossos', 'mykene', 'athen', 'delphi'], ok: 0, ev: 'minotaurus', why: 'Knossos auf Kreta hatte einen riesigen Palast mit vielen Gängen.' },
    { c: 'helden', type: 'mc', q: 'Was suchten Jason und die Argonauten?', a: ['Das Goldene Vlies', 'Den Heiligen Gral', 'Den Zankapfel', 'Die Büchse der Pandora'], ok: 0, ev: 'argonauten', why: 'Das goldene Widderfell hing in Kolchis am Schwarzen Meer.' },
    { c: 'helden', type: 'mc', q: 'Wem gab Paris den goldenen Apfel?', a: ['Aphrodite', 'Hera', 'Athene', 'Artemis'], ok: 0, ev: 'zankapfel', why: 'Aphrodite versprach ihm die schönste Frau der Welt: Helena.' },
    { c: 'troja', type: 'mc', q: 'Warum zogen die Griechen nach der Sage gegen Troja?', a: ['Paris hatte Helena entführt.', 'Troja hatte Athen angegriffen.', 'Sie wollten das Goldene Vlies.', 'Wegen einer Hungersnot.'], ok: 0, ev: 'helena', why: 'Helena war die Frau des Menelaos von Sparta.' },
    { c: 'troja', type: 'where', q: 'Tippe auf Troja.', a: ['troja', 'mykene', 'sparta', 'ithaka'], ok: 0, ev: 'landung', why: 'Troja lag an der Nordwestküste Kleinasiens, nahe den Dardanellen.' },
    { c: 'troja', type: 'mc', q: 'Wer war der Anführer des griechischen Heeres?', a: ['Agamemnon', 'Odysseus', 'Achilleus', 'Priamos'], ok: 0, ev: 'aulis', why: 'Agamemnon war König von Mykene und Bruder des Menelaos.' },
    { c: 'troja', type: 'mc', q: 'Wo war Achilleus verwundbar?', a: ['An der Ferse', 'Am Herzen', 'Am Kopf', 'An der Schulter'], ok: 0, ev: 'achilles', why: 'Dort hielt ihn seine Mutter fest, als sie ihn in den Fluss Styx tauchte.' },
    { c: 'troja', type: 'mc', q: 'Wie eroberten die Griechen Troja?', a: ['Mit einem hölzernen Pferd voller Krieger', 'Mit einem Tunnel', 'Durch Aushungern', 'Mit Kriegselefanten'], ok: 0, ev: 'pferd', why: 'Die List des Odysseus: das Trojanische Pferd.' },
    { c: 'heimkehr', type: 'mc', q: 'Welchen Namen nannte Odysseus dem Kyklopen Polyphem?', a: ['Niemand', 'Achilleus', 'Zeus', 'Ithaka'], ok: 0, ev: 'polyphem', why: 'So rief Polyphem: „Niemand tut mir etwas!“, und keiner half ihm.' },
    { c: 'heimkehr', type: 'where', q: 'Tippe auf Ithaka, die Heimat des Odysseus.', a: ['ithaka', 'troja', 'scheria', 'kirke'], ok: 0, ev: 'freier', why: 'Ithaka ist eine kleine Insel im Ionischen Meer.' },
    { c: 'heimkehr', type: 'mc', q: 'Wie kam Odysseus sicher an den Sirenen vorbei?', a: ['Er ließ sich an den Mast binden.', 'Er sang lauter als sie.', 'Er fuhr nachts.', 'Er tötete sie.'], ok: 0, ev: 'unterwelt', why: 'Seine Männer hatten Wachs in den Ohren.' },
    { c: 'heimkehr', type: 'mc', q: 'Wie lange dauerte die Irrfahrt des Odysseus?', a: ['10 Jahre', '1 Jahr', '3 Jahre', '30 Jahre'], ok: 0, ev: 'freier', why: 'Mit dem Krieg war er 20 Jahre fort.' },
    { c: 'heimkehr', type: 'mc', q: 'Welcher Troer wurde nach der Sage Stammvater der Römer?', a: ['Aeneas', 'Hektor', 'Paris', 'Priamos'], ok: 0, ev: 'latium', why: 'Von Aeneas stammen nach der Sage Romulus und Remus ab.' },
    { c: 'heimkehr', type: 'mc', q: 'Was geschah um 1200 v. Chr. wirklich im östlichen Mittelmeer?', a: ['Große Reiche und Paläste brachen zusammen.', 'Rom wurde gegründet.', 'Alexander eroberte Persien.', 'Die Olympischen Spiele begannen.'], ok: 0, ev: 'seevoelker', why: 'Mykene, Pylos und das Hethiterreich gingen unter; die Ägypter kämpften gegen die „Seevölker“.' },
    { c: 'homer', type: 'mc', q: 'Von wem übernahmen die Griechen das Alphabet?', a: ['Von den Phönikern', 'Von den Ägyptern', 'Von den Römern', 'Von den Persern'], ok: 0, ev: 'alphabet', why: 'Die Griechen fügten Zeichen für Vokale hinzu.' },
    { c: 'homer', type: 'mc', q: 'Welche beiden Werke werden Homer zugeschrieben?', a: ['Ilias und Odyssee', 'Aeneis und Metamorphosen', 'Theogonie und Werke und Tage', 'Orestie und Ödipus'], ok: 0, ev: 'ilias', why: 'Die Ilias erzählt vom Krieg um Troja, die Odyssee von der Heimkehr des Odysseus.' },
    { c: 'homer', type: 'when', q: 'Wann fanden nach der Überlieferung die ersten Olympischen Spiele statt?', a: ['776 v. Chr.', '1184 v. Chr.', '480 v. Chr.', '44 v. Chr.'], ok: 0, ev: 'olympia', why: 'Die Liste der Sieger beginnt 776 v. Chr.' }
  ];

  window.HISTORY = {
    ID: 'sagen', TITLE: 'Griechische Sagen', ICON: '🏺',
    SUBTITLE: 'Helden, Troja, Odyssee und Aeneas · Jahre nach antiker Zählung', ALL_LABEL: '1300–550',
    VIEW: [23, 38.5, 1.25], VIEW_MOBILE: [22, 38.5], YEARS: 'signed', HOLD: 6, MAXZOOM: 24, RULER_GROUPS, RULER_NOTES,
    KINDS: { sage: ['📖', 'Sage'], goetter: ['⚡', 'Götter'], monster: ['🐉', 'Ungeheuer'], abenteuer: ['🧭', 'Abenteuer und Irrfahrt'],
      archaeo: ['🏺', 'Geschichte und Archäologie'], dichtung: ['📜', 'Dichtung'], kultur: ['📚', 'Kultur'], gruendung: ['🏙️', 'Gründung'] },
    OTHER_LABEL: 'Länder ohne Rolle in den Sagen',
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(1300), END: T(540)
  };
})();
