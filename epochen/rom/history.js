// Das Römische Reich: Königszeit, Republik, Kaiserzeit (753 v. Chr. – 476 n. Chr.)
// Zeitachse: T(Jahr v. Chr., Monat), A(Jahr n. Chr., Monat). Jahr 1 n. Chr. beginnt bei t = 0.
(function () {
  const T = (y, m = 1) => -y + (m - 1) / 12;
  const A = (y, m = 1) => y - 1 + (m - 1) / 12;

  const FACTIONS = {
    R:  { color: '#b3261e', name: 'Rom', short: 'Rom', bloc: 'rom' },
    RV: { color: '#efa79c', name: 'Verbündete und abhängige Staaten Roms', short: 'Roms Verbündete', bloc: 'rom' },
    RO: { color: '#8e3b8a', name: 'Oströmisches Reich', short: 'Ostrom', bloc: 'rom' },
    LA: { color: '#e0a95b', name: 'Latiner', short: 'Latiner' },
    ET: { color: '#2e7d6b', name: 'Etrusker', short: 'Etrusker' },
    SA: { color: '#8a6d3b', name: 'Italische Völker', short: 'Italiker' },
    GR: { color: '#3f7cc4', name: 'Griechen', short: 'Griechen' },
    HE: { color: '#d9b021', name: 'Hellenistische Reiche', short: 'Hellenist. Reiche' },
    KA: { color: '#7b3fa0', name: 'Karthago', short: 'Karthago' },
    PA: { color: '#33498c', name: 'Perser und Parther', short: 'Perser/Parther' },
    GA: { color: '#6aa84f', name: 'Kelten (Gallier)', short: 'Kelten' },
    GE: { color: '#5c6f2b', name: 'Germanen', short: 'Germanen' },
    HU: { color: '#7d6b5a', name: 'Hunnen', short: 'Hunnen' },
    IN: { color: '#16a085', name: 'Aufstand oder abgespaltenes Reich', short: 'Aufstand', hatch: true },
    N:  { color: '#cfc4a6', name: 'Selbstständige Staaten', short: 'Selbstständig' }
  };

  const PHASES = [
    { id: 'koenigszeit', name: 'Königszeit', short: 'Königszeit', from: T(753, 4), to: T(509, 13), color: '#c98a2b', view: [12.6, 41.85, 22],
      legend: { R: 'Rom unter seinen Königen', LA: 'Latiner (Nachbarn Roms in Latium)', ET: 'Etrusker', SA: 'Sabiner, Volsker, Samniten und andere Italiker',
        GR: 'Griechische Städte', KA: 'Karthager und Phöniker', GA: 'Kelten', PA: 'Perserreich (ab 550 v. Chr.)', N: 'Selbstständige Staaten (z. B. Ägypten)' } },
    { id: 'republik', name: 'Republik', short: 'Republik', from: T(509, 13), to: T(27, 1), color: '#b3261e', view: [14, 41, 2.2],
      legend: { R: 'Römisches Gebiet und Provinzen', RV: 'Bundesgenossen und abhängige Staaten Roms', LA: 'Latiner', ET: 'Etrusker', SA: 'Italische Völker (Samniten u. a.)',
        GR: 'Griechische Städte und Staaten', HE: 'Hellenistische Reiche (Nachfolger Alexanders)', KA: 'Karthago', PA: 'Perser, später Parther', GA: 'Kelten (Gallier)',
        GE: 'Germanen', IN: 'Abfall von Rom (z. B. zu Hannibal) oder Aufstand', N: 'Selbstständige Staaten' } },
    { id: 'kaiserzeit', name: 'Kaiserzeit', short: 'Kaiserzeit', from: T(27, 1), to: A(476, 13), color: '#6b2d7a', view: [14, 43, 1.1],
      legend: { R: 'Römisches Reich (ab 395: Westrom)', RO: 'Oströmisches Reich (ab 395)', RV: 'Abhängige Königreiche (Klientelstaaten)', PA: 'Parther, ab 224 Sassaniden (Perser)',
        GE: 'Germanen und germanische Reiche', HU: 'Hunnen', IN: 'Aufstand oder abgespaltenes Reich (z. B. Gallisches Sonderreich, Palmyra)', HE: 'Hellenistische Reiche',
        GA: 'Kelten', N: 'Selbstständige Staaten' } }
  ];

  // ---------- Regionen: [Beginn, Partei] ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const OST = [A(395), 'RO'];
  // Italien
  set('rom', [[T(753), 'R']]);
  set('veji', [[T(753), 'ET'], [T(396), 'R']]);
  set('latium', [[T(753), 'LA'], [T(493), 'RV'], [T(340), 'LA'], [T(338), 'R'], [A(476, 9), 'GE']]);
  set('volsker', [[T(753), 'SA'], [T(338), 'R'], [A(476, 9), 'GE']]);
  set('aequer', [[T(753), 'SA'], [T(304), 'R'], [A(476, 9), 'GE']]);
  set('sabiner', [[T(753), 'SA'], [T(290), 'R'], [A(476, 9), 'GE']]);
  set('etrurien', [[T(753), 'ET'], [T(280), 'RV'], [T(89), 'R'], [A(476, 9), 'GE']]);
  set('umbrien', [[T(753), 'SA'], [T(295), 'RV'], [T(89), 'R'], [A(476, 9), 'GE']]);
  set('picenum', [[T(753), 'SA'], [T(268), 'R'], [A(476, 9), 'GE']]);
  set('samnium', [[T(753), 'SA'], [T(290), 'RV'], [T(216, 9), 'IN'], [T(209), 'RV'], [T(91), 'IN'], [T(88), 'R'], [A(476, 9), 'GE']]);
  set('kampanien', [[T(753), 'ET'], [T(424), 'SA'], [T(338), 'RV'], [T(216, 9), 'IN'], [T(211), 'R'], [A(476, 9), 'GE']]);
  set('apulien', [[T(753), 'SA'], [T(318), 'RV'], [T(216, 9), 'IN'], [T(209), 'RV'], [T(89), 'R'], [A(476, 9), 'GE']]);
  set('lukanien', [[T(753), 'SA'], [T(272), 'RV'], [T(89), 'R'], [A(476, 9), 'GE']]);
  set('bruttium', [[T(753), 'SA'], [T(272), 'RV'], [T(216, 9), 'IN'], [T(203), 'R'], [A(476, 9), 'GE']]);
  set('grossgriechenland', [[T(753), '-'], [T(720), 'GR'], [T(272), 'RV'], [T(212), 'IN'], [T(209), 'RV'], [T(89), 'R'], [A(476, 9), 'GE']]);
  set('messapien', [[T(753), 'SA'], [T(266), 'RV'], [T(89), 'R'], [A(476, 9), 'GE']]);
  set('gallia_cisalpina', [[T(753), '-'], [T(600), 'ET'], [T(400), 'GA'], [T(222), 'R'], [T(218, 10), 'GA'], [T(191), 'R'], [A(476, 9), 'GE']]);
  set('venetien', [[T(753), '-'], [T(225), 'RV'], [T(89), 'R'], [A(476, 9), 'GE']]);
  set('ligurien', [[T(753), '-'], [T(180), 'R'], [A(476, 9), 'GE']]);
  set('sizilien_west', [[T(753), '-'], [T(735), 'KA'], [T(241, 3), 'R'], [A(468), 'GE']]);
  set('sizilien_ost', [[T(753), '-'], [T(733), 'GR'], [T(263), 'RV'], [T(214), 'IN'], [T(212), 'R'], [A(468), 'GE']]);
  set('sardinien', [[T(753), '-'], [T(540), 'KA'], [T(238), 'R'], [A(456), 'GE']]);
  set('korsika', [[T(753), '-'], [T(540), 'ET'], [T(238), 'R'], [A(456), 'GE']]);
  // Afrika und Ägypten
  set('africa', [[T(753), 'KA'], [T(146), 'R'], [A(439, 10), 'GE']]);
  set('numidien', [[T(753), '-'], [T(206), 'RV'], [T(46), 'R'], [A(435), 'GE']]);
  set('mauretanien', [[T(753), '-'], [T(105), 'RV'], [A(40), 'R'], [A(429, 5), 'GE']]);
  set('tripolitanien', [[T(753), 'KA'], [T(201), 'RV'], [T(46), 'R'], [A(455), 'GE']]);
  set('kyrenaika', [[T(753), '-'], [T(630), 'GR'], [T(322), 'HE'], [T(96), 'RV'], [T(74), 'R'], OST]);
  set('aegypten_unter aegypten_ober', [[T(753), 'N'], [T(525), 'PA'], [T(404), 'N'], [T(343), 'PA'], [T(332), 'HE'], [T(30, 8), 'R'], [A(270), 'IN'], [A(272), 'R'], OST]);
  set('marmarica sahara nubien ostwueste kaledonien hibernia skythen sarmaten jazygen kaukasien arabien oman', [[T(753), '-']]);
  // Hispanien
  set('hispania_ost', [[T(753), '-'], [T(226), 'RV'], [T(219, 10), 'KA'], [T(212), 'R'], [A(472), 'GE']]);
  set('hispania_suedost', [[T(753), '-'], [T(228), 'KA'], [T(209), 'R'], [A(472), 'GE']]);
  set('baetica', [[T(753), '-'], [T(237), 'KA'], [T(206), 'R'], [A(411), 'GE']]);
  set('lusitanien', [[T(753), '-'], [T(138), 'R'], [A(411), 'GE']]);
  set('gallaecien', [[T(753), '-'], [T(26), 'R'], [A(411), 'GE']]);
  set('kantabrien', [[T(753), '-'], [T(19), 'R'], [A(456), 'GE']]);
  set('keltiberien', [[T(753), '-'], [T(133), 'R'], [A(456), 'GE']]);
  set('balearen', [[T(753), '-'], [T(123), 'R'], [A(455), 'GE']]);
  // Gallien, Germanien, Britannien, Alpen
  set('narbonensis', [[T(753), 'GA'], [T(121), 'R'], [A(260), 'IN'], [A(274), 'R'], [A(470), 'GE']]);
  set('aquitanien', [[T(753), 'GA'], [T(56), 'R'], [A(260), 'IN'], [A(274), 'R'], [A(418), 'GE']]);
  set('gallia_zentral', [[T(753), 'GA'], [T(51), 'R'], [A(260), 'IN'], [A(274), 'R']]);
  set('belgica', [[T(753), 'GA'], [T(51), 'R'], [A(260), 'IN'], [A(274), 'R'], [A(457), 'GE']]);
  set('rheinland', [[T(753), 'GA'], [T(51), 'R'], [A(260), 'IN'], [A(274), 'R'], [A(455), 'GE']]);
  set('helvetier', [[T(753), 'GA'], [T(52), 'R'], [A(443), 'GE']]);
  set('raetien', [[T(753), '-'], [T(15), 'R']]);
  set('noricum', [[T(753), 'GA'], [T(16), 'R']]);
  set('germanien germanien_ost skandinavien', [[T(753), 'GE']]);
  set('britannien_sued', [[T(753), 'GA'], [A(43), 'R'], [A(260), 'IN'], [A(274), 'R'], [A(286), 'IN'], [A(296), 'R'], [A(410), '-']]);
  // Balkan und Griechenland
  set('illyrien', [[T(753), '-'], [T(229), 'RV'], [T(168), 'R']]);
  set('dalmatien', [[T(753), '-'], [T(33), 'R'], [A(6), 'IN'], [A(9, 8), 'R']]);
  set('pannonien', [[T(753), 'GA'], [T(12), 'R'], [A(6), 'IN'], [A(9, 8), 'R'], [A(433), 'HU'], [A(454), 'GE']]);
  set('moesien', [[T(753), '-'], [T(29), 'R'], OST]);
  set('dakien', [[T(753), '-'], [A(106), 'R'], [A(271), 'GE'], [A(400), 'HU'], [A(454), 'GE']]);
  set('thrakien', [[T(753), '-'], [T(342), 'HE'], [T(281), '-'], [T(11), 'RV'], [A(46), 'R'], OST]);
  set('makedonien', [[T(753), 'GR'], [T(359), 'HE'], [T(168, 6), 'RV'], [T(148), 'R'], OST]);
  set('thessalien', [[T(753), 'GR'], [T(352), 'HE'], [T(196), 'RV'], [T(146), 'R'], OST]);
  set('epirus', [[T(753), 'GR'], [T(167), 'R'], OST]);
  set('attika boiotien mittelgriechenland euboia peloponnes sparta', [[T(753), 'GR'], [T(338, 8), 'HE'], [T(196), 'RV'], [T(146), 'R'], OST]);
  set('kykladen nordaegaeis kreta', [[T(753), 'GR'], [T(146), 'R'], OST]);
  set('ostaegaeis', [[T(753), 'GR'], [T(517), 'PA'], [T(479), 'GR'], [T(334), 'HE'], [T(133), 'R'], OST]);
  set('rhodos', [[T(753), 'GR'], [T(167), 'RV'], [A(44), 'R'], OST]);
  set('zypern', [[T(753), 'GR'], [T(545), 'PA'], [T(332), 'HE'], [T(58), 'R'], OST]);
  // Kleinasien
  set('troas lydien karien phrygien', [[T(753), '-'], [T(546), 'PA'], [T(334), 'HE'], [T(133), 'R'], [T(88), 'IN'], [T(85), 'R'], OST]);
  set('bithynien', [[T(753), '-'], [T(546), 'PA'], [T(334), 'HE'], [T(88), 'IN'], [T(85), 'HE'], [T(74), 'R'], OST]);
  set('lykien', [[T(753), '-'], [T(546), 'PA'], [T(334), 'HE'], [T(167), 'RV'], [A(43), 'R'], OST]);
  set('pamphylien pisidien lykaonien hatti', [[T(753), '-'], [T(546), 'PA'], [T(333), 'HE'], [T(25), 'R'], OST]);
  set('galatien', [[T(753), '-'], [T(546), 'PA'], [T(333), 'HE'], [T(278), 'GA'], [T(64), 'RV'], [T(25), 'R'], OST]);
  set('paphlagonien', [[T(753), '-'], [T(546), 'PA'], [T(333), 'HE'], [T(63), 'RV'], [T(6), 'R'], OST]);
  set('pontus', [[T(753), '-'], [T(546), 'PA'], [T(302), 'HE'], [T(88), 'IN'], [T(63), 'R'], OST]);
  set('kappadokien', [[T(753), '-'], [T(546), 'PA'], [T(333), 'HE'], [T(95), 'RV'], [A(17), 'R'], OST]);
  set('kilikien', [[T(753), '-'], [T(546), 'PA'], [T(333), 'HE'], [T(67), 'R'], OST]);
  set('kommagene', [[T(753), '-'], [T(546), 'PA'], [T(333), 'HE'], [T(64), 'RV'], [A(72), 'R'], OST]);
  set('armenien', [[T(753), '-'], [T(550), 'PA'], [T(331), 'HE'], [T(189), '-'], [T(66), 'RV'], [A(114), 'R'], [A(117), 'RV'], [A(387), 'PA']]);
  set('atropatene', [[T(753), '-'], [T(550), 'PA']]);
  // Syrien und Levante
  set('syrien_kueste nordsyrien hamath damaskus phoenikien ituraea', [[T(753), '-'], [T(539), 'PA'], [T(332), 'HE'], [T(64), 'R'], [A(270), 'IN'], [A(272), 'R'], OST]);
  set('syrische_wueste', [[T(753), '-'], [A(17), 'RV'], [A(267), 'IN'], [A(272), 'R'], OST]);
  set('galilaea samaria juda scharon peraea philistaea', [[T(753), '-'], [T(539), 'PA'], [T(332), 'HE'], [T(63), 'RV'], [A(6), 'R'], [A(270), 'IN'], [A(272), 'R'], OST]);
  set('dekapolis basan ammon', [[T(753), '-'], [T(539), 'PA'], [T(332), 'HE'], [T(63), 'R'], OST]);
  set('edom moab negev sinai', [[T(753), '-'], [T(63), 'RV'], [A(106), 'R'], OST]);
  // Mesopotamien und Iran
  set('obermesopotamien', [[T(753), '-'], [T(539), 'PA'], [T(331), 'HE'], [T(130), 'PA'], [A(198), 'R'], OST]);
  set('mittlerer_euphrat', [[T(753), '-'], [T(539), 'PA'], [T(331), 'HE'], [T(141), 'PA'], [A(165), 'R'], [A(256), 'PA']]);
  set('assyrien babylonien sumer', [[T(753), '-'], [T(539), 'PA'], [T(331), 'HE'], [T(141), 'PA'], [A(116), 'R'], [A(117), 'PA']]);
  set('elam medien persis', [[T(753), '-'], [T(550), 'PA'], [T(331), 'HE'], [T(141), 'PA']]);

  // ---------- Beschriftungen [lon, lat, Text, Art, ab Zoom] ----------
  const LABELS = [
    [12.5, 42.6, 'ITALIEN', 'power', 1.6],
    [-4.0, 40.0, 'HISPANIEN', 'people', 0],
    [2.5, 47.0, 'GALLIEN', 'people', 0],
    [-1.5, 52.6, 'BRITANNIEN', 'people', 0.8],
    [10.5, 52.0, 'GERMANIEN', 'people', 0],
    [25.0, 46.2, 'DAKIEN', 'people', 1],
    [21.8, 39.3, 'GRIECHENLAND', 'people', 1.2],
    [32.5, 39.0, 'KLEINASIEN', 'people', 0.9],
    [37.0, 34.5, 'SYRIEN', 'people', 1.0],
    [30.8, 28.2, 'ÄGYPTEN', 'people', 0.8],
    [9.0, 34.2, 'AFRICA', 'people', 1],
    [3.0, 33.0, 'NUMIDIER', 'people', 1.4],
    [-5.0, 32.2, 'MAUREN', 'people', 1.2],
    [43.5, 32.0, 'PARTHER / PERSER', 'people', 1],
    [40.0, 28.0, 'ARABER', 'people', 1],
    [38.0, 49.0, 'SARMATEN', 'people', 1],
    [-4.0, 57.0, 'Kaledonier', 'region', 1.2],
    [-8.0, 53.0, 'Hibernia', 'region', 1.4],
    [12.15, 42.55, 'Etrusker', 'region', 6],
    [12.75, 41.65, 'Latiner', 'region', 14],
    [13.25, 41.40, 'Volsker', 'region', 16],
    [12.85, 42.32, 'Sabiner', 'region', 14],
    [14.5, 41.65, 'Samniten', 'region', 6],
    [14.4, 40.95, 'Kampanien', 'region', 8],
    [16.5, 39.3, 'Großgriechenland', 'region', 4],
    [10.3, 45.3, 'Gallia Cisalpina', 'region', 4],
    [14.0, 37.5, 'Sizilien', 'region', 3],
    [9.0, 40.0, 'Sardinien', 'region', 3],
    [18.5, 46.6, 'Pannonien', 'region', 2.2],
    [24.8, 43.4, 'Moesien', 'region', 2.4],
    [26.0, 42.2, 'Thrakien', 'region', 2.4],
    [22.3, 40.85, 'Makedonien', 'region', 2.4],
    [17.8, 44.0, 'Dalmatien', 'region', 3],
    [-7.8, 39.3, 'Lusitanien', 'region', 2.2],
    [-5.0, 37.6, 'Baetica', 'region', 2.6],
    [4.8, 43.9, 'Narbonensis', 'region', 2.6],
    [0.6, 44.7, 'Aquitanien', 'region', 2.6],
    [4.6, 50.0, 'Belgica', 'region', 2.6],
    [10.6, 47.4, 'Raetien', 'region', 3],
    [14.2, 47.3, 'Noricum', 'region', 3],
    [36.4, 41.0, 'Pontus', 'region', 2.6],
    [35.5, 38.5, 'Kappadokien', 'region', 2.6],
    [33.0, 39.6, 'Galatien', 'region', 3],
    [35.4, 31.6, 'Judäa', 'region', 3.5],
    [21.8, 32.3, 'Kyrenaika', 'region', 2.4],
    [44.5, 40.0, 'Armenien', 'region', 1.8],
    [5.0, 38.5, 'Mittelmeer (Mare Nostrum)', 'sea', 0],
    [-13.0, 45.0, 'Atlantik', 'sea', 0],
    [3.5, 55.5, 'Nordsee', 'sea', 0.8],
    [34.0, 43.4, 'Schwarzes Meer', 'sea', 0],
    [15.8, 43.1, 'Adria', 'sea', 1.2],
    [11.5, 40.0, 'Tyrrhenisches Meer', 'sea', 1.6],
    [25.0, 38.3, 'Ägäis', 'sea', 1.6],
    [12.38, 41.72, 'Tiber', 'small', 30]
  ].filter(l => l[3] !== 'small');

  // ---------- Orte [id, lon, lat, Name, Rang, Hinweis] ----------
  const PLACES = [
    ['rom', 12.48, 41.89, 'Rom', 1, 'Hauptstadt des Reiches'],
    ['ostia', 12.29, 41.75, 'Ostia', 3, 'Hafen Roms'],
    ['albalonga', 12.65, 41.75, 'Alba Longa', 3, 'Sagenhafte Mutterstadt Roms'],
    ['veji', 12.40, 42.03, 'Veji', 3, 'Etruskische Stadt nahe Rom'],
    ['tarquinia', 11.76, 42.25, 'Tarquinia', 3, 'Etruskische Stadt'],
    ['regillus', 12.70, 41.83, 'Regillus-See', 3, ''],
    ['capua', 14.25, 41.08, 'Capua', 2, ''],
    ['neapolis', 14.25, 40.85, 'Neapolis', 3, 'Heute Neapel'],
    ['pompeji', 14.49, 40.75, 'Pompeji', 2, ''],
    ['caudium', 14.62, 41.05, 'Caudium', 3, ''],
    ['sentinum', 12.90, 43.37, 'Sentinum', 3, ''],
    ['tarent', 17.24, 40.47, 'Tarent', 2, 'Griechisch: Taras'],
    ['heraclea', 16.65, 40.22, 'Heraclea', 3, ''],
    ['asculum', 15.56, 41.20, 'Asculum', 3, ''],
    ['cannae', 16.13, 41.30, 'Cannae', 2, ''],
    ['trasimen', 12.10, 43.15, 'Trasimenischer See', 3, ''],
    ['brundisium', 17.94, 40.64, 'Brundisium', 3, 'Hafen nach Griechenland'],
    ['ravenna', 12.20, 44.42, 'Ravenna', 2, 'Ab 402 Hauptstadt Westroms'],
    ['mediolanum', 9.19, 45.46, 'Mediolanum', 2, 'Heute Mailand'],
    ['aquileia', 13.37, 45.77, 'Aquileia', 3, ''],
    ['rubikon', 12.40, 44.07, 'Rubikon', 3, 'Grenzfluss Italiens'],
    ['syrakus', 15.29, 37.07, 'Syrakus', 2, ''],
    ['messana', 15.55, 38.19, 'Messana', 3, ''],
    ['karthago', 10.32, 36.85, 'Karthago', 1, 'Phönikische Großstadt'],
    ['zama', 9.45, 36.10, 'Zama', 3, ''],
    ['leptis', 14.29, 32.64, 'Leptis Magna', 3, ''],
    ['cnova', -0.98, 37.60, 'Carthago Nova', 2, 'Heute Cartagena'],
    ['sagunt', -0.27, 39.68, 'Saguntum', 3, ''],
    ['gades', -6.29, 36.53, 'Gades', 3, 'Heute Cádiz'],
    ['tarraco', 1.25, 41.12, 'Tarraco', 3, ''],
    ['numantia', -2.47, 41.80, 'Numantia', 3, ''],
    ['massilia', 5.37, 43.30, 'Massilia', 2, 'Griechische Kolonie, heute Marseille'],
    ['lugdunum', 4.83, 45.76, 'Lugdunum', 2, 'Heute Lyon'],
    ['alesia', 4.50, 47.54, 'Alesia', 3, ''],
    ['lutetia', 2.35, 48.86, 'Lutetia', 3, 'Heute Paris'],
    ['catalaunum', 4.37, 48.95, 'Catalaunum', 3, ''],
    ['trier', 6.64, 49.75, 'Augusta Treverorum', 2, 'Heute Trier'],
    ['koeln', 6.96, 50.94, 'Colonia', 3, 'Heute Köln'],
    ['mainz', 8.27, 50.00, 'Mogontiacum', 3, 'Heute Mainz'],
    ['augsburg', 10.90, 48.37, 'Augusta Vindelicum', 3, 'Heute Augsburg'],
    ['teutoburg', 8.13, 52.41, 'Kalkriese (Varusschlacht)', 3, ''],
    ['wien', 16.37, 48.21, 'Vindobona', 3, 'Heute Wien'],
    ['londinium', -0.12, 51.51, 'Londinium', 2, 'Heute London'],
    ['hadrianswall', -2.30, 55.00, 'Hadrianswall', 3, ''],
    ['byzanz', 28.98, 41.01, 'Byzantion / Konstantinopel', 1, 'Heute Istanbul'],
    ['adrianopel', 26.56, 41.68, 'Adrianopel', 3, ''],
    ['athen', 23.73, 37.98, 'Athen', 2, ''],
    ['korinth', 22.88, 37.91, 'Korinth', 3, ''],
    ['pydna', 22.60, 40.39, 'Pydna', 3, ''],
    ['pharsalos', 22.38, 39.30, 'Pharsalos', 3, ''],
    ['actium', 20.75, 38.95, 'Actium', 3, ''],
    ['sarmizegetusa', 23.31, 45.62, 'Sarmizegetusa', 3, 'Hauptstadt der Daker'],
    ['ephesos', 27.34, 37.94, 'Ephesos', 3, ''],
    ['pergamon', 27.18, 39.12, 'Pergamon', 3, ''],
    ['antiochia', 36.16, 36.20, 'Antiochia', 2, ''],
    ['jerusalem', 35.21, 31.78, 'Jerusalem', 2, ''],
    ['masada', 35.35, 31.31, 'Masada', 3, ''],
    ['alexandria', 29.92, 31.20, 'Alexandria', 1, ''],
    ['palmyra', 38.27, 34.55, 'Palmyra', 3, 'Oasenstadt'],
    ['carrhae', 39.03, 36.86, 'Carrhae', 3, ''],
    ['edessa', 38.79, 37.15, 'Edessa', 3, ''],
    ['ktesiphon', 44.58, 33.09, 'Ktesiphon', 2, 'Hauptstadt der Parther und Sassaniden'],
    ['aquaesextiae', 5.45, 43.53, 'Aquae Sextiae', 3, ''],
    ['vercellae', 8.42, 45.32, 'Vercellae', 3, ''],
    ['mylae', 15.24, 38.22, 'Mylae', 3, '']
  ];

  // ---------- Feldzüge [lon, lat] ----------
  const ROUTES = {
    hannibal: { f: 'KA', pts: [[-0.98, 37.6], [0.5, 39.8], [0.9, 40.8], [2.0, 41.7], [2.9, 42.5], [3.3, 43.3], [4.6, 43.9], [5.6, 44.6], [6.6, 45.1], [7.3, 45.1], [7.7, 45.07], [9.6, 45.05], [10.7, 44.3], [12.1, 43.15], [13.5, 42.5], [15.2, 41.6], [16.13, 41.3]] },
    scipio: { f: 'R', sea: true, pts: [[15.3, 37.4], [13.5, 37.6], [11.5, 37.2], [10.5, 36.9], [9.45, 36.1]] },
    caesar_gallien: { f: 'R', pts: [[4.36, 43.84], [4.83, 45.76], [4.1, 46.9], [3.5, 48.6], [3.6, 49.6], [4.4, 50.5], [6.9, 50.6], [3.2, 50.9], [1.6, 50.9], [-0.3, 51.3], [1.6, 50.7], [3.0, 49.3], [4.5, 47.54]] },
    rubikon: { f: 'R', pts: [[12.4, 44.07], [12.6, 43.7], [13.0, 43.0], [12.8, 42.3], [12.48, 41.9], [14.5, 41.3], [17.94, 40.64], [19.45, 41.31], [21.0, 40.2], [22.38, 39.3]] },
    actium: { f: 'R', sea: true, pts: [[17.94, 40.64], [19.4, 40.0], [20.1, 39.4], [20.6, 39.0]] },
    trajan: { f: 'R', pts: [[16.37, 48.21], [19.5, 45.0], [22.67, 44.62], [23.0, 45.2], [23.31, 45.62]] },
    konstantin: { f: 'R', pts: [[6.64, 49.75], [6.2, 47.3], [7.2, 45.7], [7.69, 45.07], [10.0, 45.3], [11.0, 45.44], [11.8, 44.4], [12.5, 42.8], [12.47, 41.94]] },
    goten378: { f: 'GE', pts: [[28.5, 45.5], [27.8, 44.3], [27.2, 43.0], [26.56, 41.68]] },
    alarich: { f: 'GE', pts: [[26.56, 41.68], [23.5, 40.8], [22.4, 39.6], [23.0, 38.4], [23.73, 37.98], [22.4, 37.7], [21.0, 39.0], [20.0, 41.0], [18.5, 43.0], [15.5, 45.3], [13.37, 45.77], [12.2, 44.42], [12.8, 43.0], [12.48, 41.9]] },
    vandalen: { f: 'GE', pts: [[-5.45, 36.0], [-2.0, 35.3], [3.0, 36.7], [7.75, 36.9], [10.32, 36.85]] },
    vandalen455: { f: 'GE', sea: true, pts: [[10.32, 36.85], [11.5, 38.2], [12.29, 41.7]] },
    attila: { f: 'HU', pts: [[19.04, 47.5], [16.37, 48.21], [12.5, 48.8], [8.5, 49.5], [6.18, 49.12], [3.5, 48.3], [1.9, 47.9], [4.37, 48.95]] },
    pompeius: { f: 'R', pts: [[29.0, 41.0], [33.0, 40.5], [36.3, 41.0], [39.0, 40.0], [41.0, 38.5], [38.5, 37.0], [36.16, 36.2], [36.3, 33.5], [35.21, 31.78]] },
    crassus: { f: 'R', pts: [[36.16, 36.2], [37.5, 36.6], [38.0, 36.8], [39.03, 36.86]] },
    titus: { f: 'R', pts: [[35.2, 33.27], [35.3, 32.7], [35.25, 32.2], [35.21, 31.78]] }
  };

  // ---------- Ereignisse ----------
  const EVENTS = [
    // ===== Königszeit =====
    { id: 'gruendung753', t: T(753, 4.7), c: 'koenigszeit', k: 'gruendung', key: true, title: 'Die Gründung Roms', date: '21. April 753 v. Chr. (Sage)',
      at: [12.48, 41.89], z: 24,
      text: 'Die Sage erzählt: Die Zwillinge Romulus und Remus wurden als Babys im Tiber ausgesetzt und von einer Wölfin gesäugt. Als Erwachsene gründen sie auf dem Palatin-Hügel eine Stadt. Im Streit erschlägt Romulus seinen Bruder und wird der erste König. Ausgrabungen zeigen: Auf den Hügeln am Tiber gab es schon vorher kleine Dörfer, die erst nach und nach zu einer Stadt zusammenwuchsen.',
      result: 'Romulus wird erster König Roms.', folge: 'Die Römer zählten ihre Jahre später „ab der Gründung der Stadt“ (ab urbe condita).' },
    { id: 'sabinerinnen750', t: T(750), c: 'koenigszeit', k: 'politik', title: 'Der Raub der Sabinerinnen', date: 'um 750 v. Chr. (Sage)',
      at: [12.8, 42.15], z: 18,
      text: 'In Rom leben vor allem Männer. Romulus lädt die Nachbarn, die Sabiner, zu einem Fest ein, und die Römer rauben ihre Töchter. Es kommt zum Krieg. Die Frauen werfen sich zwischen die Kämpfer und stiften Frieden. Römer und Sabiner werden ein Volk.',
      result: 'Römer und Sabiner leben gemeinsam in Rom.' },
    { id: 'numa715', t: T(715), c: 'koenigszeit', k: 'politik', title: 'Numa ordnet Religion und Kalender', date: '715–673 v. Chr. (Überlieferung)',
      at: [12.49, 41.89], z: 24,
      text: 'Der zweite König Numa Pompilius gilt als friedlich und fromm. Er soll die Priesterämter, die Vestalinnen, die das heilige Feuer hüten, und einen Kalender mit zwölf Monaten eingeführt haben.',
      result: 'Rom bekommt feste religiöse Regeln.' },
    { id: 'albalonga650', t: T(650), c: 'koenigszeit', k: 'land', title: 'Kampf gegen Alba Longa', date: 'um 650 v. Chr. (Sage)',
      at: [12.65, 41.75], z: 22,
      text: 'Unter König Tullus Hostilius streitet Rom mit der Latinerstadt Alba Longa. Statt einer Schlacht kämpfen je drei Brüder: die römischen Horatier gegen die Curiatier. Ein Horatier überlebt und siegt. Später wird Alba Longa zerstört, seine Bewohner ziehen nach Rom.',
      result: 'Rom wird führende Stadt in Latium.' },
    { id: 'etrusker616', t: T(616), c: 'koenigszeit', k: 'kultur', key: true, title: 'Etruskische Könige bauen Rom aus', date: 'ab 616 v. Chr.',
      at: [12.0, 42.3], z: 10,
      text: 'Mit Tarquinius Priscus kommt ein König aus Etrurien. Die Etrusker im Norden sind reich und können viel: Sie bauen Kanäle, Tempel und Straßen. In Rom wird das sumpfige Tal trockengelegt; dort entsteht das Forum, der Marktplatz. Der große Abwasserkanal Cloaca Maxima und der Circus Maximus werden angelegt.',
      result: 'Aus Dörfern wird eine richtige Stadt.' },
    { id: 'servius578', t: T(578), c: 'koenigszeit', k: 'reform', title: 'Servius Tullius teilt die Bürger ein', date: '578–535 v. Chr. (Überlieferung)',
      at: [12.49, 41.89], z: 24,
      text: 'König Servius Tullius lässt alle Bürger zählen (Zensus) und teilt sie nach ihrem Vermögen in Klassen ein. Wer reicher ist, hat mehr Stimmen, muss aber auch eine teurere Ausrüstung für das Heer bezahlen.',
      result: 'Die Ordnung nach Vermögen bleibt lange wichtig.' },
    { id: 'superbus534', t: T(534), c: 'koenigszeit', k: 'politik', title: 'Tarquinius Superbus, der Tyrann', date: '534–509 v. Chr. (Überlieferung)',
      at: [12.48, 41.89], z: 24,
      text: 'Der letzte König heißt Tarquinius Superbus, „der Hochmütige“. Er lässt den großen Jupitertempel auf dem Kapitol bauen, regiert aber grausam und fragt den Rat der Ältesten (Senat) nicht mehr um Rat. Viele Römer hassen ihn.',
      result: 'Die Unzufriedenheit wächst.' },
    { id: 'republik509', t: T(509, 6), c: 'koenigszeit', k: 'reform', key: true, title: 'Die Könige werden vertrieben', date: '509 v. Chr. (Überlieferung)',
      at: [12.48, 41.89], z: 22,
      text: 'Nach der Sage tut ein Sohn des Königs der Römerin Lucretia Gewalt an. Lucius Iunius Brutus ruft die Römer zum Aufstand, die Königsfamilie wird vertrieben. Rom will nie wieder einen König. Stattdessen regieren zwei Konsuln, die jedes Jahr neu gewählt werden.',
      result: 'Rom wird eine Republik („öffentliche Sache“).', folge: 'Das Wort „König“ (rex) bleibt in Rom jahrhundertelang ein Schimpfwort.' },

    // ===== Republik =====
    { id: 'regillus496', t: T(496), c: 'republik', k: 'land', title: 'Schlacht am Regillus-See', date: '496 v. Chr.',
      at: [12.70, 41.83], z: 20,
      text: 'Die Latiner wollen die vertriebenen Könige zurückbringen. Am Regillus-See siegen die Römer. 493 schließen Rom und die Latiner ein Bündnis (Foedus Cassianum) und kämpfen fortan gemeinsam gegen ihre Nachbarn.',
      result: 'Rom und die Latiner werden Verbündete.' },
    { id: 'plebs494', t: T(494), c: 'republik', k: 'reform', key: true, title: 'Der Ständekampf beginnt', date: '494 v. Chr.',
      at: [12.53, 41.94], z: 22,
      text: 'Die einfachen Bürger (Plebejer) haben weniger Rechte als die adligen Patrizier. Sie ziehen aus Rom aus auf den „Heiligen Berg“ und weigern sich zu kämpfen. Nach der Sage überzeugt sie Menenius Agrippa mit einer Fabel zur Rückkehr: Ein Körper funktioniert nur, wenn alle Glieder zusammenarbeiten. Die Plebejer erhalten eigene Beamte, die Volkstribunen.',
      result: 'Die Plebejer erkämpfen sich Schritt für Schritt mehr Rechte.' },
    { id: 'zwoelftafel450', t: T(450), c: 'republik', k: 'reform', title: 'Das Zwölftafelgesetz', date: '451–450 v. Chr.',
      at: [12.485, 41.892], z: 24,
      text: 'Die Gesetze Roms werden zum ersten Mal aufgeschrieben, auf zwölf Tafeln, die auf dem Forum aufgestellt werden. Jetzt kann jeder nachlesen, was Recht ist. Römische Kinder lernten diese Gesetze in der Schule auswendig.',
      result: 'Recht wird für alle sichtbar.' },
    { id: 'veji396', t: T(396), c: 'republik', k: 'belagerung', title: 'Eroberung von Veji', date: '396 v. Chr.',
      at: [12.40, 42.03], z: 20,
      text: 'Veji, eine reiche Etruskerstadt nur 15 km von Rom, war Roms großer Rivale. Nach zehn Jahren Krieg erobert der Feldherr Camillus die Stadt. Ihr Land wird römisch.',
      result: 'Rom verdoppelt sein Gebiet.' },
    { id: 'gallier387', t: T(387, 7), c: 'republik', k: 'brand', key: true, title: 'Die Gallier plündern Rom', date: '387 v. Chr. (römisch: 390)',
      at: [12.48, 41.89], z: 12,
      text: 'Kelten aus Norditalien unter ihrem Anführer Brennus schlagen das römische Heer an der Allia und plündern Rom. Nur das Kapitol hält stand; der Sage nach weckten die heiligen Gänse die Wachen. Die Römer müssen viel Gold zahlen. Als sie sich über falsche Gewichte beschweren, wirft Brennus sein Schwert auf die Waage: „Wehe den Besiegten!“',
      sides: [{ f: 'GA', who: 'Kelten (Senonen)', lead: 'Brennus', force: 'unbekannt' }, { f: 'R', who: 'Römer', lead: '', force: 'unbekannt' }],
      result: 'Rom wird gedemütigt.', folge: 'Rom baut eine starke Stadtmauer (Servianische Mauer) und vergisst diese Angst vor den Galliern nie.' },
    { id: 'latiner338', t: T(338), c: 'republik', k: 'land', title: 'Ende des Latinerkriegs', date: '340–338 v. Chr.',
      at: [12.8, 41.6], z: 12,
      text: 'Die Latiner wollen gleichberechtigt sein und erheben sich gegen Rom. Rom siegt und löst den Latinerbund auf. Jede Stadt bekommt einen eigenen Vertrag mit Rom. Das Prinzip „Teile und herrsche“ wird Roms Erfolgsrezept.',
      result: 'Rom beherrscht Latium und Kampanien.' },
    { id: 'caudium321', t: T(321), c: 'republik', k: 'land', title: 'Die Schmach von Caudium', date: '321 v. Chr.',
      at: [14.62, 41.05], z: 12,
      text: 'Im Krieg gegen die Samniten, ein Bergvolk Mittelitaliens, gerät ein römisches Heer in einer engen Schlucht in eine Falle. Die Soldaten müssen ohne Waffen unter einem Joch aus Speeren hindurchgehen, eine große Schande.',
      result: 'Rom verliert, gibt aber nicht auf.' },
    { id: 'appia312', t: T(312), c: 'republik', k: 'kultur', title: 'Die Via Appia', date: '312 v. Chr.',
      at: [13.3, 41.4], z: 10,
      text: 'Der Beamte Appius Claudius lässt die erste große Römerstraße bauen, die Via Appia von Rom nach Capua, und die erste Wasserleitung (Aquädukt). Auf den Straßen können Soldaten schnell marschieren. Bald führen Römerstraßen durch das ganze Reich: „Alle Wege führen nach Rom.“',
      result: 'Straßen halten Roms Gebiet zusammen.' },
    { id: 'sentinum295', t: T(295), c: 'republik', k: 'land', title: 'Schlacht bei Sentinum', date: '295 v. Chr.',
      at: [12.90, 43.37], z: 10,
      text: 'Samniten, Gallier, Etrusker und Umbrer verbünden sich gegen Rom. Bei Sentinum siegen die Römer in einer der größten Schlachten ihrer Zeit. 290 geben die Samniten auf.',
      sides: [{ f: 'R', who: 'Römer', lead: 'Decius Mus, Fabius Rullianus', force: 'ca. 36 000' }, { f: 'SA', who: 'Samniten und Gallier', lead: 'Gellius Egnatius', force: 'unbekannt' }],
      result: 'Mittelitalien gehört zu Rom.' },
    { id: 'pyrrhus280', t: T(280), c: 'republik', k: 'land', key: true, title: 'Pyrrhus und seine Elefanten', date: '280–275 v. Chr.',
      at: [16.65, 40.22], z: 7,
      text: 'Die griechische Stadt Tarent ruft König Pyrrhus von Epirus zu Hilfe. Er bringt Kriegselefanten mit, die die Römer noch nie gesehen haben. Er siegt bei Heraclea und Asculum, verliert aber so viele Männer, dass er sagt: „Noch so ein Sieg, und wir sind verloren.“ 275 wird er bei Beneventum geschlagen.',
      sides: [{ f: 'GR', who: 'Pyrrhus und Tarent', lead: 'Pyrrhus', force: 'ca. 25 000, 20 Elefanten' }, { f: 'R', who: 'Römer', lead: 'Konsuln', force: 'ca. 30 000–40 000' }],
      result: 'Rom beherrscht ganz Süditalien (272 fällt Tarent).', folge: 'Ein teuer erkaufter Erfolg heißt bis heute „Pyrrhussieg“.' },
    { id: 'punisch264', t: T(264), c: 'republik', k: 'see', key: true, title: 'Erster Punischer Krieg', date: '264–241 v. Chr.',
      at: [14.0, 37.8], z: 5,
      text: 'Um Sizilien kommt es zum Krieg mit Karthago, der großen Seemacht. Die Römer bauen ihre erste Flotte und erfinden eine Enterbrücke, den „Raben“: So können sie auf See wie an Land kämpfen. 260 siegen sie bei Mylae, 241 endgültig bei den Ägatischen Inseln.',
      sides: [{ f: 'R', who: 'Römer', lead: 'Duilius, Lutatius Catulus', force: 'Hunderte Schiffe' }, { f: 'KA', who: 'Karthager', lead: 'Hamilkar Barkas', force: 'Hunderte Schiffe' }],
      result: 'Sizilien wird die erste römische Provinz.' },
    { id: 'hannibal218', t: T(218, 9), c: 'republik', k: 'feldzug', key: true, title: 'Hannibal überquert die Alpen', date: '218 v. Chr.',
      at: [6.9, 45.2], z: 3, route: 'hannibal',
      text: 'Der karthagische Feldherr Hannibal greift Rom von Spanien aus an. Mit etwa 40 000 Soldaten und 37 Kriegselefanten zieht er über die Pyrenäen und im Herbst über die verschneiten Alpen. Viele Männer und fast alle Elefanten sterben. In Italien schließen sich ihm die Gallier an. Er siegt an der Trebia und 217 am Trasimenischen See.',
      sides: [{ f: 'KA', who: 'Karthager mit Iberern und Galliern', lead: 'Hannibal', force: 'beim Aufbruch ca. 40 000–50 000, in Italien ca. 26 000' }],
      result: 'Der Zweite Punische Krieg beginnt (218–201).' },
    { id: 'cannae216', t: T(216, 8), c: 'republik', k: 'land', key: true, title: 'Schlacht bei Cannae', date: '2. August 216 v. Chr.',
      at: [16.13, 41.30], z: 9,
      text: 'Bei Cannae stellt Rom sein größtes Heer auf. Hannibal lässt seine Mitte zurückweichen. Die Römer drängen nach, und seine Reiter und Flügel schließen sie von allen Seiten ein. Es ist eine der schlimmsten Niederlagen Roms. Danach laufen Capua und viele Städte im Süden zu Hannibal über.',
      sides: [{ f: 'R', who: 'Römer', lead: 'Varro, Aemilius Paullus', force: 'ca. 80 000' }, { f: 'KA', who: 'Karthager', lead: 'Hannibal', force: 'ca. 50 000' }],
      result: 'Vernichtender Sieg Hannibals. Antike Quellen nennen 50 000 bis 70 000 tote Römer.', folge: 'Rom gibt trotzdem nicht auf und vermeidet von nun an offene Schlachten mit Hannibal.' },
    { id: 'zama202', t: T(202, 10), c: 'republik', k: 'land', key: true, title: 'Schlacht bei Zama', date: '202 v. Chr.',
      at: [9.45, 36.10], z: 8, route: 'scipio',
      text: 'Scipio erobert Spanien und setzt dann nach Afrika über. Hannibal muss heimkehren. Bei Zama treffen die beiden großen Feldherren aufeinander. Scipio siegt mit Hilfe der numidischen Reiter. Karthago verliert seine Flotte und Spanien und darf ohne Roms Erlaubnis keinen Krieg mehr führen.',
      sides: [{ f: 'R', who: 'Römer und Numider', lead: 'Scipio (später „Africanus“), Masinissa', force: 'ca. 35 000' }, { f: 'KA', who: 'Karthager', lead: 'Hannibal', force: 'ca. 40 000, 80 Elefanten' }],
      result: 'Rom wird zur Vormacht im westlichen Mittelmeer.' },
    { id: 'pydna168', t: T(168, 6), c: 'republik', k: 'land', title: 'Schlacht bei Pydna', date: '168 v. Chr.',
      at: [22.60, 40.39], z: 7,
      text: 'Rom besiegt König Perseus von Makedonien, das Reich Alexanders des Großen. Die gefürchtete makedonische Phalanx mit ihren langen Lanzen gerät auf unebenem Boden in Unordnung, die beweglicheren Legionen siegen. Makedonien wird aufgeteilt und 148 römische Provinz.',
      sides: [{ f: 'R', who: 'Römer', lead: 'Aemilius Paullus', force: 'ca. 38 000' }, { f: 'HE', who: 'Makedonen', lead: 'Perseus', force: 'ca. 40 000' }],
      result: 'Das Königreich Makedonien endet.' },
    { id: 'karthago146', t: T(146, 4), c: 'republik', k: 'brand', key: true, title: 'Karthago und Korinth werden zerstört', date: '146 v. Chr.',
      at: [10.32, 36.85], z: 5,
      text: 'Der Senator Cato beendete jede Rede mit der Forderung, Karthago müsse zerstört werden. Im Dritten Punischen Krieg (149–146) wird die Stadt nach langer Belagerung erobert und niedergebrannt, die Überlebenden versklavt. Im gleichen Jahr zerstören die Römer auch die griechische Stadt Korinth.',
      result: 'Nordafrika (Provinz Africa) und Griechenland kommen unter römische Herrschaft.' },
    { id: 'gracchen133', t: T(133), c: 'republik', k: 'reform', title: 'Die Reformen der Gracchen', date: '133–121 v. Chr.',
      at: [12.48, 41.89], z: 12,
      text: 'Durch die vielen Kriege sind die Kleinbauern verarmt, Reiche besitzen riesige Güter mit Sklaven. Der Volkstribun Tiberius Gracchus will Land an arme Bürger verteilen. Senatoren erschlagen ihn 133. Sein Bruder Gaius versucht es erneut und stirbt 121.',
      result: 'Zum ersten Mal wird in Rom politischer Streit mit Gewalt gelöst.', folge: 'Es folgen hundert Jahre Bürgerkriege.' },
    { id: 'kimbern102', t: T(102), c: 'republik', k: 'land', title: 'Marius gegen Kimbern und Teutonen', date: '113–101 v. Chr.',
      at: [5.45, 43.53], z: 5,
      text: 'Germanische Völker, die Kimbern und Teutonen, ziehen nach Süden und schlagen mehrere römische Heere. Gaius Marius macht aus dem Bürgerheer ein Berufsheer: Auch arme Männer dürfen nun Soldat werden und erhalten Sold. Er siegt 102 bei Aquae Sextiae und 101 bei Vercellae.',
      result: 'Die Gefahr ist gebannt, aber die Soldaten sind jetzt ihrem Feldherrn treu, nicht dem Staat.' },
    { id: 'bundesgenossen91', t: T(91), c: 'republik', k: 'aufstand', title: 'Der Bundesgenossenkrieg', date: '91–88 v. Chr.',
      at: [14.4, 41.7], z: 6,
      text: 'Die italischen Verbündeten kämpfen seit Jahrhunderten für Rom, haben aber kein Bürgerrecht. Sie erheben sich. Rom siegt militärisch, gibt ihnen aber am Ende doch das Bürgerrecht.',
      result: 'Alle freien Bewohner Italiens werden römische Bürger.' },
    { id: 'sulla82', t: T(82), c: 'republik', k: 'politik', title: 'Bürgerkrieg: Marius gegen Sulla', date: '88–82 v. Chr.',
      at: [12.48, 41.89], z: 10,
      text: 'König Mithridates von Pontus lässt 88 in Kleinasien viele Tausend Römer töten. Um das Kommando gegen ihn streiten Marius und Sulla. Sulla marschiert als erster Feldherr mit seinem Heer auf Rom. 82 wird er Diktator und lässt Tausende Gegner auf Listen setzen und töten (Proskriptionen).',
      result: 'Die Republik wird von Feldherren beherrscht.' },
    { id: 'spartacus73', t: T(73), c: 'republik', k: 'aufstand', key: true, title: 'Der Sklavenaufstand des Spartacus', date: '73–71 v. Chr.',
      at: [14.43, 40.82], z: 8,
      text: 'In Capua fliehen etwa 70 Gladiatoren aus ihrer Schule, angeführt vom Thraker Spartacus. Am Vesuv sammeln sich Zehntausende Sklaven. Sie besiegen mehrere römische Heere. 71 schlägt Crassus den Aufstand nieder. 6000 Gefangene werden entlang der Via Appia gekreuzigt.',
      sides: [{ f: 'IN', who: 'Sklaven und Gladiatoren', lead: 'Spartacus', force: 'bis zu 70 000 (antike Angaben bis 120 000)' }, { f: 'R', who: 'Römer', lead: 'Crassus', force: 'ca. 40 000' }],
      result: 'Der Aufstand wird blutig beendet.' },
    { id: 'pompeius63', t: T(63), c: 'republik', k: 'feldzug', title: 'Pompeius ordnet den Osten', date: '66–63 v. Chr.',
      at: [36.5, 35.5], z: 2.6, route: 'pompeius',
      text: 'Pompeius besiegt Mithridates endgültig und zieht durch den Osten. Er macht Syrien zur römischen Provinz und erobert 63 Jerusalem. Judäa muss nun Rom gehorchen.',
      result: 'Rom reicht bis an den Euphrat.' },
    { id: 'carrhae53', t: T(53, 6), c: 'republik', k: 'land', title: 'Niederlage bei Carrhae', date: '53 v. Chr.',
      at: [39.03, 36.86], z: 5, route: 'crassus',
      text: 'Crassus, der reichste Römer, will gegen die Parther im Osten Ruhm gewinnen. In der Wüste bei Carrhae umzingeln ihn die parthischen Reiter und Bogenschützen. Crassus wird getötet, die Feldzeichen der Legionen gehen verloren.',
      sides: [{ f: 'R', who: 'Römer', lead: 'Crassus', force: 'ca. 35 000–40 000' }, { f: 'PA', who: 'Parther', lead: 'Surena', force: 'ca. 10 000 Reiter' }],
      result: 'Schwere Niederlage. Die Parther bleiben Roms großer Gegner im Osten.' },
    { id: 'gallien58', t: T(58, 4), c: 'republik', k: 'feldzug', key: true, title: 'Caesar erobert Gallien', date: '58–51 v. Chr.',
      at: [3.0, 47.5], z: 2.6, route: 'caesar_gallien',
      text: 'Gaius Iulius Caesar erobert in acht Jahren ganz Gallien, das heutige Frankreich und Belgien. Er überquert sogar den Rhein und setzt nach Britannien über. Seine Berichte „Über den Gallischen Krieg“ lesen Schüler noch heute im Lateinunterricht.',
      result: 'Gallien wird römisch. Caesar ist reich, berühmt und hat ein treues Heer.' },
    { id: 'alesia52', t: T(52, 9), c: 'republik', k: 'belagerung', title: 'Belagerung von Alesia', date: '52 v. Chr.',
      at: [4.50, 47.54], z: 8,
      text: 'Der Gallier Vercingetorix vereint viele Stämme zum Aufstand. In der Festung Alesia wird er eingeschlossen. Caesar baut zwei Ringe aus Wällen, einen nach innen und einen nach außen gegen ein gallisches Entsatzheer. Vercingetorix muss sich ergeben.',
      sides: [{ f: 'R', who: 'Römer', lead: 'Caesar', force: 'ca. 60 000' }, { f: 'GA', who: 'Gallier', lead: 'Vercingetorix', force: 'ca. 80 000 in Alesia, dazu ein großes Entsatzheer' }],
      result: 'Der Widerstand Galliens ist gebrochen.' },
    { id: 'rubikon49', t: T(49, 1.3), c: 'republik', k: 'feldzug', key: true, title: 'Caesar überschreitet den Rubikon', date: '10. Januar 49 v. Chr.',
      at: [12.40, 44.07], z: 5, route: 'rubikon',
      text: 'Der Senat befiehlt Caesar, sein Heer abzugeben. Am Grenzfluss Rubikon soll er gesagt haben: „Der Würfel ist geworfen.“ Mit seinen Soldaten marschiert er nach Italien. Es ist Bürgerkrieg. 48 besiegt er Pompeius bei Pharsalos in Griechenland.',
      result: 'Caesar wird Alleinherrscher, 44 sogar Diktator auf Lebenszeit.' },
    { id: 'iden44', t: T(44, 3.5), c: 'republik', k: 'politik', key: true, title: 'Die Iden des März', date: '15. März 44 v. Chr.',
      at: [12.4775, 41.8955], z: 24,
      text: 'Senatoren um Brutus und Cassius fürchten, Caesar wolle König werden. In einer Senatssitzung erstechen sie ihn mit 23 Dolchstichen. Doch die Republik kehrt nicht zurück: Es beginnt ein neuer Bürgerkrieg.',
      result: 'Caesars Großneffe und Erbe Octavian tritt an.' },
    { id: 'actium31', t: T(31, 9), c: 'republik', k: 'see', key: true, title: 'Seeschlacht bei Actium', date: '2. September 31 v. Chr.',
      at: [20.75, 38.95], z: 7, route: 'actium',
      text: 'Octavian kämpft gegen Marcus Antonius und die ägyptische Königin Kleopatra. Bei Actium in Westgriechenland siegt Octavians Flotte unter Agrippa. Antonius und Kleopatra fliehen nach Ägypten und nehmen sich 30 v. Chr. das Leben. Ägypten wird römisch.',
      sides: [{ f: 'R', who: 'Octavian', lead: 'Octavian, Agrippa', force: 'ca. 400 Schiffe' }, { f: 'HE', who: 'Antonius und Kleopatra', lead: 'Marcus Antonius, Kleopatra VII.', force: 'ca. 230 Schiffe' }],
      result: 'Octavian ist Herr über das ganze Reich.' },

    // ===== Kaiserzeit =====
    { id: 'augustus27', t: T(27, 1.5), c: 'kaiserzeit', k: 'politik', key: true, title: 'Augustus, der erste Kaiser', date: '16. Januar 27 v. Chr.',
      at: [12.48, 41.89], z: 8,
      text: 'Octavian gibt dem Senat scheinbar die Macht zurück und erhält den Ehrennamen Augustus, „der Erhabene“. Offiziell gibt es die Republik weiter, aber er bestimmt alles. Nach den Bürgerkriegen beginnt eine lange Friedenszeit, die Pax Augusta.',
      result: 'Beginn der Kaiserzeit (Prinzipat).' },
    { id: 'varus9', t: A(9, 9), c: 'kaiserzeit', k: 'land', key: true, title: 'Die Varusschlacht', date: 'September 9 n. Chr.',
      at: [8.13, 52.41], z: 6,
      text: 'Augustus will Germanien bis zur Elbe erobern. Der Cherusker Arminius dient als Offizier im römischen Heer, plant aber heimlich einen Aufstand. Er lockt den Statthalter Varus mit drei Legionen in einen Hinterhalt in Wäldern und Sümpfen. In mehrtägigen Kämpfen wird das Heer vernichtet. Ein wichtiger Kampfplatz wurde bei Kalkriese in Niedersachsen gefunden.',
      sides: [{ f: 'R', who: 'Römer', lead: 'Publius Quinctilius Varus', force: '3 Legionen, ca. 15 000–20 000 Mann' }, { f: 'GE', who: 'Germanen', lead: 'Arminius', force: 'unbekannt' }],
      result: 'Rom gibt die Eroberung Germaniens auf.', folge: 'Rhein und Donau werden die Grenze des Reiches.' },
    { id: 'brand64', t: A(64, 7), c: 'kaiserzeit', k: 'brand', title: 'Der Brand Roms', date: 'Juli 64 n. Chr.',
      at: [12.48, 41.89], z: 12,
      text: 'Ein riesiges Feuer zerstört große Teile Roms. Gerüchte behaupten, Kaiser Nero habe es selbst gelegt. Nero beschuldigt die Christen und lässt viele von ihnen grausam töten. Der Überlieferung nach sterben in dieser Zeit auch die Apostel Petrus und Paulus in Rom.',
      result: 'Die erste große Christenverfolgung.' },
    { id: 'jerusalem70', t: A(70, 8), c: 'kaiserzeit', k: 'brand', key: true, title: 'Zerstörung des Tempels in Jerusalem', date: '70 n. Chr.',
      at: [35.21, 31.78], z: 6, route: 'titus',
      text: 'Im Jahr 66 erheben sich die Juden gegen Rom. Titus, der Sohn des Kaisers Vespasian, belagert Jerusalem und erobert die Stadt. Der Tempel wird zerstört. Auf dem Titusbogen in Rom sieht man bis heute, wie Soldaten den siebenarmigen Leuchter aus dem Tempel tragen. 73 oder 74 fällt die Festung Masada.',
      result: 'Der jüdische Tempel wird nie wieder aufgebaut.' },
    { id: 'vesuv79', t: A(79, 8.8), c: 'kaiserzeit', k: 'vulkan', key: true, title: 'Der Vesuv begräbt Pompeji', date: '79 n. Chr.',
      at: [14.49, 40.75], z: 12,
      text: 'Der Vulkan Vesuv bricht aus. Asche und glühende Gaswolken begraben die Städte Pompeji und Herculaneum. Der Gelehrte Plinius der Ältere stirbt bei einem Rettungsversuch. Unter der Asche blieben Häuser, Bilder und sogar Brote erhalten. Durch die Ausgrabungen wissen wir heute sehr genau, wie Römer lebten.',
      result: 'Ein Unglück, das zum Fenster in die Vergangenheit wurde.' },
    { id: 'kolosseum80', t: A(80, 6), c: 'kaiserzeit', k: 'kultur', title: 'Das Kolosseum wird eröffnet', date: '80 n. Chr.',
      at: [12.492, 41.890], z: 24,
      text: 'Kaiser Titus eröffnet das größte Amphitheater der Welt mit 100 Tagen Spielen. Etwa 50 000 Zuschauer sehen Gladiatorenkämpfe und Tierhetzen. „Brot und Spiele“ (panem et circenses) sollten das Volk zufrieden halten.',
      result: 'Das Kolosseum wird zum Wahrzeichen Roms.' },
    { id: 'trajan117', t: A(106, 6), c: 'kaiserzeit', k: 'feldzug', key: true, title: 'Größte Ausdehnung unter Trajan', date: '98–117 n. Chr.',
      at: [23.31, 45.62], z: 1.3, route: 'trajan',
      text: 'Kaiser Trajan erobert 106 das Reich der Daker im heutigen Rumänien; dafür lässt er eine riesige Brücke über die Donau bauen. Im selben Jahr wird das Nabatäerreich zur Provinz Arabia. 114 bis 117 erobert er sogar Armenien und Mesopotamien. Das Reich ist nun so groß wie nie zuvor.',
      result: 'Das Römische Reich hat seine größte Ausdehnung.', folge: 'Sein Nachfolger Hadrian gibt Mesopotamien wieder auf.' },
    { id: 'hadrian122', t: A(122), c: 'kaiserzeit', k: 'kultur', title: 'Der Hadrianswall', date: '122 n. Chr.',
      at: [-2.30, 55.00], z: 6,
      text: 'Kaiser Hadrian will das Reich nicht mehr vergrößern, sondern sichern. In Britannien lässt er eine 117 km lange Mauer quer über die Insel bauen. Auch in Germanien wird die Grenze mit dem Limes befestigt, einem Wall mit Wachtürmen.',
      result: 'Rom geht von Eroberung zu Verteidigung über.' },
    { id: 'caracalla212', t: A(212), c: 'kaiserzeit', k: 'reform', title: 'Alle werden Bürger', date: '212 n. Chr.',
      at: [12.48, 41.89], z: 3,
      text: 'Kaiser Caracalla gibt allen freien Bewohnern des Reiches das römische Bürgerrecht (Constitutio Antoniniana). Damit müssen auch alle die Steuern für Bürger zahlen.',
      result: 'Vom Atlantik bis Syrien sind nun alle Freien Römer.' },
    { id: 'krise260', t: A(260, 6), c: 'kaiserzeit', k: 'aufstand', key: true, title: 'Die Reichskrise', date: '235–284 n. Chr.',
      at: [38.79, 37.15], z: 2,
      text: 'In 50 Jahren gibt es über 20 Kaiser, die meisten von Soldaten ernannt und bald ermordet. Germanen dringen über Rhein und Donau, die Perser greifen im Osten an. 260 wird Kaiser Valerian bei Edessa vom Perserkönig Schapur I. gefangen genommen. Im Westen entsteht ein Gallisches Sonderreich, im Osten herrscht Königin Zenobia von Palmyra.',
      result: 'Das Reich droht zu zerfallen.' },
    { id: 'aurelian274', t: A(274), c: 'kaiserzeit', k: 'land', title: 'Aurelian eint das Reich wieder', date: '270–275 n. Chr.',
      at: [38.27, 34.55], z: 3,
      text: 'Kaiser Aurelian besiegt 272 Zenobia von Palmyra und 274 das Gallische Sonderreich. Dakien gibt er auf. Rom bekommt eine neue, starke Stadtmauer, die Aurelianische Mauer.',
      result: 'Das Reich ist wieder vereint, aber viel unsicherer als früher.' },
    { id: 'diokletian293', t: A(293), c: 'kaiserzeit', k: 'reform', title: 'Diokletian: Vier Kaiser', date: '284–305 n. Chr.',
      at: [19.0, 44.0], z: 2,
      text: 'Kaiser Diokletian teilt die Macht: Zwei Hauptkaiser (Augusti) und zwei Unterkaiser (Caesares) regieren gemeinsam (Tetrarchie), jeder für einen Teil des Reiches. 303 beginnt er die letzte große Christenverfolgung.',
      result: 'Das Reich wird straffer verwaltet.' },
    { id: 'milvische312', t: A(312, 10), c: 'kaiserzeit', k: 'land', key: true, title: 'Konstantin an der Milvischen Brücke', date: '28. Oktober 312 n. Chr.',
      at: [12.47, 41.94], z: 5, route: 'konstantin',
      text: 'Konstantin kämpft gegen Maxentius um die Herrschaft im Westen. Vor der Schlacht soll er ein Zeichen am Himmel gesehen haben: „In diesem Zeichen wirst du siegen.“ Seine Soldaten malen das Christus-Zeichen auf die Schilde. Er siegt. 313 erlaubt er im Mailänder Abkommen allen, auch den Christen, ihren Glauben frei auszuüben.',
      result: 'Das Christentum wird erlaubt und von den Kaisern gefördert.' },
    { id: 'konstantinopel330', t: A(330, 5), c: 'kaiserzeit', k: 'gruendung', title: 'Konstantinopel wird Hauptstadt', date: '11. Mai 330 n. Chr.',
      at: [28.98, 41.01], z: 6,
      text: 'Konstantin baut die alte griechische Stadt Byzantion zur neuen Hauptstadt aus und nennt sie nach sich: Konstantinopel. Sie liegt günstig zwischen Europa und Asien und näher an den gefährdeten Grenzen.',
      result: 'Das „neue Rom“ am Bosporus, heute Istanbul.' },
    { id: 'adrianopel378', t: A(378, 8), c: 'kaiserzeit', k: 'land', title: 'Die Goten siegen bei Adrianopel', date: '9. August 378 n. Chr.',
      at: [26.56, 41.68], z: 6, route: 'goten378',
      text: 'Die Hunnen aus Asien vertreiben die Goten, die über die Donau ins Reich fliehen. Schlecht behandelt, erheben sie sich. Bei Adrianopel vernichten sie das Heer des Ostkaisers Valens, der selbst fällt.',
      sides: [{ f: 'RO', who: 'Oströmer', lead: 'Kaiser Valens', force: 'ca. 15 000–30 000' }, { f: 'GE', who: 'Goten', lead: 'Fritigern', force: 'ca. 15 000–20 000' }],
      result: 'Germanische Völker siedeln dauerhaft im Reich.', folge: 'Beginn der Völkerwanderung.' },
    { id: 'teilung395', t: A(395, 1), c: 'kaiserzeit', k: 'politik', key: true, title: 'Die Teilung des Reiches', date: '395 n. Chr.',
      at: [19.5, 42.5], z: 2,
      text: 'Kaiser Theodosius hat 380 das Christentum zur Staatsreligion gemacht. Als er 395 stirbt, teilen seine Söhne das Reich: Arcadius regiert den Osten von Konstantinopel aus, Honorius den Westen. Die Teilung wird endgültig.',
      result: 'Es gibt nun ein Westrom und ein Ostrom.', folge: 'Ostrom (Byzanz) besteht noch über 1000 Jahre bis 1453.' },
    { id: 'alarich410', t: A(410, 8), c: 'kaiserzeit', k: 'brand', key: true, title: 'Die Westgoten plündern Rom', date: '24. August 410 n. Chr.',
      at: [12.48, 41.89], z: 3, route: 'alarich',
      text: 'Die Westgoten unter König Alarich ziehen durch Griechenland nach Italien. Weil der Kaiser in Ravenna nicht verhandelt, plündern sie drei Tage lang Rom. Zum ersten Mal seit 800 Jahren ist die Stadt in Feindeshand. Die ganze Welt ist erschüttert. Um diese Zeit gibt Rom auch Britannien auf.',
      result: 'Westrom ist schwer erschüttert.' },
    { id: 'vandalen439', t: A(439, 10), c: 'kaiserzeit', k: 'feldzug', title: 'Die Vandalen erobern Karthago', date: '429–455 n. Chr.',
      at: [10.32, 36.85], z: 3, route: ['vandalen', 'vandalen455'],
      text: 'Die Vandalen ziehen von Spanien nach Afrika und erobern 439 Karthago, die reichste Provinz des Westens. 455 segeln sie nach Rom und plündern die Stadt zwei Wochen lang.',
      result: 'Westrom verliert Afrika und damit sein Getreide und viel Geld.' },
    { id: 'attila451', t: A(451, 6), c: 'kaiserzeit', k: 'land', key: true, title: 'Schlacht auf den Katalaunischen Feldern', date: '451 n. Chr.',
      at: [4.37, 48.95], z: 5, route: 'attila',
      text: 'Der Hunnenkönig Attila zieht mit einem riesigen Heer nach Gallien. Der römische Feldherr Aëtius verbündet sich mit den Westgoten und anderen Germanen und hält ihn auf. 452 fällt Attila in Italien ein; der Papst Leo I. verhandelt mit ihm, und Attila zieht ab. 453 stirbt er.',
      sides: [{ f: 'R', who: 'Römer, Westgoten und Verbündete', lead: 'Aëtius, Theoderich I.', force: 'mehrere Zehntausend' }, { f: 'HU', who: 'Hunnen und abhängige Völker', lead: 'Attila', force: 'mehrere Zehntausend' }],
      result: 'Attila wird aufgehalten, sein Reich zerfällt nach seinem Tod.' },
    { id: 'ende476', t: A(476, 9), c: 'kaiserzeit', k: 'politik', key: true, title: 'Das Ende Westroms', date: 'September 476 n. Chr.',
      at: [12.20, 44.42], z: 5,
      text: 'Der germanische Heerführer Odoaker setzt den letzten weströmischen Kaiser ab, den jungen Romulus Augustulus. Ausgerechnet er trägt die Namen des Stadtgründers und des ersten Kaisers. Odoaker schickt die Kaiserzeichen nach Konstantinopel und regiert als König Italiens.',
      result: 'Das Weströmische Reich endet. Im Westen herrschen germanische Könige.', folge: 'Mit diesem Jahr lassen viele Historiker das Altertum enden und das Mittelalter beginnen.' }
  ];

  // ---------- Herrscher [Gruppe, Name, von, bis, Partei, Zusatz] (negativ = v. Chr.) ----------
  const RULERS = [
    ['Könige Roms', 'Romulus', -753, -716, 'R', 'erster König (Sage)'],
    ['Könige Roms', 'Numa Pompilius', -715, -673, 'R', 'König (Überlieferung)'],
    ['Könige Roms', 'Tullus Hostilius', -673, -642, 'R', 'König (Überlieferung)'],
    ['Könige Roms', 'Ancus Marcius', -642, -617, 'R', 'König (Überlieferung)'],
    ['Könige Roms', 'Tarquinius Priscus', -616, -579, 'ET', 'König, Etrusker'],
    ['Könige Roms', 'Servius Tullius', -578, -535, 'R', 'König'],
    ['Könige Roms', 'Tarquinius Superbus', -534, -509, 'ET', 'letzter König, Etrusker'],
    ['Römische Republik', 'Lucius Iunius Brutus', -509, -509, 'R', 'einer der ersten Konsuln'],
    ['Römische Republik', 'Marcus Furius Camillus', -396, -365, 'R', 'Feldherr, „zweiter Gründer Roms“'],
    ['Römische Republik', 'Appius Claudius Caecus', -312, -295, 'R', 'Zensor, Bauherr'],
    ['Römische Republik', 'Quintus Fabius Maximus', -217, -203, 'R', 'Feldherr, „der Zauderer“'],
    ['Römische Republik', 'Scipio Africanus', -210, -183, 'R', 'Feldherr, Sieger über Hannibal'],
    ['Römische Republik', 'Cato der Ältere', -195, -149, 'R', 'Senator'],
    ['Römische Republik', 'Tiberius und Gaius Gracchus', -133, -121, 'R', 'Volkstribunen'],
    ['Römische Republik', 'Gaius Marius', -107, -86, 'R', 'Feldherr, siebenmal Konsul'],
    ['Römische Republik', 'Sulla', -88, -78, 'R', 'Feldherr, Diktator'],
    ['Römische Republik', 'Pompeius', -70, -48, 'R', 'Feldherr'],
    ['Römische Republik', 'Crassus', -70, -53, 'R', 'reichster Römer'],
    ['Römische Republik', 'Cicero', -63, -43, 'R', 'Redner und Politiker'],
    ['Römische Republik', 'Gaius Iulius Caesar', -59, -44, 'R', 'Feldherr, Diktator'],
    ['Römische Republik', 'Marcus Antonius', -44, -30, 'R', 'Feldherr'],
    ['Römische Republik', 'Octavian', -44, -27, 'R', 'Caesars Erbe'],
    ['Kaiser', 'Augustus', -27, 14, 'R', 'erster Kaiser'],
    ['Kaiser', 'Tiberius', 14, 37, 'R', 'Kaiser'],
    ['Kaiser', 'Caligula', 37, 41, 'R', 'Kaiser'],
    ['Kaiser', 'Claudius', 41, 54, 'R', 'Kaiser, erobert Britannien'],
    ['Kaiser', 'Nero', 54, 68, 'R', 'Kaiser'],
    ['Kaiser', 'Vespasian', 69, 79, 'R', 'Kaiser'],
    ['Kaiser', 'Titus', 79, 81, 'R', 'Kaiser'],
    ['Kaiser', 'Domitian', 81, 96, 'R', 'Kaiser'],
    ['Kaiser', 'Nerva', 96, 98, 'R', 'Kaiser'],
    ['Kaiser', 'Trajan', 98, 117, 'R', 'Kaiser'],
    ['Kaiser', 'Hadrian', 117, 138, 'R', 'Kaiser'],
    ['Kaiser', 'Antoninus Pius', 138, 161, 'R', 'Kaiser'],
    ['Kaiser', 'Mark Aurel', 161, 180, 'R', 'Kaiser und Philosoph'],
    ['Kaiser', 'Commodus', 180, 192, 'R', 'Kaiser'],
    ['Kaiser', 'Septimius Severus', 193, 211, 'R', 'Kaiser'],
    ['Kaiser', 'Caracalla', 211, 217, 'R', 'Kaiser'],
    ['Kaiser', 'Severus Alexander', 222, 235, 'R', 'Kaiser'],
    ['Kaiser', 'Soldatenkaiser', 235, 284, 'R', 'über 20 Kaiser in kurzer Folge'],
    ['Kaiser', 'Valerian', 253, 260, 'R', 'Kaiser, von den Persern gefangen'],
    ['Kaiser', 'Aurelian', 270, 275, 'R', 'Kaiser'],
    ['Kaiser', 'Diokletian', 284, 305, 'R', 'Kaiser'],
    ['Kaiser', 'Konstantin der Große', 306, 337, 'R', 'Kaiser'],
    ['Kaiser', 'Julian', 361, 363, 'R', 'Kaiser'],
    ['Kaiser', 'Valens', 364, 378, 'RO', 'Kaiser im Osten'],
    ['Kaiser', 'Theodosius I.', 379, 395, 'R', 'letzter Kaiser des ganzen Reiches'],
    ['Kaiser', 'Honorius', 395, 423, 'R', 'Kaiser im Westen'],
    ['Kaiser', 'Arcadius', 395, 408, 'RO', 'Kaiser im Osten'],
    ['Kaiser', 'Theodosius II.', 408, 450, 'RO', 'Kaiser im Osten'],
    ['Kaiser', 'Valentinian III.', 425, 455, 'R', 'Kaiser im Westen'],
    ['Kaiser', 'Romulus Augustulus', 475, 476, 'R', 'letzter Kaiser im Westen'],
    ['Gegner Roms', 'Brennus', -387, -387, 'GA', 'Anführer der Gallier'],
    ['Gegner Roms', 'Pyrrhus', -280, -275, 'GR', 'König von Epirus'],
    ['Gegner Roms', 'Hamilkar Barkas', -247, -229, 'KA', 'Feldherr Karthagos'],
    ['Gegner Roms', 'Hannibal', -221, -183, 'KA', 'Feldherr Karthagos'],
    ['Gegner Roms', 'Perseus', -179, -168, 'HE', 'letzter König Makedoniens'],
    ['Gegner Roms', 'Mithridates VI.', -120, -63, 'HE', 'König von Pontus'],
    ['Gegner Roms', 'Spartacus', -73, -71, 'IN', 'Anführer der Sklaven'],
    ['Gegner Roms', 'Vercingetorix', -52, -52, 'GA', 'Anführer der Gallier'],
    ['Gegner Roms', 'Kleopatra VII.', -51, -30, 'HE', 'Königin von Ägypten'],
    ['Gegner Roms', 'Arminius', 9, 21, 'GE', 'Fürst der Cherusker'],
    ['Gegner Roms', 'Boudicca', 60, 61, 'GA', 'Königin in Britannien, Aufstand'],
    ['Gegner Roms', 'Decebalus', 87, 106, '-', 'König der Daker'],
    ['Gegner Roms', 'Schapur I.', 240, 270, 'PA', 'Perserkönig'],
    ['Gegner Roms', 'Zenobia', 267, 272, 'IN', 'Herrscherin von Palmyra'],
    ['Gegner Roms', 'Alarich', 395, 410, 'GE', 'König der Westgoten'],
    ['Gegner Roms', 'Geiserich', 428, 477, 'GE', 'König der Vandalen'],
    ['Gegner Roms', 'Attila', 434, 453, 'HU', 'König der Hunnen'],
    ['Gegner Roms', 'Odoaker', 476, 493, 'GE', 'König in Italien']
  ];
  const RULER_GROUPS = [['Könige Roms', 'R'], ['Römische Republik', 'R'], ['Kaiser', 'R'], ['Gegner Roms', 'KA']];
  const RULER_NOTES = {
    'Römische Republik': 'In der Republik regieren jedes Jahr zwei gewählte Konsuln. Hier stehen die bekanntesten Politiker und Feldherren.',
    'Könige Roms': 'Die Königszeit kennen wir vor allem aus Sagen. Die Jahreszahlen sind Überlieferung, nicht gesichert.'
  };

  const OVERVIEW = {
    koenigszeit: {
      title: 'Königszeit (753–509 v. Chr.)',
      ursachen: ['Auf den Hügeln am Tiber liegen Dörfer an einer Furt und an Handelswegen.', 'Nachbarn: Latiner, Sabiner und die reichen Etrusker im Norden.'],
      verlauf: ['753: Gründung durch Romulus (Sage).', 'Sieben Könige, die letzten drei stammen aus Etrurien.', 'Die Etrusker bauen Forum, Kanäle und Tempel.', '509: Die Könige werden vertrieben.'],
      folgen: ['Aus Dörfern wird eine Stadt.', 'Rom wird Republik und will nie wieder einen König.'],
      merksatz: '7–5–3, Rom schlüpft aus dem Ei: 753 v. Chr. wird Rom der Sage nach gegründet.'
    },
    republik: {
      title: 'Republik (509–27 v. Chr.)',
      ursachen: ['Rom regiert sich selbst mit Senat, Volksversammlung und jährlich gewählten Beamten.', 'Ein starkes Bürgerheer und geschickte Bündnisse („Teile und herrsche“).'],
      verlauf: ['Bis 272: Eroberung Italiens (Latiner, Samniten, Pyrrhus).', '264–146: Punische Kriege gegen Karthago, Siege im Osten.', '133–31: Bürgerkriege (Gracchen, Marius, Sulla, Caesar, Octavian).'],
      folgen: ['Rom beherrscht das ganze Mittelmeer („unser Meer“).', 'Die Republik zerbricht an den Machtkämpfen ihrer Feldherren.'],
      merksatz: 'Hannibal ante portas! Der Feind vor den Toren wurde in Rom zum Schreckensruf, doch am Ende siegte Rom über Karthago.'
    },
    kaiserzeit: {
      title: 'Kaiserzeit (27 v. Chr.–476 n. Chr.)',
      ursachen: ['Nach den Bürgerkriegen wünschen sich viele Frieden und Ordnung.', 'Augustus vereint alle Macht in seiner Hand.'],
      verlauf: ['27 v. Chr.: Augustus wird erster Kaiser, 200 Jahre „Römischer Friede“.', '117 n. Chr.: Größte Ausdehnung unter Trajan.', '235–284: Reichskrise.', '313: Christentum erlaubt, 395: Teilung des Reiches.', '476: Ende Westroms.'],
      folgen: ['Latein, Recht, Straßen, Städte und das Christentum prägen Europa bis heute.', 'Ostrom besteht bis 1453 weiter.'],
      merksatz: 'Augustus (27 v. Chr.) war der erste, Romulus Augustulus (476 n. Chr.) der letzte Kaiser im Westen.'
    }
  };

  const QUIZ = [
    { c: 'koenigszeit', type: 'when', q: 'Wann wurde Rom der Sage nach gegründet?', a: ['753 v. Chr.', '509 v. Chr.', '44 v. Chr.', '476 n. Chr.'], ok: 0, ev: 'gruendung753', why: 'Merksatz: 7–5–3, Rom schlüpft aus dem Ei.' },
    { c: 'koenigszeit', type: 'mc', q: 'Wer säugte der Sage nach Romulus und Remus?', a: ['Eine Wölfin', 'Eine Bärin', 'Eine Ziege', 'Eine Löwin'], ok: 0, ev: 'gruendung753', why: 'Die Wölfin (lupa) ist bis heute das Wappentier Roms.' },
    { c: 'koenigszeit', type: 'mc', q: 'Welches Volk stellte die letzten Könige Roms?', a: ['Die Etrusker', 'Die Griechen', 'Die Gallier', 'Die Karthager'], ok: 0, ev: 'etrusker616', why: 'Tarquinius Priscus, Servius Tullius und Tarquinius Superbus regierten in der etruskischen Zeit Roms.' },
    { c: 'koenigszeit', type: 'mc', q: 'Wer regierte Rom nach der Vertreibung der Könige?', a: ['Zwei Konsuln, jedes Jahr neu gewählt', 'Ein Kaiser', 'Ein Pharao', 'Der Papst'], ok: 0, ev: 'republik509', why: 'Zwei Konsuln sollten sich gegenseitig kontrollieren, damit keiner zu mächtig wird.' },
    { c: 'republik', type: 'mc', q: 'Was bedeutet „Pyrrhussieg“?', a: ['Ein Sieg mit so hohen Verlusten, dass er fast wie eine Niederlage ist', 'Ein Sieg mit Elefanten', 'Ein Sieg auf See', 'Ein Sieg ohne Kampf'], ok: 0, ev: 'pyrrhus280', why: 'König Pyrrhus siegte gegen Rom, verlor aber so viele Männer, dass er den Krieg nicht gewinnen konnte.' },
    { c: 'republik', type: 'where', q: 'Tippe auf Karthago, Roms großen Gegner in den Punischen Kriegen.', a: ['karthago', 'alexandria', 'syrakus', 'cnova'], ok: 0, ev: 'karthago146', why: 'Karthago lag im heutigen Tunesien und wurde 146 v. Chr. zerstört.' },
    { c: 'republik', type: 'mc', q: 'Womit überquerte Hannibal die Alpen?', a: ['Mit einem Heer und Kriegselefanten', 'Mit Schiffen', 'Mit Pferdewagen auf einer Römerstraße', 'Allein als Spion'], ok: 0, ev: 'hannibal218', why: '218 v. Chr. zog Hannibal mit etwa 37 Elefanten über die Alpen; fast alle starben.' },
    { c: 'republik', type: 'where', q: 'Wo vernichtete Hannibal 216 v. Chr. ein riesiges römisches Heer?', a: ['cannae', 'zama', 'alesia', 'pharsalos'], ok: 0, ev: 'cannae216', why: 'Cannae liegt in Apulien in Süditalien.' },
    { c: 'republik', type: 'mc', q: 'Wer besiegte Hannibal bei Zama?', a: ['Scipio', 'Caesar', 'Pompeius', 'Augustus'], ok: 0, ev: 'zama202', why: 'Scipio erhielt danach den Ehrennamen „Africanus“.' },
    { c: 'republik', type: 'mc', q: 'Wer führte den großen Sklavenaufstand 73–71 v. Chr. an?', a: ['Spartacus', 'Arminius', 'Vercingetorix', 'Brennus'], ok: 0, ev: 'spartacus73', why: 'Der Gladiator Spartacus stammte aus Thrakien.' },
    { c: 'republik', type: 'where', q: 'Welches Land eroberte Caesar von 58 bis 51 v. Chr.? Tippe auf die Festung, in der Vercingetorix aufgab.', a: ['alesia', 'numantia', 'sagunt', 'teutoburg'], ok: 0, ev: 'alesia52', why: 'Alesia lag in Gallien, im heutigen Burgund.' },
    { c: 'republik', type: 'when', q: 'Wann wurde Caesar ermordet?', a: ['44 v. Chr.', '753 v. Chr.', '9 n. Chr.', '133 v. Chr.'], ok: 0, ev: 'iden44', why: 'Am 15. März 44 v. Chr., den Iden des März.' },
    { c: 'kaiserzeit', type: 'mc', q: 'Wer war der erste römische Kaiser?', a: ['Augustus', 'Caesar', 'Nero', 'Konstantin'], ok: 0, ev: 'augustus27', why: 'Caesar war Diktator, aber erst Octavian wurde als Augustus 27 v. Chr. der erste Kaiser.' },
    { c: 'kaiserzeit', type: 'where', q: 'Wo wurden 9 n. Chr. drei römische Legionen vernichtet?', a: ['teutoburg', 'alesia', 'adrianopel', 'catalaunum'], ok: 0, ev: 'varus9', why: 'Die Varusschlacht fand in Germanien statt, ein Kampfplatz liegt bei Kalkriese in Niedersachsen.' },
    { c: 'kaiserzeit', type: 'mc', q: 'Welche Stadt begrub der Vesuv im Jahr 79?', a: ['Pompeji', 'Ostia', 'Ravenna', 'Capua'], ok: 0, ev: 'vesuv79', why: 'Unter der Asche blieb Pompeji erhalten. Heute kann man durch die Straßen gehen.' },
    { c: 'kaiserzeit', type: 'mc', q: 'Unter welchem Kaiser war das Reich am größten?', a: ['Trajan', 'Augustus', 'Nero', 'Romulus Augustulus'], ok: 0, ev: 'trajan117', why: 'Um 117 n. Chr. reichte das Reich von Britannien bis Mesopotamien.' },
    { c: 'kaiserzeit', type: 'mc', q: 'Welcher Kaiser erlaubte 313 das Christentum?', a: ['Konstantin', 'Diokletian', 'Nero', 'Hadrian'], ok: 0, ev: 'milvische312', why: 'Nach dem Sieg an der Milvischen Brücke förderte Konstantin die Christen.' },
    { c: 'kaiserzeit', type: 'where', q: 'Tippe auf Konstantinopel, die neue Hauptstadt ab 330.', a: ['byzanz', 'athen', 'antiochia', 'alexandria'], ok: 0, ev: 'konstantinopel330', why: 'Konstantinopel, das alte Byzantion, heißt heute Istanbul.' },
    { c: 'kaiserzeit', type: 'when', q: 'Wann endete das Weströmische Reich?', a: ['476 n. Chr.', '395 n. Chr.', '27 v. Chr.', '1453 n. Chr.'], ok: 0, ev: 'ende476', why: 'Odoaker setzte 476 Romulus Augustulus ab. 1453 endete Ostrom.' }
  ];

  window.HISTORY = {
    ID: 'rom', TITLE: 'Das Römische Reich', ICON: '🦅',
    SUBTITLE: '753 v. Chr.–476 n. Chr. · Königszeit, Republik, Kaiserzeit', ALL_LABEL: '753 v.–476 n. Chr.',
    VIEW: [12, 43, 1.1], VIEW_MOBILE: [12.5, 42], YEARS: 'signed', HOLD: 12, MAXZOOM: 40, RULER_GROUPS, RULER_NOTES,
    OTHER_LABEL: 'Andere Völker (nicht beteiligt)',
    KINDS: { gruendung: ['🏙️', 'Gründung'], reform: ['⚖️', 'Gesetz oder Reform'], kultur: ['🏛️', 'Bauwerk und Kultur'], vulkan: ['🌋', 'Naturkatastrophe'] },
    T, A, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(753, 4), END: A(476, 13)
  };
})();
