// Die Kreuzzüge (1095–1291)
(function () {
  const T = (y, m = 1) => y - 1 + (m - 1) / 12;

  const FACTIONS = {
    KR: { color: '#c0392b', name: 'Kreuzfahrer und Kreuzfahrerstaaten', short: 'Kreuzfahrer', bloc: 'chr' },
    FR: { color: '#3b6fb6', name: 'Königreich Frankreich', short: 'Frankreich', bloc: 'chr' },
    EN: { color: '#a83279', name: 'England (mit Besitzungen in Frankreich)', short: 'England', bloc: 'chr' },
    HR: { color: '#d4a017', name: 'Heiliges Römisches Reich', short: 'Heiliges Röm. Reich', bloc: 'chr' },
    LC: { color: '#e6d3ad', name: 'Andere christliche Reiche Europas', short: 'Christliche Reiche', bloc: 'chr' },
    LK: { color: '#ef8a78', name: 'Lateinisches Kaiserreich und Besitz Venedigs (ab 1204)', short: 'Lateiner', bloc: 'chr' },
    AR: { color: '#3aa0a0', name: 'Kleinarmenien (Kilikien)', short: 'Armenier', bloc: 'chr' },
    BY: { color: '#8e44ad', name: 'Byzantinisches Reich', short: 'Byzanz', bloc: 'by' },
    RU: { color: '#b39470', name: 'Fürstentümer der Rus', short: 'Rus', bloc: 'ru' },
    SE: { color: '#2e7d32', name: 'Seldschuken', short: 'Seldschuken', bloc: 'isl' },
    ZE: { color: '#6fae5f', name: 'Zengiden (Mossul, Aleppo, Damaskus)', short: 'Zengiden', bloc: 'isl' },
    FA: { color: '#a8c256', name: 'Fatimiden (Ägypten)', short: 'Fatimiden', bloc: 'isl' },
    AY: { color: '#ee8a2a', name: 'Ayyubiden (Saladin und seine Familie)', short: 'Ayyubiden', bloc: 'isl' },
    MA: { color: '#9b4a1c', name: 'Mamluken (Ägypten und Syrien)', short: 'Mamluken', bloc: 'isl' },
    AL: { color: '#4f8f75', name: 'Muslimische Reiche im Westen (Almoraviden, Almohaden)', short: 'Mauren', bloc: 'isl' },
    MO: { color: '#5d6d7e', name: 'Mongolen', short: 'Mongolen', bloc: 'mo' },
    N:  { color: '#cfc4a6', name: 'Andere Völker und Reiche', short: 'Andere' }
  };

  const PHASES = [
    { id: 'erster', name: 'Erster Kreuzzug', short: 'Erster', from: T(1095, 11), to: T(1100, 1), color: '#c0392b', view: [20, 41, 1.25],
      legend: { KR: 'Kreuzfahrer und ihre neuen Staaten', FR: 'Frankreich', HR: 'Heiliges Römisches Reich', EN: 'England', LC: 'Andere christliche Reiche', BY: 'Byzantinisches Reich (Kaiser Alexios I.)', SE: 'Seldschuken (Türken)', FA: 'Fatimiden (Ägypten)', AL: 'Almoraviden (Nordafrika, Spanien)', AR: 'Armenier', RU: 'Rus', N: 'Andere Reiche und Völker (z. B. Georgien, Bulgarien, Kumanen)' } },
    { id: 'staaten', name: 'Die Kreuzfahrerstaaten', short: 'Staaten', from: T(1100, 1), to: T(1189, 5), color: '#a0522d', view: [36, 34.5, 3.2],
      legend: { KR: 'Kreuzfahrerstaaten: Edessa, Antiochia, Tripolis, Jerusalem', BY: 'Byzantinisches Reich', SE: 'Seldschuken', ZE: 'Zengiden (Zengi, Nur ad-Din)', FA: 'Fatimiden', AY: 'Ayyubiden (Saladin)', AR: 'Kleinarmenien', AL: 'Almoraviden und Almohaden', FR: 'Frankreich', HR: 'Heiliges Römisches Reich', EN: 'England', LC: 'Andere christliche Reiche', RU: 'Rus', N: 'Andere Reiche und Völker (z. B. Georgien, Bulgarien, Kumanen)' } },
    { id: 'dritter', name: 'Dritter Kreuzzug', short: 'Dritter', from: T(1189, 5), to: T(1194, 3), color: '#7b241c', view: [25, 40, 1.35],
      legend: { KR: 'Kreuzfahrer und Kreuzfahrerstaaten', HR: 'Heiliges Römisches Reich (Friedrich Barbarossa)', FR: 'Frankreich (Philipp II.)', EN: 'England (Richard Löwenherz)', AY: 'Ayyubiden (Saladin)', BY: 'Byzantinisches Reich', SE: 'Rum-Seldschuken', AR: 'Kleinarmenien', LC: 'Andere christliche Reiche', AL: 'Almohaden', RU: 'Rus', N: 'Andere Reiche und Völker (z. B. Georgien, Bulgarien, Kumanen)' } },
    { id: 'spaete', name: 'Späte Kreuzzüge', short: 'Spätere', from: T(1194, 3), to: T(1292), color: '#5d4037', view: [22, 39, 1.2],
      legend: { KR: 'Kreuzfahrer, Kreuzfahrerstaaten und Ritterorden', LK: 'Lateinisches Kaiserreich und Venedig (ab 1204)', BY: 'Byzantiner (ab 1261 wieder in Konstantinopel)', AY: 'Ayyubiden', MA: 'Mamluken (ab 1250)', MO: 'Mongolen', SE: 'Rum-Seldschuken', AR: 'Kleinarmenien', FR: 'Frankreich', HR: 'Heiliges Römisches Reich', EN: 'England', LC: 'Andere christliche Reiche', AL: 'Almohaden, später Granada', RU: 'Rus', N: 'Andere Reiche und Völker (z. B. Georgien, Bulgarien, Kumanen)' } }
  ];

  // ---------- Regionen ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const S = T(1095);
  // Frankreich und England
  set('ile_de_france orleans champagne picardie berry bourbonnais burgund flandern auvergne', [[S, 'FR']]);
  set('normandie', [[S, 'LC'], [T(1106), 'EN'], [T(1204, 6), 'FR']]);
  set('anjou bretagne', [[S, 'FR'], [T(1154), 'EN'], [T(1204, 6), 'FR']]);
  set('poitou vendee limousin', [[S, 'FR'], [T(1154), 'EN'], [T(1224), 'FR']]);
  set('guyenne gascogne', [[S, 'FR'], [T(1154), 'EN']]);
  set('toulouse quercy', [[S, 'LC'], [T(1271), 'FR']]);
  set('languedoc', [[S, 'LC'], [T(1209, 7), 'KR'], [T(1229), 'FR']]);
  set('roussillon katalonien', [[S, 'LC']]);
  set('provence dauphine savoyen nizza franche_comte lothringen elsass', [[S, 'HR']]);
  set('lyonnais', [[S, 'HR'], [T(1312), 'FR']]);
  set('suedostengland wessex cornwall ostanglien mercia northumbria', [[S, 'EN']]);
  set('wales schottland_sued highlands irland_west', [[S, 'LC']]);
  set('irland_ost', [[S, 'LC'], [T(1171), 'EN']]);
  // Heiliges Römisches Reich
  set('brabant luettich luxemburg holland friesland seeland_nl niedersachsen westfalen rheinland pfalz hessen franken schwaben bayern oesterreich steiermark tirol schweiz thueringen sachsen boehmen maehren holstein lombardei piemont emilia etrurien istrien', [[S, 'HR']]);
  set('brandenburg', [[S, 'N'], [T(1157), 'HR']]);
  set('mecklenburg', [[S, 'N'], [T(1160), 'HR']]);
  set('pommern', [[S, 'LC'], [T(1181), 'HR']]);
  set('venetien ligurien romagna rom latium umbrien picenum sabiner veji volsker aequer sardinien korsika', [[S, 'LC']]);
  set('apulien kampanien lukanien bruttium samnium messapien grossgriechenland sizilien_ost sizilien_west', [[S, 'LC'], [T(1194, 12), 'HR'], [T(1266, 2), 'LC']]);
  // Iberische Halbinsel und Nordafrika
  set('galicien asturien leon kastilien_alt navarra baskenland aragon portugal_nord kastilien_neu', [[S, 'LC']]);
  set('portugal_sued', [[S, 'AL'], [T(1147, 10), 'LC']]);
  set('extremadura', [[S, 'AL'], [T(1230), 'LC']]);
  set('cordoba', [[S, 'AL'], [T(1236, 6), 'LC']]);
  set('valencia', [[S, 'LC'], [T(1102), 'AL'], [T(1238, 9), 'LC']]);
  set('murcia', [[S, 'AL'], [T(1243), 'LC']]);
  set('sevilla', [[S, 'AL'], [T(1248, 11), 'LC']]);
  set('balearen', [[S, 'AL'], [T(1229, 12), 'LC']]);
  set('granada marokko algerien_west numidien africa tripolitanien', [[S, 'AL']]);
  set('kyrenaika marmarica aegypten_unter aegypten_ober sinai', [[S, 'FA'], [T(1171, 9), 'AY'], [T(1250, 5), 'MA']]);
  set('sahara syrische_wueste arabien ostwueste', [[S, '-']]);
  set('kaukasien', [[S, 'N'], [T(1236), 'MO']]);
  // Nord- und Osteuropa
  set('jutland seeland_dk schonen goetaland svealand gotland norwegen_sued norwegen_west', [[S, 'LC']]);
  set('finnland', [[S, 'N'], [T(1249), 'LC']]);
  set('livland', [[S, 'N'], [T(1207), 'KR']]);
  set('estland', [[S, 'N'], [T(1219, 6), 'LC'], [T(1227), 'KR'], [T(1238), 'LC']]);
  set('kulm', [[S, 'LC'], [T(1231), 'KR']]);
  set('preussen', [[S, 'N'], [T(1233), 'KR']]);
  set('samogitien litauen', [[S, 'N']]);
  set('pommerellen grosspolen kleinpolen masowien podlachien schlesien', [[S, 'LC']]);
  set('ungarn_west oberungarn ungarn_ost siebenbuergen banat kroatien bosnien dalmatien', [[S, 'LC']]);
  set('kiew tschernigow poltawa smolensk polozk minsk polesien wolhynien galizien podolien pskow nowgorod twer moskau wladimir rjasan sewerien russland_nord', [[S, 'RU']]);
  set('steppe_west asow don_steppe sarai wolga_mitte ural_sued krim kuban budschak walachei moldau', [[S, 'N'], [T(1239), 'MO']]);
  set('wolgabulgarien perm', [[S, 'N'], [T(1236), 'MO']]);
  // Byzanz und Balkan
  set('bulgarien_west bulgarien_ost dobrudscha', [[S, 'BY'], [T(1185, 10), 'N']]);
  set('serbien kosovo', [[S, 'BY'], [T(1190), 'N']]);
  set('illyrien epirus rhodopen', [[S, 'BY']]);
  set('thrakien_ost konstantinopel', [[S, 'BY'], [T(1204, 4), 'LK'], [T(1261, 7), 'BY']]);
  set('makedonien', [[S, 'BY'], [T(1204, 4), 'LK'], [T(1224), 'BY']]);
  set('thessalien', [[S, 'BY'], [T(1204, 4), 'LK'], [T(1230), 'BY']]);
  set('attika boiotien mittelgriechenland euboia peloponnes sparta', [[S, 'BY'], [T(1205), 'LK']]);
  set('kykladen kreta', [[S, 'BY'], [T(1205), 'LK']]);
  set('rhodos nordaegaeis', [[S, 'BY']]);
  set('zypern', [[S, 'BY'], [T(1191, 5), 'KR']]);
  // Kleinasien
  set('bithynien troas lydien karien ostaegaeis', [[S, 'SE'], [T(1097, 6), 'BY']]);
  set('lykien pamphylien', [[S, 'SE'], [T(1120), 'BY'], [T(1207), 'SE']]);
  set('phrygien galatien lykaonien kappadokien pisidien hatti paphlagonien', [[S, 'SE']]);
  set('pontus', [[S, 'BY']]);
  set('kilikien', [[S, 'AR']]);
  set('armenien atropatene', [[S, 'SE'], [T(1236), 'MO']]);
  // Syrien, Palästina, Mesopotamien
  set('kommagene obermesopotamien', [[S, 'SE'], [T(1098, 3), 'KR'], [T(1144, 12), 'ZE'], [T(1183), 'AY'], [T(1260), 'MO']]);
  set('nordsyrien syrien_kueste', [[S, 'SE'], [T(1098, 6), 'KR'], [T(1268, 5), 'MA']]);
  set('hamath', [[S, 'SE'], [T(1128), 'ZE'], [T(1174, 10), 'AY'], [T(1260, 1), 'MO'], [T(1260, 9), 'MA']]);
  set('damaskus ituraea basan dekapolis', [[S, 'SE'], [T(1154, 4), 'ZE'], [T(1174, 10), 'AY'], [T(1260, 2), 'MO'], [T(1260, 9), 'MA']]);
  set('phoenikien', [[S, 'FA'], [T(1109, 7), 'KR'], [T(1289, 4), 'MA']]);
  set('galilaea', [[S, 'FA'], [T(1099, 7), 'KR'], [T(1187, 7), 'AY'], [T(1191, 7), 'KR'], [T(1291, 5), 'MA']]);
  set('scharon', [[S, 'FA'], [T(1099, 7), 'KR'], [T(1187, 7), 'AY'], [T(1191, 9), 'KR'], [T(1265, 3), 'MA']]);
  set('samaria', [[S, 'FA'], [T(1099, 7), 'KR'], [T(1187, 8), 'AY'], [T(1250, 5), 'MA']]);
  set('juda', [[S, 'FA'], [T(1099, 7), 'KR'], [T(1187, 10), 'AY'], [T(1229, 2), 'KR'], [T(1244, 8), 'AY'], [T(1250, 5), 'MA']]);
  set('philistaea', [[S, 'FA'], [T(1099, 8), 'KR'], [T(1187, 9), 'AY'], [T(1250, 5), 'MA']]);
  set('peraea ammon moab edom negev', [[S, 'SE'], [T(1115), 'KR'], [T(1187, 10), 'AY'], [T(1250, 5), 'MA']]);
  set('mittlerer_euphrat assyrien', [[S, 'SE'], [T(1127), 'ZE'], [T(1186), 'AY'], [T(1260), 'MO']]);
  set('babylonien sumer elam medien persis parthien karakum wueste_iran', [[S, 'SE'], [T(1194), 'N'], [T(1231), 'MO']]);

  const LABELS = [
    [2.2, 46.9, 'FRANKREICH', 'power', 1],
    [10.5, 50.6, 'HEILIGES RÖMISCHES REICH', 'power', 1],
    [-1.6, 52.6, 'ENGLAND', 'power', 1.4],
    [-4.0, 40.6, 'Iberische Halbinsel', 'region', 1.4],
    [19.5, 47.2, 'UNGARN', 'power', 1.6],
    [19.5, 52.2, 'POLEN', 'power', 1.6],
    [33.0, 53.0, 'RUS', 'power', 1.2],
    [24.5, 40.5, 'BYZANZ', 'power', 1],
    [33.0, 39.0, 'SELDSCHUKEN', 'power', 1],
    [30.5, 27.8, 'ÄGYPTEN', 'power', 1],
    [38.0, 34.8, 'Syrien', 'region', 2],
    [35.4, 31.2, 'Palästina', 'region', 2.6],
    [44.0, 33.0, 'Mesopotamien', 'region', 1.6],
    [3.0, 33.0, 'Maghreb', 'region', 1.4],
    [44.0, 47.5, 'Steppe der Kumanen', 'region', 1.6],
    [15.5, 61.0, 'Skandinavien', 'region', 1.4],
    [18.0, 36.0, 'Mittelmeer', 'sea', 0],
    [34.0, 43.4, 'Schwarzes Meer', 'sea', 0.6],
    [19.0, 56.0, 'Ostsee', 'sea', 1],
    [3.0, 55.5, 'Nordsee', 'sea', 1],
    [-7.0, 46.0, 'Atlantik', 'sea', 0.8],
    [50.0, 41.5, 'Kaspisches Meer', 'sea', 1],
    [37.5, 25.0, 'Rotes Meer', 'sea', 1.3]
  ];

  const PLACES = [
    ['clermont', 3.08, 45.78, 'Clermont', 2, ''],
    ['paris', 2.35, 48.86, 'Paris', 2, ''],
    ['vezelay', 3.75, 47.47, 'Vézelay', 3, ''],
    ['koeln', 6.96, 50.94, 'Köln', 2, ''],
    ['mainz', 8.27, 50.00, 'Mainz', 3, ''],
    ['regensburg', 12.10, 49.02, 'Regensburg', 3, ''],
    ['wien', 16.37, 48.21, 'Wien', 3, ''],
    ['duernstein', 15.52, 48.39, 'Dürnstein', 3, 'Burg an der Donau'],
    ['venedig', 12.33, 45.44, 'Venedig', 2, ''],
    ['genua', 8.95, 44.41, 'Genua', 3, ''],
    ['marseille', 5.37, 43.30, 'Marseille', 3, ''],
    ['aiguesmortes', 4.19, 43.57, 'Aigues-Mortes', 3, 'Hafen Ludwigs IX.'],
    ['beziers', 3.22, 43.34, 'Béziers', 3, ''],
    ['rom', 12.48, 41.90, 'Rom', 2, 'Sitz des Papstes'],
    ['messina', 15.55, 38.19, 'Messina', 3, ''],
    ['zara', 15.23, 44.12, 'Zara', 3, 'Heute Zadar'],
    ['lissabon', -9.14, 38.72, 'Lissabon', 2, ''],
    ['lasnavas', -3.58, 38.28, 'Las Navas de Tolosa', 3, ''],
    ['toledo', -4.03, 39.86, 'Toledo', 3, ''],
    ['granada', -3.60, 37.18, 'Granada', 3, ''],
    ['marienburg', 19.03, 54.04, 'Marienburg', 3, 'Burg des Deutschen Ordens'],
    ['kulm', 18.46, 53.35, 'Kulm', 3, ''],
    ['konstantinopel', 28.98, 41.01, 'Konstantinopel', 1, 'Hauptstadt von Byzanz'],
    ['nikaia', 29.72, 40.43, 'Nikaia', 3, ''],
    ['dorylaeum', 30.52, 39.78, 'Doryläum', 3, ''],
    ['ikonion', 32.48, 37.87, 'Ikonion (Konya)', 2, 'Hauptstadt der Rum-Seldschuken'],
    ['saleph', 33.93, 36.38, 'Fluss Saleph', 3, ''],
    ['edessa', 38.79, 37.16, 'Edessa', 2, ''],
    ['antiochia', 36.16, 36.20, 'Antiochia', 1, ''],
    ['aleppo', 37.16, 36.20, 'Aleppo', 2, ''],
    ['tripolis', 35.84, 34.44, 'Tripolis', 2, ''],
    ['damaskus', 36.30, 33.51, 'Damaskus', 1, ''],
    ['tyrus', 35.20, 33.27, 'Tyrus', 3, ''],
    ['akkon', 35.07, 32.92, 'Akkon', 1, 'Hafenstadt der Kreuzfahrer'],
    ['hattin', 35.45, 32.80, 'Hattin', 2, ''],
    ['aindschalut', 35.36, 32.55, 'Ain Dschalut', 3, ''],
    ['arsuf', 34.81, 32.20, 'Arsuf', 3, ''],
    ['jaffa', 34.75, 32.05, 'Jaffa', 3, ''],
    ['jerusalem', 35.23, 31.78, 'Jerusalem', 1, 'Heilige Stadt für Juden, Christen und Muslime'],
    ['askalon', 34.55, 31.67, 'Askalon', 3, ''],
    ['montgisard', 34.88, 31.88, 'Montgisard', 3, ''],
    ['kerak', 35.70, 31.18, 'Kerak', 3, 'Burg in Transjordanien'],
    ['kairo', 31.24, 30.04, 'Kairo', 1, ''],
    ['damiette', 31.82, 31.42, 'Damiette', 2, ''],
    ['mansura', 31.38, 31.04, 'Mansura', 3, ''],
    ['limassol', 33.04, 34.68, 'Limassol', 3, ''],
    ['bagdad', 44.40, 33.30, 'Bagdad', 1, 'Sitz des Kalifen'],
    ['mossul', 43.13, 36.34, 'Mossul', 3, ''],
    ['tunis', 10.18, 36.80, 'Tunis', 2, ''],
    ['kreta', 25.13, 35.34, 'Kreta', 3, '']
  ];

  const ROUTES = {
    volk: { f: 'KR', pts: [[6.96, 50.94], [8.27, 50.0], [11.0, 49.4], [12.1, 49.0], [16.37, 48.2], [19.0, 47.5], [20.46, 44.82], [21.9, 43.32], [23.32, 42.7], [26.56, 41.68], [28.98, 41.01], [29.3, 40.65]] },
    heer: { f: 'KR', pts: [[5.07, 49.79], [6.18, 49.12], [8.27, 50.0], [11.0, 49.4], [12.1, 49.0], [16.37, 48.2], [19.0, 47.5], [20.46, 44.82], [21.9, 43.32], [23.32, 42.7], [26.56, 41.68], [28.98, 41.01]] },
    heersued: { f: 'KR', pts: [[3.88, 45.04], [4.83, 45.76], [6.9, 45.1], [9.19, 45.46], [11.3, 44.5], [13.8, 42.6], [16.87, 41.12], [18.5, 40.6], [19.45, 41.31], [20.8, 41.1], [22.95, 40.64], [26.56, 41.68], [28.98, 41.01]] },
    nikaia: { f: 'KR', pts: [[28.98, 41.01], [29.4, 40.75], [29.72, 40.43]] },
    anatolien: { f: 'KR', pts: [[29.72, 40.43], [30.52, 39.78], [31.2, 38.7], [32.48, 37.87], [34.05, 37.5], [35.48, 38.72], [36.94, 37.58], [36.6, 36.8], [36.16, 36.2]] },
    edessa: { f: 'KR', pts: [[36.94, 37.58], [37.8, 36.9], [38.79, 37.16]] },
    jerusalemzug: { f: 'KR', pts: [[36.16, 36.2], [35.95, 35.4], [35.84, 34.44], [35.5, 33.89], [35.2, 33.27], [35.07, 32.92], [34.9, 32.5], [34.87, 31.93], [35.23, 31.78]] },
    zweiter: { f: 'FR', pts: [[6.18, 49.12], [8.27, 50.0], [12.1, 49.0], [16.37, 48.2], [19.0, 47.5], [20.46, 44.82], [21.9, 43.32], [23.32, 42.7], [26.56, 41.68], [28.98, 41.01], [29.4, 40.4], [28.0, 39.0], [27.34, 37.94], [29.1, 37.84], [30.7, 36.88], [32.5, 36.0], [35.0, 35.9], [35.95, 36.12]] },
    damaskus: { f: 'KR', pts: [[35.07, 32.92], [35.6, 33.2], [36.3, 33.51]] },
    barbarossa: { f: 'HR', pts: [[12.1, 49.0], [16.37, 48.2], [17.1, 48.15], [19.0, 47.5], [20.46, 44.82], [21.9, 43.32], [23.32, 42.7], [24.75, 42.15], [26.56, 41.68], [26.67, 40.41], [26.69, 40.35], [28.52, 38.35], [29.1, 37.84], [31.0, 38.2], [32.48, 37.87], [33.22, 37.18], [33.93, 36.38]] },
    richard1: { f: 'EN', sea: true, pts: [[5.37, 43.3], [7.5, 42.5], [9.6, 41.0], [12.0, 39.5], [14.5, 38.7], [15.55, 38.19], [16.0, 37.6], [19.0, 36.6], [22.5, 35.9], [25.0, 35.65], [26.8, 35.9], [28.2, 36.4], [30.0, 35.9], [32.0, 34.6], [33.04, 34.68]] },
    richard2: { f: 'EN', sea: true, pts: [[33.04, 34.62], [33.9, 34.4], [34.6, 33.6], [35.07, 32.92]] },
    kuestenmarsch: { f: 'KR', pts: [[35.07, 32.92], [34.99, 32.82], [34.9, 32.5], [34.81, 32.2], [34.75, 32.05]] },
    vierter: { f: 'LK', sea: true, pts: [[12.33, 45.44], [13.0, 44.9], [14.6, 44.3], [15.23, 44.12], [15.8, 43.4], [17.5, 42.3], [19.0, 41.3], [19.4, 40.3], [19.92, 39.62], [20.6, 38.2], [21.0, 37.0], [22.5, 36.3], [23.6, 36.6], [24.6, 37.4], [24.9, 38.6], [25.3, 39.6], [26.18, 40.05], [26.7, 40.4], [27.5, 40.6], [28.98, 41.01]] },
    kinder: { f: 'KR', pts: [[6.96, 50.94], [7.6, 50.36], [8.27, 50.0], [8.44, 49.32], [7.59, 47.56], [7.0, 46.2], [7.3, 45.2], [7.7, 45.07], [8.95, 44.41]] },
    fuenfter: { f: 'KR', sea: true, pts: [[35.07, 32.92], [34.3, 32.4], [33.0, 31.7], [31.82, 31.45]] },
    ludwig6: { f: 'FR', sea: true, pts: [[4.19, 43.57], [5.5, 42.5], [8.5, 39.0], [11.5, 37.2], [15.0, 36.3], [20.0, 35.3], [26.0, 34.4], [30.0, 34.4], [33.04, 34.62], [32.6, 33.0], [31.82, 31.45], [31.38, 31.04]] },
    ludwig7: { f: 'FR', sea: true, pts: [[4.19, 43.57], [6.0, 42.0], [8.0, 40.0], [9.6, 38.0], [10.32, 36.88]] },
    mongolen: { f: 'MO', pts: [[48.52, 34.8], [47.07, 34.31], [45.5, 33.9], [44.4, 33.3], [43.13, 36.34], [39.5, 36.5], [37.16, 36.2], [36.7, 34.8], [36.3, 33.51]] },
    mamluken: { f: 'MA', pts: [[31.24, 30.04], [32.3, 30.9], [33.8, 31.1], [34.45, 31.5], [34.9, 32.0], [35.36, 32.55]] },
    deutschorden: { f: 'KR', pts: [[18.46, 53.35], [19.0, 53.6], [19.4, 54.1], [20.5, 54.7]] }
  };

  const EVENTS = [
    // ===== Erster Kreuzzug =====
    { id: 'clermont1095', t: T(1095, 11), c: 'erster', k: 'politik', key: true, title: 'Der Aufruf von Clermont', date: '27. November 1095',
      at: [3.08, 45.78], z: 6,
      text: 'Der byzantinische Kaiser Alexios I. bittet den Papst um Hilfe gegen die Seldschuken, türkische Krieger, die große Teile Kleinasiens erobert haben. Papst Urban II. ruft auf einer Versammlung in Clermont die Ritter auf, den Christen im Osten zu helfen und Jerusalem zu befreien. Wer mitzieht, dem werden seine Sünden vergeben. Die Menge ruft: „Gott will es!“ Viele nähen sich ein Kreuz aus Stoff auf die Kleidung.',
      result: 'Ein Kreuzzug beginnt: ein Krieg, der als Pilgerfahrt gilt.', folge: 'Das Wort „Kreuzzug“ kam erst später auf. Die Teilnehmer nannten sich Pilger.' },
    { id: 'pogrome1096', t: T(1096, 5), c: 'erster', k: 'brand', key: true, title: 'Morde an Juden im Rheinland', date: 'Mai 1096',
      at: [8.27, 50.0], z: 6,
      text: 'Bevor die Kreuzfahrer nach Osten ziehen, fallen Banden über die jüdischen Gemeinden in Speyer, Worms und Mainz her. Sie sagen, sie wollten die „Feinde Christi“ schon zu Hause bekämpfen, und wollen ihr Geld. Bischöfe versuchen teilweise, die Juden zu schützen. Tausende werden getötet oder zur Taufe gezwungen.',
      result: 'Die blühenden jüdischen Gemeinden am Rhein werden schwer getroffen.', folge: 'Die Verfolgungen wiederholten sich bei späteren Kreuzzügen. Die alten jüdischen Friedhöfe und Gemeinden von Speyer, Worms und Mainz sind heute Weltkulturerbe.' },
    { id: 'volk1096', t: T(1096, 8), c: 'erster', k: 'feldzug', title: 'Der Volkskreuzzug', date: 'April–Oktober 1096',
      at: [29.3, 40.65], z: 2.5, route: 'volk',
      text: 'Der Prediger Peter der Einsiedler zieht mit Zehntausenden einfachen Leuten los, schlecht bewaffnet und ohne Verpflegung. Unterwegs plündern sie in Ungarn und auf dem Balkan. Kaiser Alexios lässt sie schnell nach Kleinasien übersetzen. Dort werden sie von den Seldschuken fast vollständig vernichtet.',
      sides: [{ f: 'KR', who: 'Volkskreuzzug', lead: 'Peter der Einsiedler, Walter Habenichts', force: 'ca. 20 000–40 000 Menschen' }, { f: 'SE', who: 'Rum-Seldschuken', lead: 'Sultan Kılıç Arslan I.', force: '' }],
      result: 'Der erste Zug endet in einer Katastrophe.' },
    { id: 'heer1097', t: T(1097, 4), c: 'erster', k: 'feldzug', key: true, title: 'Die Ritterheere in Konstantinopel', date: 'Ende 1096–Frühjahr 1097',
      at: [28.98, 41.01], z: 2, route: ['heer', 'heersued'],
      text: 'Gut gerüstete Heere aus Frankreich, Lothringen und Süditalien ziehen auf verschiedenen Wegen nach Konstantinopel, angeführt von Fürsten wie Gottfried von Bouillon, Raimund von Toulouse und dem Normannen Bohemund. Kaiser Alexios ist beunruhigt über die vielen Krieger in seiner Stadt. Er lässt sich schwören, dass sie eroberte byzantinische Gebiete zurückgeben.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer', lead: 'Gottfried von Bouillon, Raimund von Toulouse, Bohemund von Tarent', force: 'ca. 30 000–50 000 Kämpfer und viele Pilger' }],
      result: 'Mit byzantinischer Hilfe setzen die Heere nach Asien über.' },
    { id: 'nikaia1097', t: T(1097, 6), c: 'erster', k: 'belagerung', title: 'Eroberung von Nikaia', date: 'Mai–Juni 1097',
      at: [29.72, 40.43], z: 6, route: 'nikaia',
      text: 'Die Kreuzfahrer belagern Nikaia, die Hauptstadt der Seldschuken in Kleinasien. Byzantinische Schiffe sperren den See vor der Stadt. Die Stadt ergibt sich den Byzantinern, nicht den Kreuzfahrern, die auf Beute gehofft hatten.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer und Byzantiner', lead: '', force: '' }, { f: 'SE', who: 'Seldschuken', lead: 'Kılıç Arslan I.', force: '' }],
      result: 'Nikaia wird wieder byzantinisch.' },
    { id: 'dorylaeum1097', t: T(1097, 7), c: 'erster', k: 'land', title: 'Schlacht bei Doryläum', date: '1. Juli 1097',
      at: [30.52, 39.78], z: 5, route: 'anatolien',
      text: 'Die türkischen Reiterbogenschützen überfallen die Kreuzfahrer. Erst als ein zweites Heer eintrifft, fliehen die Seldschuken. Danach marschieren die Kreuzfahrer im Hochsommer durch das trockene Anatolien. Viele Menschen und Pferde verdursten.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer', lead: 'Bohemund, Gottfried, Raimund', force: 'ca. 30 000' }, { f: 'SE', who: 'Seldschuken', lead: 'Kılıç Arslan I.', force: 'ca. 6000–8000 Reiter' }],
      result: 'Der Weg durch Kleinasien ist frei.' },
    { id: 'edessa1098', t: T(1098, 3), c: 'erster', k: 'gruendung', title: 'Die Grafschaft Edessa', date: 'März 1098',
      at: [38.79, 37.16], z: 5, route: 'edessa',
      text: 'Balduin, der Bruder Gottfrieds, verlässt das Hauptheer und zieht nach Osten. Die armenischen Christen der Stadt Edessa holen ihn zu Hilfe und machen ihn zum Herrscher.',
      result: 'Der erste Kreuzfahrerstaat entsteht: die Grafschaft Edessa.' },
    { id: 'antiochia1098', t: T(1098, 6), c: 'erster', k: 'belagerung', key: true, title: 'Belagerung von Antiochia', date: 'Oktober 1097–Juni 1098',
      at: [36.16, 36.2], z: 6,
      text: 'Acht Monate belagern die Kreuzfahrer die riesige Stadt. Hunger und Krankheiten quälen sie. Durch Verrat eines Turmwächters gelangen sie hinein. Kurz darauf werden sie selbst von einem großen Heer des Emirs Kerbogha von Mossul eingeschlossen. Der Fund einer angeblichen „Heiligen Lanze“ gibt ihnen neuen Mut: Sie wagen einen Ausfall und siegen.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer', lead: 'Bohemund', force: 'ca. 20 000' }, { f: 'SE', who: 'Seldschukische Emire', lead: 'Kerbogha von Mossul', force: 'ca. 35 000 (unsicher)' }],
      result: 'Bohemund wird Fürst von Antiochia – gegen seinen Eid an den Kaiser.' },
    { id: 'jerusalem1099', t: T(1099, 7), c: 'erster', k: 'belagerung', key: true, title: 'Eroberung Jerusalems', date: '15. Juli 1099',
      at: [35.23, 31.78], z: 7, route: 'jerusalemzug',
      text: 'Von etwa 12 000 Kämpfern kommen die Kreuzfahrer vor Jerusalem an, das kurz zuvor die Fatimiden aus Ägypten erobert haben. Mit hölzernen Belagerungstürmen stürmen sie die Mauern. In der Stadt richten sie ein furchtbares Blutbad an Muslimen und Juden an. Gottfried von Bouillon wird Herrscher, nennt sich aber nicht König, sondern „Beschützer des Heiligen Grabes“.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer', lead: 'Gottfried von Bouillon, Raimund von Toulouse', force: 'ca. 12 000 Kämpfer' }, { f: 'FA', who: 'Fatimidische Besatzung', lead: 'Statthalter Iftikhar ad-Daula', force: 'einige Tausend' }],
      result: 'Das Königreich Jerusalem entsteht.', folge: 'Das Massaker blieb in der muslimischen Welt lange in Erinnerung.' },
    { id: 'askalon1099', t: T(1099, 8), c: 'erster', k: 'land', title: 'Schlacht bei Askalon', date: '12. August 1099',
      at: [34.55, 31.67], z: 6,
      text: 'Ein Heer der Fatimiden kommt aus Ägypten, um Jerusalem zurückzuerobern. Die Kreuzfahrer überraschen es bei Askalon und schlagen es in die Flucht. Danach kehren die meisten Kreuzfahrer nach Hause zurück.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer', lead: 'Gottfried von Bouillon', force: 'ca. 10 000' }, { f: 'FA', who: 'Fatimiden', lead: 'Wesir al-Afdal', force: 'ca. 20 000' }],
      result: 'Der Erste Kreuzzug ist zu Ende.' },
    // ===== Kreuzfahrerstaaten =====
    { id: 'balduin1100', t: T(1100, 12), c: 'staaten', k: 'politik', title: 'Balduin I. wird König', date: 'Weihnachten 1100',
      at: [35.2, 31.7], z: 6,
      text: 'Nach Gottfrieds Tod wird sein Bruder Balduin in Betlehem zum König von Jerusalem gekrönt. Er erobert Küstenstädte wie Akkon (1104) mit Hilfe italienischer Flotten aus Genua, Pisa und Venedig, die dafür eigene Stadtviertel und Handelsrechte bekommen.',
      result: 'Das Königreich Jerusalem wächst.', folge: 'In den Kreuzfahrerstaaten herrscht eine kleine Oberschicht aus Europa über eine Mehrheit von orientalischen Christen, Muslimen und Juden. Man nannte die Europäer „Franken“.' },
    { id: 'tripolis1109', t: T(1109, 7), c: 'staaten', k: 'belagerung', title: 'Die Grafschaft Tripolis', date: 'Juli 1109',
      at: [35.84, 34.44], z: 6,
      text: 'Nach jahrelanger Belagerung fällt die reiche Hafenstadt Tripolis. Die Bibliothek der Stadt verbrennt. Mit der Grafschaft Tripolis entsteht der vierte und letzte Kreuzfahrerstaat.',
      result: 'Vier Kreuzfahrerstaaten: Edessa, Antiochia, Tripolis und Jerusalem.' },
    { id: 'templer1120', t: T(1120), c: 'staaten', k: 'orden', key: true, title: 'Die Ritterorden', date: 'um 1120',
      at: [35.235, 31.778], z: 8,
      text: 'In Jerusalem gründen Ritter um Hugo von Payns eine Gemeinschaft, die Pilger schützen soll. Sie wohnen auf dem Tempelberg und heißen deshalb Templer. Sie leben wie Mönche, kämpfen aber als Ritter. Auch die Johanniter, ursprünglich Pfleger in einem Krankenhaus, werden ein Ritterorden. Später kommt der Deutsche Orden dazu.',
      result: 'Die Ritterorden werden die stärksten Truppen der Kreuzfahrerstaaten.', folge: 'Die Orden bauen riesige Burgen wie den Krak des Chevaliers. Die Johanniter bestehen bis heute (Malteser, Johanniter-Unfallhilfe).' },
    { id: 'edessa1144', t: T(1144, 12), c: 'staaten', k: 'belagerung', key: true, title: 'Zengi erobert Edessa', date: 'Dezember 1144',
      at: [38.79, 37.16], z: 5,
      text: 'Imad ad-Din Zengi, Herrscher von Mossul und Aleppo, erobert Edessa. Der erste Kreuzfahrerstaat ist verloren. In der muslimischen Welt wird Zengi als Held des „Dschihad“, des heiligen Kampfes, gefeiert.',
      sides: [{ f: 'ZE', who: 'Zengiden', lead: 'Zengi', force: '' }, { f: 'KR', who: 'Grafschaft Edessa', lead: 'Graf Joscelin II. (abwesend)', force: 'schwache Besatzung' }],
      result: 'In Europa wird zu einem neuen Kreuzzug aufgerufen.' },
    { id: 'zweiter1147', t: T(1147, 6), c: 'staaten', k: 'feldzug', key: true, title: 'Der Zweite Kreuzzug', date: '1147–1149',
      at: [30.7, 36.88], z: 2, route: 'zweiter',
      text: 'Der berühmte Mönch Bernhard von Clairvaux begeistert König Ludwig VII. von Frankreich und den deutschen König Konrad III. für einen neuen Kreuzzug. Beide Heere ziehen über Land nach Osten und werden in Kleinasien von den Seldschuken schwer geschlagen.',
      sides: [{ f: 'FR', who: 'Franzosen', lead: 'Ludwig VII., Eleonore von Aquitanien', force: '' }, { f: 'HR', who: 'Deutsche', lead: 'Konrad III.', force: '' }, { f: 'SE', who: 'Seldschuken', lead: 'Sultan Masud', force: '' }],
      result: 'Nur Reste der Heere erreichen das Heilige Land.' },
    { id: 'lissabon1147', t: T(1147, 10), c: 'staaten', k: 'belagerung', title: 'Eroberung Lissabons', date: 'Oktober 1147',
      at: [-9.14, 38.72], z: 6,
      text: 'Kreuzfahrer aus England, Flandern und Deutschland, die per Schiff ins Heilige Land wollen, machen in Portugal halt. Sie helfen König Afonso I., Lissabon von den Mauren zu erobern. Auch der Kampf gegen die Muslime in Spanien (Reconquista) und gegen heidnische Slawen an der Ostsee gilt jetzt als Kreuzzug.',
      result: 'Lissabon wird portugiesisch, später Hauptstadt.' },
    { id: 'damaskus1148', t: T(1148, 7), c: 'staaten', k: 'belagerung', title: 'Gescheitert vor Damaskus', date: 'Juli 1148',
      at: [36.3, 33.51], z: 6, route: 'damaskus',
      text: 'Statt Edessa zurückzuerobern, greifen die Kreuzfahrer Damaskus an – eine Stadt, die bis dahin mit Jerusalem verbündet war. Nach vier Tagen brechen sie die Belagerung ab.',
      result: 'Der Zweite Kreuzzug ist gescheitert.', folge: '1154 übernimmt Nur ad-Din, Zengis Sohn, Damaskus. Syrien ist jetzt vereint gegen die Kreuzfahrer.' },
    { id: 'saladin1174', t: T(1174, 10), c: 'staaten', k: 'politik', key: true, title: 'Saladin vereint Ägypten und Syrien', date: '1169–1174',
      at: [31.24, 30.04], z: 3,
      text: 'Der kurdische Offizier Salah ad-Din, im Westen Saladin genannt, wird 1169 Wesir in Ägypten. 1171 beendet er die Herrschaft der Fatimiden. Nach dem Tod Nur ad-Dins nimmt er 1174 Damaskus ein. Seine Familie, die Ayyubiden, herrscht nun über Ägypten und Syrien.',
      result: 'Die Kreuzfahrerstaaten sind von einem starken Reich umzingelt.', folge: 'Saladin galt auch bei seinen Gegnern als ritterlich und großzügig.' },
    { id: 'montgisard1177', t: T(1177, 11), c: 'staaten', k: 'land', title: 'Schlacht bei Montgisard', date: '25. November 1177',
      at: [34.88, 31.88], z: 6,
      text: 'Der junge König Balduin IV. von Jerusalem leidet an Lepra. Trotzdem führt der 16-Jährige seine Ritter in die Schlacht und überrascht Saladins Heer bei Montgisard. Saladin entkommt nur knapp.',
      sides: [{ f: 'KR', who: 'Königreich Jerusalem', lead: 'Balduin IV.', force: 'ca. 375 Ritter und einige Tausend Fußsoldaten' }, { f: 'AY', who: 'Saladins Heer', lead: 'Saladin', force: 'ca. 26 000 (unsicher)' }],
      result: 'Ein großer Sieg der Kreuzfahrer – aber nur ein Aufschub.' },
    { id: 'hattin1187', t: T(1187, 7), c: 'staaten', k: 'land', key: true, title: 'Schlacht bei Hattin', date: '4. Juli 1187',
      at: [35.45, 32.8], z: 6,
      text: 'Rainald von Châtillon, Herr der Burg Kerak, überfällt trotz Waffenstillstand muslimische Karawanen. Saladin greift an. König Guido führt sein Heer in brütender Hitze durch wasserloses Land. Bei den „Hörnern von Hattin“ eingeschlossen, verdurstend und vom Rauch der angezündeten Felder umhüllt, wird das Heer vernichtet. Saladin tötet Rainald eigenhändig, schont aber König Guido.',
      sides: [{ f: 'KR', who: 'Königreich Jerusalem und Ritterorden', lead: 'König Guido von Lusignan, Rainald von Châtillon', force: 'ca. 20 000' }, { f: 'AY', who: 'Ayyubiden', lead: 'Saladin', force: 'ca. 30 000' }],
      result: 'Das Heer des Königreichs Jerusalem existiert nicht mehr.' },
    { id: 'jerusalem1187', t: T(1187, 10), c: 'staaten', k: 'belagerung', key: true, title: 'Saladin erobert Jerusalem', date: '2. Oktober 1187',
      at: [35.23, 31.78], z: 7,
      text: 'Nach kurzer Belagerung übergibt Balian von Ibelin die Stadt. Anders als die Kreuzfahrer 1099 richtet Saladin kein Blutbad an. Die Christen dürfen gegen Lösegeld abziehen; vielen Armen erlässt er es. Die Kirchen bleiben weitgehend erhalten. Bis auf Tyrus, Tripolis und Antiochia fallen fast alle Städte der Kreuzfahrer.',
      sides: [{ f: 'AY', who: 'Ayyubiden', lead: 'Saladin', force: '' }, { f: 'KR', who: 'Verteidiger', lead: 'Balian von Ibelin', force: 'wenige Ritter, viele Flüchtlinge' }],
      result: 'Jerusalem ist wieder muslimisch.', folge: 'Papst Gregor VIII. ruft zum Dritten Kreuzzug auf.' },
    // ===== Dritter Kreuzzug =====
    { id: 'akkon1189', t: T(1189, 8), c: 'dritter', k: 'belagerung', title: 'Belagerung von Akkon beginnt', date: 'August 1189',
      at: [35.07, 32.92], z: 6,
      text: 'Der freigelassene König Guido belagert mit einem kleinen Heer die Hafenstadt Akkon. Saladin schließt wiederum die Belagerer ein. Fast zwei Jahre dauert die doppelte Belagerung. Immer mehr Kreuzfahrer kommen über das Meer hinzu; Seuchen fordern viele Opfer.',
      result: 'Akkon wird zum Brennpunkt des Krieges.' },
    { id: 'barbarossa1190', t: T(1190, 6), c: 'dritter', k: 'feldzug', key: true, title: 'Barbarossa ertrinkt im Saleph', date: '10. Juni 1190',
      at: [33.93, 36.38], z: 3, route: 'barbarossa',
      text: 'Kaiser Friedrich I., genannt Barbarossa (Rotbart), führt ein großes, gut geordnetes Heer über Land. Er schlägt die Seldschuken und erobert ihre Hauptstadt Ikonion. Doch beim Überqueren des Flusses Saleph in Kleinasien ertrinkt der fast 70-jährige Kaiser. Ohne ihn löst sich das Heer größtenteils auf.',
      sides: [{ f: 'HR', who: 'Kaiserliches Heer', lead: 'Friedrich I. Barbarossa', force: 'ca. 15 000 (frühere Angaben bis 100 000)' }, { f: 'SE', who: 'Rum-Seldschuken', lead: 'Kılıç Arslan II.', force: '' }],
      result: 'Nur wenige Deutsche erreichen Akkon.', folge: 'Eine Sage erzählt, Barbarossa sei nicht tot, sondern schlafe im Kyffhäuser-Berg und werde eines Tages zurückkehren.' },
    { id: 'zypern1191', t: T(1191, 5), c: 'dritter', k: 'land', title: 'Richard Löwenherz erobert Zypern', date: 'Mai 1191',
      at: [33.04, 34.68], z: 3, route: 'richard1',
      text: 'König Richard I. von England, genannt Löwenherz, und König Philipp II. von Frankreich reisen mit Schiffen. Nach einem Winter auf Sizilien wird Richards Flotte nach Zypern verschlagen. Als der Herrscher der Insel seine Leute schlecht behandelt, erobert Richard die ganze Insel.',
      result: 'Zypern wird ein Kreuzfahrerstaat und bleibt es 300 Jahre.' },
    { id: 'akkon1191', t: T(1191, 7), c: 'dritter', k: 'belagerung', key: true, title: 'Eroberung von Akkon', date: '12. Juli 1191',
      at: [35.07, 32.92], z: 6, route: 'richard2',
      text: 'Mit den Truppen Richards und Philipps und ihren Belagerungsmaschinen fällt Akkon endlich. Als die Verhandlungen mit Saladin stocken, lässt Richard rund 2700 muslimische Gefangene vor der Stadt töten. Philipp kehrt bald darauf nach Frankreich zurück.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer', lead: 'Richard Löwenherz, Philipp II., Guido von Lusignan', force: 'mehrere zehntausend' }, { f: 'AY', who: 'Besatzung und Entsatzheer', lead: 'Saladin', force: '' }],
      result: 'Akkon wird die neue Hauptstadt des Königreichs Jerusalem.' },
    { id: 'arsuf1191', t: T(1191, 9), c: 'dritter', k: 'land', title: 'Schlacht bei Arsuf', date: '7. September 1191',
      at: [34.81, 32.2], z: 6, route: 'kuestenmarsch',
      text: 'Richard marschiert an der Küste nach Süden, seine Flotte begleitet ihn. Saladins Bogenschützen greifen das Heer tagelang an. Bei Arsuf brechen die Ritter aus, und Richard führt einen gewaltigen Reiterangriff.',
      sides: [{ f: 'KR', who: 'Kreuzfahrer', lead: 'Richard Löwenherz', force: 'ca. 20 000' }, { f: 'AY', who: 'Ayyubiden', lead: 'Saladin', force: 'ca. 25 000' }],
      result: 'Richard erobert Jaffa, Jerusalem aber erreicht er nicht.' },
    { id: 'jaffa1192', t: T(1192, 9), c: 'dritter', k: 'vertrag', key: true, title: 'Waffenstillstand von Jaffa', date: '2. September 1192',
      at: [34.75, 32.05], z: 6,
      text: 'Zweimal kommt Richard bis kurz vor Jerusalem, aber er weiß, dass er die Stadt nicht halten könnte. Richard und Saladin schließen einen Waffenstillstand: Die Küste von Tyrus bis Jaffa bleibt christlich, Jerusalem muslimisch. Christliche Pilger dürfen die heiligen Stätten besuchen.',
      sides: [{ f: 'EN', who: 'Kreuzfahrer', lead: 'Richard Löwenherz', force: '' }, { f: 'AY', who: 'Ayyubiden', lead: 'Saladin', force: '' }],
      result: 'Ein Kompromiss: Pilgerfahrt ja, Jerusalem nein.', folge: 'Saladin stirbt 1193 in Damaskus. Die beiden Gegner haben sich nie persönlich getroffen.' },
    { id: 'duernstein1192', t: T(1192, 12), c: 'dritter', k: 'politik', title: 'Richard in Gefangenschaft', date: 'Dezember 1192–Februar 1194',
      at: [15.52, 48.39], z: 6,
      text: 'Auf der Heimreise wird Richard bei Wien erkannt und von Herzog Leopold V. von Österreich gefangen genommen; die beiden hatten sich vor Akkon zerstritten. Er sitzt in der Burg Dürnstein, dann übergibt man ihn Kaiser Heinrich VI. England muss ein riesiges Lösegeld zahlen: 150 000 Mark Silber.',
      result: 'Richard kommt 1194 frei.', folge: 'Mit dem Lösegeld wurden unter anderem die Stadtmauern von Wien gebaut. Die Sage vom Sänger Blondel, der Richard fand, und die Geschichten von Robin Hood spielen in dieser Zeit.' },
    // ===== Späte Kreuzzüge =====
    { id: 'zara1202', t: T(1202, 11), c: 'spaete', k: 'belagerung', title: 'Der Vierte Kreuzzug erobert Zara', date: 'November 1202',
      at: [15.23, 44.12], z: 6,
      text: 'Papst Innozenz III. ruft zu einem neuen Kreuzzug auf. Die Kreuzfahrer bestellen bei Venedig Schiffe, können sie aber nicht bezahlen. Der Doge Enrico Dandolo verlangt dafür, dass sie die christliche Stadt Zara an der Adria für Venedig erobern. Der Papst bannt sie dafür.',
      result: 'Der Kreuzzug ist vom Ziel abgekommen.' },
    { id: 'konstantinopel1204', t: T(1204, 4), c: 'spaete', k: 'brand', key: true, title: 'Plünderung Konstantinopels', date: '12.–15. April 1204',
      at: [28.98, 41.01], z: 4, route: 'vierter',
      text: 'Ein byzantinischer Prinz verspricht den Kreuzfahrern viel Geld, wenn sie ihm auf den Thron helfen. Als das Geld ausbleibt, stürmen sie die reichste Stadt der Christenheit. Drei Tage lang plündern sie Kirchen und Paläste. Die bronzenen Pferde der Pferderennbahn bringt man nach Venedig.',
      sides: [{ f: 'LK', who: 'Kreuzfahrer und Venezianer', lead: 'Doge Enrico Dandolo, Bonifatius von Montferrat', force: 'ca. 20 000' }, { f: 'BY', who: 'Byzantiner', lead: 'Alexios V.', force: '' }],
      result: 'Das Lateinische Kaiserreich entsteht; Venedig bekommt Kreta und viele Inseln.', folge: 'Erst 1261 erobern die Byzantiner ihre Hauptstadt zurück. Die Spaltung zwischen katholischer und orthodoxer Kirche wird tiefer. Die Pferde stehen bis heute in Venedig (als Kopien an der Markuskirche).' },
    { id: 'albigenser1209', t: T(1209, 7), c: 'spaete', k: 'brand', title: 'Kreuzzug gegen die Katharer', date: 'ab Juli 1209',
      at: [3.22, 43.34], z: 6,
      text: 'In Südfrankreich glauben viele Menschen an eine eigene Form des Christentums: die Katharer, auch Albigenser genannt. Der Papst ruft zum Kreuzzug gegen sie auf. In Béziers werden fast alle Einwohner getötet, Katholiken wie Katharer. Der Krieg dauert 20 Jahre.',
      result: 'Südfrankreich kommt unter die Herrschaft des französischen Königs.', folge: 'Um Abweichler zu verfolgen, entsteht die Inquisition.' },
    { id: 'kinder1212', t: T(1212, 7), c: 'spaete', k: 'feldzug', title: 'Der Kinderkreuzzug', date: '1212',
      at: [8.95, 44.41], z: 4, route: 'kinder',
      text: 'Ein Junge namens Nikolaus aus Köln predigt, junge Menschen ohne Waffen würden Jerusalem befreien; das Meer werde sich vor ihnen teilen. Tausende, meist arme junge Leute, ziehen über die Alpen nach Genua. Das Meer teilt sich nicht. Viele sterben oder kehren enttäuscht heim.',
      result: 'Der Zug zerfällt in Italien.', folge: 'Wie viele echte Kinder dabei waren, ist unsicher. Manche Forscher sehen hier einen Ursprung der Sage vom Rattenfänger von Hameln.' },
    { id: 'lasnavas1212', t: T(1212, 7), c: 'spaete', k: 'land', title: 'Las Navas de Tolosa', date: '16. Juli 1212',
      at: [-3.58, 38.28], z: 6,
      text: 'Auch in Spanien wird zum Kreuzzug aufgerufen. Die Könige von Kastilien, Aragón und Navarra besiegen gemeinsam das Heer der Almohaden aus Nordafrika.',
      sides: [{ f: 'LC', who: 'Christliche Königreiche Spaniens', lead: 'Alfons VIII. von Kastilien, Peter II. von Aragón, Sancho VII. von Navarra', force: 'ca. 12 000–14 000' }, { f: 'AL', who: 'Almohaden', lead: 'Kalif Muhammad an-Nasir', force: 'ca. 22 000–30 000' }],
      result: 'Die muslimische Herrschaft in Spanien bricht zusammen; bald bleibt nur Granada.' },
    { id: 'damiette1219', t: T(1219, 11), c: 'spaete', k: 'belagerung', title: 'Der Fünfte Kreuzzug und Franz von Assisi', date: '1218–1221',
      at: [31.82, 31.42], z: 5, route: 'fuenfter',
      text: 'Die Kreuzfahrer greifen Ägypten an, um Jerusalem einzutauschen, und erobern Damiette am Nil. Während der Belagerung geht der Mönch Franz von Assisi ohne Waffen ins Lager des Sultans al-Kamil und spricht mit ihm. Der Sultan bietet Jerusalem gegen Damiette an, doch die Kreuzfahrer lehnen ab. 1221 bleiben sie in der Nilflut stecken und müssen aufgeben.',
      result: 'Der Fünfte Kreuzzug scheitert.' },
    { id: 'friedrich1229', t: T(1229, 2), c: 'spaete', k: 'vertrag', key: true, title: 'Friedrich II. gewinnt Jerusalem durch Verhandlung', date: '18. Februar 1229',
      at: [34.75, 32.05], z: 6,
      text: 'Kaiser Friedrich II., der Arabisch versteht und mit muslimischen Gelehrten Briefe wechselt, zieht ins Heilige Land, obwohl der Papst ihn gebannt hat. Ohne Schlacht handelt er mit Sultan al-Kamil einen Vertrag aus: Jerusalem, Betlehem und Nazaret werden für zehn Jahre christlich. Der Tempelberg bleibt in muslimischer Hand.',
      sides: [{ f: 'HR', who: 'Kaiser', lead: 'Friedrich II.', force: 'kleines Heer' }, { f: 'AY', who: 'Ayyubiden', lead: 'Sultan al-Kamil', force: '' }],
      result: 'Jerusalem ist wieder christlich – bis 1244.', folge: 'Viele Christen und Muslime waren empört über den Kompromiss.' },
    { id: 'preussen1231', t: T(1231), c: 'spaete', k: 'feldzug', title: 'Der Deutsche Orden in Preußen', date: 'ab 1231',
      at: [19.03, 54.04], z: 4, route: 'deutschorden',
      text: 'Herzog Konrad von Masowien holt den Deutschen Orden gegen die heidnischen Pruzzen ins Land. Mit Kreuzfahrern aus dem ganzen Reich erobert der Orden in 50 Jahren Preußen. Er gründet Städte wie Thorn und Königsberg und baut später die Marienburg.',
      result: 'An der Ostsee entsteht ein Staat des Deutschen Ordens.', folge: 'Das Land und der Name „Preußen“ gehen auf diesen Ordensstaat zurück.' },
    { id: 'jerusalem1244', t: T(1244, 8), c: 'spaete', k: 'brand', title: 'Jerusalem endgültig verloren', date: 'August 1244',
      at: [35.23, 31.78], z: 7,
      text: 'Choresmische Reiter, die vor den Mongolen nach Westen geflohen sind, stürmen und plündern Jerusalem. Kurz darauf werden die Kreuzfahrer bei La Forbie nahe Gaza vernichtend geschlagen.',
      result: 'Jerusalem bleibt bis 1917 unter muslimischer Herrschaft.' },
    { id: 'mansura1250', t: T(1250, 4), c: 'spaete', k: 'land', key: true, title: 'Ludwig IX. in Ägypten gefangen', date: '1249–1250',
      at: [31.38, 31.04], z: 5, route: 'ludwig6',
      text: 'Der fromme König Ludwig IX. von Frankreich (später „der Heilige“) erobert Damiette und zieht nach Kairo. Bei Mansura werden die Kreuzfahrer geschlagen; Seuchen und Hunger tun das Übrige. Ludwig wird gefangen genommen und muss sich freikaufen. In Ägypten übernehmen Mamluken die Macht, ehemalige Sklavensoldaten.',
      sides: [{ f: 'FR', who: 'Französische Kreuzfahrer', lead: 'Ludwig IX.', force: 'ca. 25 000' }, { f: 'AY', who: 'Ayyubiden und Mamluken', lead: 'Baibars', force: '' }],
      result: 'Der Sechste Kreuzzug endet in einer Niederlage.' },
    { id: 'bagdad1258', t: T(1258, 2), c: 'spaete', k: 'brand', key: true, title: 'Die Mongolen zerstören Bagdad', date: 'Februar 1258',
      at: [44.4, 33.3], z: 4, route: 'mongolen',
      text: 'Die Mongolen unter Hülegü, einem Enkel Dschingis Khans, erobern Bagdad, die Hauptstadt des Kalifen. Zehntausende werden getötet, die berühmte Bibliothek zerstört. 1260 nehmen die Mongolen Aleppo und Damaskus ein. Manche Kreuzfahrer hoffen auf ein Bündnis mit ihnen.',
      sides: [{ f: 'MO', who: 'Mongolen', lead: 'Hülegü', force: 'ca. 120 000–150 000' }],
      result: 'Das Kalifat der Abbasiden endet.' },
    { id: 'aindschalut1260', t: T(1260, 9), c: 'spaete', k: 'land', key: true, title: 'Schlacht bei Ain Dschalut', date: '3. September 1260',
      at: [35.36, 32.55], z: 6, route: 'mamluken',
      text: 'Die Mamluken aus Ägypten stellen sich den Mongolen in Galiläa. Die Kreuzfahrer in Akkon lassen sie durch ihr Gebiet ziehen. Bei Ain Dschalut (Goliathsquelle) besiegen die Mamluken mit einer vorgetäuschten Flucht die Mongolen.',
      sides: [{ f: 'MA', who: 'Mamluken', lead: 'Sultan Qutuz, Baibars', force: 'ca. 15 000–20 000' }, { f: 'MO', who: 'Mongolen', lead: 'Kitbuqa', force: 'ca. 10 000–20 000' }],
      result: 'Der Vormarsch der Mongolen ist gestoppt. Baibars wird Sultan.' },
    { id: 'antiochia1268', t: T(1268, 5), c: 'spaete', k: 'brand', title: 'Baibars erobert Antiochia', date: 'Mai 1268',
      at: [36.16, 36.2], z: 6,
      text: 'Sultan Baibars erobert eine Kreuzfahrerburg nach der anderen. 1268 fällt Antiochia, eine der größten Städte des Orients, und wird zerstört. 1271 fällt auch der Krak des Chevaliers.',
      result: 'Nur noch Küstenstädte bleiben den Kreuzfahrern.' },
    { id: 'tunis1270', t: T(1270, 8), c: 'spaete', k: 'seuche', title: 'Ludwig IX. stirbt vor Tunis', date: '25. August 1270',
      at: [10.18, 36.8], z: 5, route: 'ludwig7',
      text: 'Ludwig IX. bricht zu einem zweiten Kreuzzug auf, diesmal nach Tunis. Im Lager bricht eine Seuche aus. Der König stirbt.',
      result: 'Der letzte große Kreuzzug ist gescheitert.', folge: 'Ludwig wurde 1297 heiliggesprochen.' },
    { id: 'akkon1291', t: T(1291, 5), c: 'spaete', k: 'belagerung', key: true, title: 'Der Fall von Akkon', date: '18. Mai 1291',
      at: [35.07, 32.92], z: 6,
      text: 'Sultan al-Aschraf Chalil belagert Akkon mit einem riesigen Heer und vielen Wurfmaschinen. Nach sechs Wochen stürmen die Mamluken die Stadt. Die Templer verteidigen ihre Festung noch zehn Tage. Wer kann, flieht mit Schiffen nach Zypern. Kurz darauf räumen die Kreuzfahrer auch ihre letzten Burgen.',
      sides: [{ f: 'MA', who: 'Mamluken', lead: 'Sultan al-Aschraf Chalil', force: 'ca. 60 000–100 000 (unsicher)' }, { f: 'KR', who: 'Kreuzfahrer und Ritterorden', lead: 'Großmeister der Templer Guillaume de Beaujeu', force: 'ca. 15 000' }],
      result: 'Das Ende der Kreuzfahrerstaaten im Heiligen Land.', folge: 'Die Kreuzzüge prägen bis heute das Verhältnis zwischen christlicher und muslimischer Welt. Durch sie kamen aber auch Waren und Wissen nach Europa: Zucker, Gewürze, Seide und arabische Wissenschaft.' }
  ];

  const RULERS = [
    ['Päpste', 'Urban II.', 1088, 1099, 'LC', 'ruft 1095 zum Kreuzzug auf'],
    ['Päpste', 'Eugen III.', 1145, 1153, 'LC', 'Zweiter Kreuzzug'],
    ['Päpste', 'Innozenz III.', 1198, 1216, 'LC', 'mächtigster Papst des Mittelalters'],
    ['Europa', 'Alexios I. Komnenos', 1081, 1118, 'BY', 'Kaiser von Byzanz'],
    ['Europa', 'Manuel I. Komnenos', 1143, 1180, 'BY', 'Kaiser von Byzanz'],
    ['Europa', 'Konrad III.', 1138, 1152, 'HR', 'deutscher König'],
    ['Europa', 'Friedrich I. Barbarossa', 1152, 1190, 'HR', 'Kaiser'],
    ['Europa', 'Heinrich VI.', 1190, 1197, 'HR', 'Kaiser'],
    ['Europa', 'Friedrich II.', 1212, 1250, 'HR', 'Kaiser, auch König von Sizilien und Jerusalem'],
    ['Europa', 'Ludwig VII.', 1137, 1180, 'FR', 'König von Frankreich'],
    ['Europa', 'Philipp II. August', 1180, 1223, 'FR', 'König von Frankreich'],
    ['Europa', 'Ludwig IX. der Heilige', 1226, 1270, 'FR', 'König von Frankreich'],
    ['Europa', 'Richard I. Löwenherz', 1189, 1199, 'EN', 'König von England'],
    ['Europa', 'Enrico Dandolo', 1192, 1205, 'LK', 'Doge von Venedig'],
    ['Kreuzfahrer', 'Gottfried von Bouillon', 1096, 1100, 'KR', 'erster Herrscher Jerusalems'],
    ['Kreuzfahrer', 'Bohemund von Tarent', 1096, 1111, 'KR', 'Fürst von Antiochia'],
    ['Kreuzfahrer', 'Balduin I.', 1100, 1118, 'KR', 'König von Jerusalem'],
    ['Kreuzfahrer', 'Melisende', 1131, 1153, 'KR', 'Königin von Jerusalem'],
    ['Kreuzfahrer', 'Balduin IV.', 1174, 1185, 'KR', 'der „aussätzige König“'],
    ['Kreuzfahrer', 'Guido von Lusignan', 1186, 1192, 'KR', 'König von Jerusalem, dann Herr von Zypern'],
    ['Kreuzfahrer', 'Hermann von Salza', 1210, 1239, 'KR', 'Hochmeister des Deutschen Ordens'],
    ['Muslimische Herrscher', 'Kılıç Arslan I.', 1092, 1107, 'SE', 'Sultan der Rum-Seldschuken'],
    ['Muslimische Herrscher', 'Zengi', 1127, 1146, 'ZE', 'Herr von Mossul und Aleppo'],
    ['Muslimische Herrscher', 'Nur ad-Din', 1146, 1174, 'ZE', 'Herr von Aleppo und Damaskus'],
    ['Muslimische Herrscher', 'Saladin', 1169, 1193, 'AY', 'Sultan von Ägypten und Syrien'],
    ['Muslimische Herrscher', 'al-Kamil', 1218, 1238, 'AY', 'Sultan von Ägypten'],
    ['Muslimische Herrscher', 'Baibars', 1260, 1277, 'MA', 'Mamlukensultan'],
    ['Muslimische Herrscher', 'al-Aschraf Chalil', 1290, 1293, 'MA', 'Mamlukensultan, erobert Akkon'],
    ['Muslimische Herrscher', 'Hülegü', 1256, 1265, 'MO', 'mongolischer Herrscher in Persien']
  ];
  const RULER_GROUPS = [['Päpste', 'LC'], ['Europa', 'HR'], ['Kreuzfahrer', 'KR'], ['Muslimische Herrscher', 'AY']];

  const OVERVIEW = {
    erster: {
      title: 'Der Erste Kreuzzug (1095–1099)',
      ursachen: ['Die Seldschuken erobern große Teile Kleinasiens; Byzanz bittet um Hilfe.', 'Der Papst will die Christenheit unter seiner Führung einen.', 'Frömmigkeit: Pilgerfahrt nach Jerusalem und Vergebung der Sünden.', 'Abenteuerlust, Hoffnung auf Land und Beute, besonders bei jüngeren Söhnen von Adligen.'],
      verlauf: ['1095: Aufruf in Clermont.', '1096: Morde an Juden im Rheinland, Untergang des Volkskreuzzugs.', '1097: Nikaia und Doryläum.', '1098: Edessa und Antiochia.', '1099: Eroberung Jerusalems mit einem Blutbad.'],
      folgen: ['Vier Kreuzfahrerstaaten entstehen.', 'Misstrauen zwischen Byzanz und den Kreuzfahrern.'],
      merksatz: '1099 – Jerusalem in der Hand der Kreuzfahrer.'
    },
    staaten: {
      title: 'Die Kreuzfahrerstaaten (1100–1189)',
      ursachen: ['Die Kreuzfahrerstaaten sind klein und auf Nachschub aus Europa angewiesen.', 'Die Muslime vereinen sich unter Zengi, Nur ad-Din und Saladin.'],
      verlauf: ['1109: Grafschaft Tripolis.', 'um 1120: Templer und Johanniter.', '1144: Edessa fällt.', '1147–1149: Zweiter Kreuzzug scheitert.', '1174: Saladin herrscht über Ägypten und Syrien.', '1187: Hattin und Fall Jerusalems.'],
      folgen: ['Nur Tyrus, Tripolis und Antiochia bleiben.', 'Europa rüstet zum Dritten Kreuzzug.'],
      merksatz: '1187 – Saladin siegt bei Hattin und gewinnt Jerusalem.'
    },
    dritter: {
      title: 'Der Dritte Kreuzzug (1189–1192)',
      ursachen: ['Der Verlust Jerusalems erschüttert Europa.'],
      verlauf: ['1190: Barbarossa ertrinkt im Saleph.', '1191: Richard erobert Zypern und mit Philipp Akkon.', '1191: Sieg bei Arsuf.', '1192: Waffenstillstand mit Saladin.'],
      folgen: ['Die Küste bleibt christlich, Jerusalem muslimisch, Pilger dürfen kommen.', 'Richard gerät auf der Heimreise in Gefangenschaft.'],
      merksatz: 'Löwenherz gegen Saladin – keiner gewinnt ganz.'
    },
    spaete: {
      title: 'Späte Kreuzzüge und Ende (1198–1291)',
      ursachen: ['Kreuzzüge werden auch gegen andere Gegner geführt: Byzanz, Katharer, Mauren, Heiden im Baltikum.'],
      verlauf: ['1204: Kreuzfahrer plündern Konstantinopel.', '1212: Kinderkreuzzug und Las Navas de Tolosa.', '1229: Friedrich II. erhält Jerusalem durch Vertrag.', '1250: Ludwig IX. gefangen, Mamluken übernehmen Ägypten.', '1258/1260: Mongolen erobern Bagdad, Mamluken siegen bei Ain Dschalut.', '1291: Fall Akkons.'],
      folgen: ['Das Ende der Kreuzfahrerstaaten.', 'Ritterorden ziehen nach Zypern, Rhodos und an die Ostsee.', 'Handel und Wissen zwischen Orient und Europa nehmen zu.', 'Feindbilder zwischen Christen und Muslimen wirken bis heute.'],
      merksatz: '1291 – Akkon fällt, die Kreuzzüge im Heiligen Land sind vorbei.'
    }
  };

  const QUIZ = [
    { c: 'erster', type: 'mc', q: 'Welcher Papst rief 1095 zum Kreuzzug auf?', a: ['Urban II.', 'Innozenz III.', 'Gregor VII.', 'Leo III.'], ok: 0, ev: 'clermont1095', why: 'Urban II. sprach in Clermont in Frankreich.' },
    { c: 'erster', type: 'where', q: 'Tippe auf Clermont, wo der Kreuzzugsaufruf erfolgte.', a: ['clermont', 'paris', 'rom', 'koeln'], ok: 0, ev: 'clermont1095', why: 'Clermont liegt in der Auvergne in Frankreich.' },
    { c: 'erster', type: 'mc', q: 'Was geschah 1096 in Speyer, Worms und Mainz?', a: ['Kreuzfahrer ermordeten Juden.', 'Die Stadt wurde von Türken erobert.', 'Der Papst wurde gekrönt.', 'Ein Friedensvertrag wurde geschlossen.'], ok: 0, ev: 'pogrome1096', why: 'Die Verfolgungen trafen die großen jüdischen Gemeinden am Rhein.' },
    { c: 'erster', type: 'when', q: 'Wann eroberten die Kreuzfahrer Jerusalem?', a: ['1099', '1187', '1204', '1291'], ok: 0, ev: 'jerusalem1099', why: 'Am 15. Juli 1099 – mit einem schrecklichen Blutbad.' },
    { c: 'erster', type: 'where', q: 'Tippe auf Antiochia, das die Kreuzfahrer acht Monate belagerten.', a: ['antiochia', 'damaskus', 'edessa', 'aleppo'], ok: 0, ev: 'antiochia1098', why: 'Antiochia lag im Norden Syriens, heute in der Türkei (Antakya).' },
    { c: 'staaten', type: 'mc', q: 'Welcher Kreuzfahrerstaat ging 1144 als erster verloren?', a: ['Edessa', 'Jerusalem', 'Tripolis', 'Antiochia'], ok: 0, ev: 'edessa1144', why: 'Zengi eroberte Edessa. Das führte zum Zweiten Kreuzzug.' },
    { c: 'staaten', type: 'mc', q: 'Wie hießen die Ritter, die nach dem Tempelberg in Jerusalem benannt waren?', a: ['Templer', 'Johanniter', 'Deutschritter', 'Kreuzherren'], ok: 0, ev: 'templer1120', why: 'Die Templer lebten wie Mönche und kämpften als Ritter.' },
    { c: 'staaten', type: 'mc', q: 'Wer besiegte die Kreuzfahrer 1187 bei Hattin?', a: ['Saladin', 'Baibars', 'Zengi', 'Hülegü'], ok: 0, ev: 'hattin1187', why: 'Saladin eroberte danach Jerusalem.' },
    { c: 'staaten', type: 'mc', q: 'Was tat Saladin, als er 1187 Jerusalem einnahm?', a: ['Er ließ die Christen gegen Lösegeld abziehen.', 'Er zerstörte die ganze Stadt.', 'Er tötete alle Einwohner.', 'Er schenkte die Stadt dem Papst.'], ok: 0, ev: 'jerusalem1187', why: 'Anders als die Kreuzfahrer 1099 richtete er kein Blutbad an.' },
    { c: 'dritter', type: 'mc', q: 'Wie starb Kaiser Friedrich Barbarossa?', a: ['Er ertrank in einem Fluss.', 'Er fiel bei Hattin.', 'Er starb an der Pest in Akkon.', 'Er wurde in Jerusalem ermordet.'], ok: 0, ev: 'barbarossa1190', why: 'Er ertrank 1190 im Fluss Saleph in Kleinasien.' },
    { c: 'dritter', type: 'mc', q: 'Welchen Beinamen hatte König Richard I. von England?', a: ['Löwenherz', 'Barbarossa', 'der Heilige', 'Ohneland'], ok: 0, ev: 'zypern1191', why: 'Richard Löwenherz war der berühmteste Kämpfer des Dritten Kreuzzugs.' },
    { c: 'dritter', type: 'where', q: 'Tippe auf Akkon, das 1191 erobert wurde.', a: ['akkon', 'jaffa', 'tyrus', 'askalon'], ok: 0, ev: 'akkon1191', why: 'Akkon wurde danach die Hauptstadt des Königreichs Jerusalem.' },
    { c: 'dritter', type: 'mc', q: 'Was wurde 1192 zwischen Richard und Saladin vereinbart?', a: ['Pilger dürfen nach Jerusalem, die Stadt bleibt muslimisch.', 'Jerusalem wird geteilt.', 'Richard wird König von Ägypten.', 'Alle Christen verlassen das Heilige Land.'], ok: 0, ev: 'jaffa1192', why: 'Der Waffenstillstand von Jaffa war ein Kompromiss.' },
    { c: 'spaete', type: 'mc', q: 'Welche Stadt plünderte der Vierte Kreuzzug 1204?', a: ['Konstantinopel', 'Jerusalem', 'Kairo', 'Bagdad'], ok: 0, ev: 'konstantinopel1204', why: 'Die Kreuzfahrer griffen die Hauptstadt der christlichen Byzantiner an.' },
    { c: 'spaete', type: 'mc', q: 'Wie gewann Kaiser Friedrich II. 1229 Jerusalem?', a: ['Durch einen Vertrag', 'Durch eine große Schlacht', 'Durch Belagerung', 'Durch Bestechung der Templer'], ok: 0, ev: 'friedrich1229', why: 'Er verhandelte mit Sultan al-Kamil.' },
    { c: 'spaete', type: 'mc', q: 'Wer besiegte 1260 die Mongolen bei Ain Dschalut?', a: ['Die Mamluken', 'Die Kreuzfahrer', 'Die Byzantiner', 'Die Seldschuken'], ok: 0, ev: 'aindschalut1260', why: 'Die Mamluken aus Ägypten stoppten den Vormarsch der Mongolen.' },
    { c: 'spaete', type: 'when', q: 'Wann fiel Akkon, die letzte große Stadt der Kreuzfahrer?', a: ['1291', '1099', '1187', '1453'], ok: 0, ev: 'akkon1291', why: 'Mit Akkon endeten die Kreuzfahrerstaaten im Heiligen Land.' },
    { c: 'spaete', type: 'where', q: 'Wo gründete der Deutsche Orden seinen Staat?', a: ['marienburg', 'venedig', 'lissabon', 'tunis'], ok: 0, ev: 'preussen1231', why: 'In Preußen an der Ostsee; die Marienburg wurde sein Hauptsitz.' }
  ];

  window.HISTORY = {
    ID: 'kreuzzuege', TITLE: 'Die Kreuzzüge', ICON: '✠',
    SUBTITLE: '1095–1291 · Kreuzfahrer, Byzanz, Seldschuken, Saladin und Mamluken', ALL_LABEL: '1095–1291',
    VIEW: [22, 41, 1.0], VIEW_MOBILE: [28, 38], YEARS: 'ad', HOLD: 2, MAXZOOM: 30, RULER_GROUPS,
    KINDS: { gruendung: ['🏰', 'Neuer Staat'], orden: ['✝️', 'Ritterorden'] },
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(1095, 11), END: T(1292)
  };
})();
