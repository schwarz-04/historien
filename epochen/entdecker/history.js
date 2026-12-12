// Entdecker der Welt (1271–1804)
(function () {
  const T = (y, m = 1) => y - 1 + (m - 1) / 12;

  const FACTIONS = {
    PT: { color: '#2e7d32', name: 'Portugal und seine Besitzungen', short: 'Portugal', bloc: 'pt' },
    ES: { color: '#f1c40f', name: 'Spanien und seine Kolonien', short: 'Spanien', bloc: 'es' },
    EN: { color: '#c0392b', name: 'England (ab 1707 Großbritannien) und Kolonien', short: 'England', bloc: 'en' },
    FR: { color: '#2e86c1', name: 'Frankreich und Kolonien', short: 'Frankreich', bloc: 'fr' },
    NL: { color: '#e67e22', name: 'Niederlande und Kolonien', short: 'Niederlande', bloc: 'nl' },
    RU: { color: '#8d6e63', name: 'Russland', short: 'Russland', bloc: 'ru' },
    US: { color: '#1f3a93', name: 'Vereinigte Staaten (ab 1776)', short: 'USA', bloc: 'us' },
    EU: { color: '#e6d3ad', name: 'Andere Staaten Europas', short: 'Andere Europäer' },
    MO: { color: '#7f8c8d', name: 'Mongolenreiche', short: 'Mongolen', bloc: 'mo' },
    CN: { color: '#ad1457', name: 'China (Ming, ab 1644 Qing)', short: 'China', bloc: 'cn' },
    OS: { color: '#117864', name: 'Osmanisches Reich', short: 'Osmanen', bloc: 'os' },
    IS: { color: '#9fc9a3', name: 'Andere islamische Reiche (Mamluken, Persien, Delhi, Moguln …)', short: 'Islamische Reiche', bloc: 'is' },
    AS: { color: '#8ec5e8', name: 'Andere Reiche Asiens (Indien, Südostasien, Korea, Japan)', short: 'Reiche Asiens', bloc: 'as' },
    AF: { color: '#c39b5b', name: 'Afrikanische Reiche (Mali, Songhai, Kongo, Äthiopien …)', short: 'Reiche Afrikas', bloc: 'af' },
    AM: { color: '#8e5ea2', name: 'Reiche Amerikas (Azteken, Maya, Inka)', short: 'Reiche Amerikas', bloc: 'am' },
    N:  { color: '#cfc4a6', name: 'Andere Völker (den Europäern noch unbekannt oder nicht erobert)', short: 'Andere Völker' }
  };

  const PHASES = [
    { id: 'asien', name: 'Wege nach Asien', short: 'Asien', from: T(1271), to: T(1434), color: '#7f8c8d', view: [75, 30, 2.0],
      legend: { MO: 'Mongolenreiche (Yuan in China, Ilchane in Persien, Goldene Horde)', CN: 'China (ab 1368 Ming)', IS: 'Islamische Reiche (Mamluken, Delhi …)', AF: 'Afrikanische Reiche (z. B. Mali)', AS: 'Andere Reiche Asiens', EU: 'Europäische Staaten', RU: 'Russische Fürstentümer', N: 'Andere Völker' } },
    { id: 'afrika', name: 'Um Afrika herum', short: 'Afrika', from: T(1434), to: T(1492, 8), color: '#2e7d32', view: [5, 5, 1.9],
      legend: { PT: 'Portugal', ES: 'Kastilien und Aragón', OS: 'Osmanisches Reich', IS: 'Islamische Reiche', AF: 'Afrikanische Reiche (Mali, Songhai, Kongo, Benin, Äthiopien)', CN: 'China (Ming)', AS: 'Andere Reiche Asiens', EU: 'Andere Staaten Europas', RU: 'Moskau', AM: 'Reiche Amerikas (den Europäern unbekannt)', N: 'Andere Völker' } },
    { id: 'amerika', name: 'Neue Welten', short: 'Neue Welt', from: T(1492, 8), to: T(1519, 8), color: '#d4ac0d', view: [-35, 12, 1.7],
      legend: { ES: 'Spanien', PT: 'Portugal', EN: 'England', FR: 'Frankreich', OS: 'Osmanisches Reich', IS: 'Islamische Reiche', AF: 'Afrikanische Reiche', AM: 'Reiche Amerikas (Azteken, Maya, Inka)', CN: 'China', AS: 'Andere Reiche Asiens', EU: 'Andere Staaten Europas', RU: 'Russland', N: 'Andere Völker' } },
    { id: 'umrundung', name: 'Eroberer und Weltumsegler', short: 'Um die Welt', from: T(1519, 8), to: T(1581), color: '#a04000', view: [-20, 5, 1.0],
      legend: { ES: 'Spanien (Kolonien in Amerika und auf den Philippinen)', PT: 'Portugal (Brasilien, Stützpunkte in Afrika und Asien)', EN: 'England', FR: 'Frankreich', NL: 'Niederlande', OS: 'Osmanisches Reich', IS: 'Islamische Reiche (Persien, Mogulreich …)', AF: 'Afrikanische Reiche', AM: 'Reiche Amerikas (bald erobert)', CN: 'China', RU: 'Russland', AS: 'Andere Reiche Asiens', EU: 'Andere Staaten Europas', N: 'Andere Völker' } },
    { id: 'pazifik', name: 'Vermessung der Welt', short: 'Forschung', from: T(1581), to: T(1805), color: '#1f6f8b', view: [10, 15, 1.0],
      legend: { EN: 'England / Großbritannien und Kolonien', FR: 'Frankreich und Kolonien', ES: 'Spanien und Kolonien', PT: 'Portugal und Kolonien', NL: 'Niederlande und Kolonien', RU: 'Russland', US: 'Vereinigte Staaten (ab 1776)', OS: 'Osmanisches Reich', CN: 'China (Qing)', IS: 'Islamische Reiche', AS: 'Andere Reiche Asiens', AF: 'Afrikanische Reiche', EU: 'Andere Staaten Europas', N: 'Andere Völker' } }
  ];

  // ---------- Regionen (stark vereinfacht) ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const S = T(1271);
  // Europa
  set('portugal', [[S, 'PT']]);
  set('spanien', [[S, 'ES']]);
  set('frankreich', [[S, 'FR']]);
  set('england irland', [[S, 'EN']]);
  set('schottland', [[S, 'EU'], [T(1707), 'EN']]);
  set('niederlande', [[S, 'EU'], [T(1556), 'ES'], [T(1581), 'NL']]);
  set('deutschland oesterreich schweiz italien polen skandinavien finnland island', [[S, 'EU']]);
  set('ungarn', [[S, 'EU'], [T(1541), 'OS'], [T(1699), 'EU']]);
  set('balkan', [[S, 'EU'], [T(1400), 'OS']]);
  set('konstantinopel', [[S, 'EU'], [T(1453, 5), 'OS']]);
  set('russland_west', [[S, 'RU']]);
  set('russland_nord', [[S, 'N'], [T(1478), 'RU']]);
  set('russland_sued', [[S, 'MO'], [T(1475), 'OS'], [T(1774), 'RU']]);
  set('ural', [[S, 'N'], [T(1582), 'RU']]);
  set('kaukasus', [[S, 'MO'], [T(1340), 'IS']]);
  // Orient
  set('anatolien', [[S, 'IS'], [T(1400), 'OS']]);
  set('levante aegypten arabien_hedschas', [[S, 'IS'], [T(1517), 'OS']]);
  set('libyen algerien tunesien', [[S, 'IS'], [T(1551), 'OS']]);
  set('marokko', [[S, 'IS']]);
  set('mesopotamien', [[S, 'MO'], [T(1340), 'IS'], [T(1534), 'OS']]);
  set('persien', [[S, 'MO'], [T(1340), 'IS']]);
  set('afghanistan zentralasien', [[S, 'MO'], [T(1370), 'IS']]);
  set('steppe_kasach', [[S, 'MO'], [T(1460), 'N'], [T(1731), 'RU']]);
  set('arabien_inner', [[S, 'N']]);
  set('jemen', [[S, 'IS']]);
  set('oman', [[S, 'IS'], [T(1507), 'PT'], [T(1650), 'IS']]);
  // Südasien
  set('indien_nord indus gujarat dekkan', [[S, 'IS']]);
  set('bengalen', [[S, 'IS'], [T(1757, 6), 'EN']]);
  set('malabar', [[S, 'AS'], [T(1510, 11), 'PT'], [T(1663), 'AS'], [T(1792), 'EN']]);
  set('koromandel', [[S, 'AS'], [T(1639), 'EN']]);
  set('ceylon', [[S, 'AS'], [T(1597), 'PT'], [T(1658), 'NL'], [T(1796), 'EN']]);
  set('himalaya', [[S, 'AS']]);
  // Ostasien und Sibirien
  set('china_nord china_west mandschurei', [[S, 'MO'], [T(1368), 'CN']]);
  set('china_sued', [[S, 'AS'], [T(1279), 'MO'], [T(1368), 'CN']]);
  set('tibet', [[S, 'MO'], [T(1354), 'AS'], [T(1720), 'CN']]);
  set('xinjiang', [[S, 'MO'], [T(1759), 'CN']]);
  set('mongolei', [[S, 'MO'], [T(1691), 'CN']]);
  set('korea japan', [[S, 'AS']]);
  set('taiwan', [[S, 'N'], [T(1624), 'NL'], [T(1683), 'CN']]);
  set('sibirien_west', [[S, 'N'], [T(1582), 'RU']]);
  set('sibirien_mitte', [[S, 'N'], [T(1620), 'RU']]);
  set('sibirien_ost', [[S, 'N'], [T(1632), 'RU']]);
  set('fernost', [[S, 'N'], [T(1647), 'RU']]);
  set('kamtschatka', [[S, 'N'], [T(1697), 'RU']]);
  // Südostasien und Ozeanien
  set('birma siam vietnam laos sumatra borneo celebes', [[S, 'AS']]);
  set('malakka', [[S, 'AS'], [T(1511, 8), 'PT'], [T(1641), 'NL'], [T(1795), 'EN']]);
  set('java', [[S, 'AS'], [T(1619), 'NL']]);
  set('molukken', [[S, 'AS'], [T(1512), 'PT'], [T(1605), 'NL']]);
  set('kleine_sunda', [[S, 'AS'], [T(1520), 'PT']]);
  set('philippinen', [[S, 'N'], [T(1565), 'ES']]);
  set('mikronesien', [[S, 'N'], [T(1668), 'ES']]);
  set('neuguinea melanesien polynesien hawaii neuseeland_nord neuseeland_sued australien_west australien_nord australien_sued', [[S, 'N']]);
  set('australien_ost', [[S, 'N'], [T(1788, 1), 'EN']]);
  set('tasmanien', [[S, 'N'], [T(1803), 'EN']]);
  // Afrika
  set('sahara_west sahara_mitte sahara_ost', [[S, '-']]);
  set('mali senegambia nigeria kanem_bornu aethiopien simbabwe', [[S, 'AF']]);
  set('kongo', [[S, 'N'], [T(1390), 'AF']]);
  set('oberguinea goldkueste zentralafrika namibia suedafrika_ost madagaskar', [[S, 'N']]);
  set('sudan somalia', [[S, 'IS']]);
  set('angola', [[S, 'N'], [T(1575), 'PT']]);
  set('kap', [[S, 'N'], [T(1652, 4), 'NL'], [T(1795, 9), 'EN']]);
  set('mosambik', [[S, 'AF'], [T(1505), 'PT']]);
  set('ostafrika', [[S, 'IS'], [T(1505), 'PT'], [T(1698), 'IS']]);
  // Amerika
  set('alaska', [[S, 'N'], [T(1784), 'RU']]);
  set('kanada_west kanada_nord labrador rocky groenland', [[S, 'N']]);
  set('hudson', [[S, 'N'], [T(1670), 'EN']]);
  set('neufundland', [[S, 'N'], [T(1583), 'EN']]);
  set('quebec', [[S, 'N'], [T(1608, 7), 'FR'], [T(1763, 2), 'EN']]);
  set('neuengland virginia', [[S, 'N'], [T(1607, 5), 'EN'], [T(1776, 7), 'US']]);
  set('florida', [[S, 'N'], [T(1565, 9), 'ES'], [T(1763, 2), 'EN'], [T(1783, 9), 'ES']]);
  set('mississippi', [[S, 'N'], [T(1699), 'FR'], [T(1763, 2), 'EN'], [T(1783, 9), 'US']]);
  set('praerie', [[S, 'N'], [T(1699), 'FR'], [T(1763, 2), 'ES'], [T(1803, 4), 'US']]);
  set('kalifornien', [[S, 'N'], [T(1769, 7), 'ES']]);
  set('mexiko_nord', [[S, 'N'], [T(1600), 'ES']]);
  set('azteken', [[S, 'AM'], [T(1521, 8), 'ES']]);
  set('maya', [[S, 'AM'], [T(1546), 'ES']]);
  set('mittelamerika', [[S, 'N'], [T(1524), 'ES']]);
  set('kuba', [[S, 'N'], [T(1511), 'ES']]);
  set('hispaniola', [[S, 'N'], [T(1493, 11), 'ES']]);
  set('antillen', [[S, 'N'], [T(1635), 'FR']]);
  set('kolumbien', [[S, 'N'], [T(1538), 'ES']]);
  set('venezuela', [[S, 'N'], [T(1522), 'ES']]);
  set('guayana', [[S, 'N'], [T(1667), 'NL']]);
  set('ecuador', [[S, 'N'], [T(1463), 'AM'], [T(1534), 'ES']]);
  set('peru', [[S, 'N'], [T(1438), 'AM'], [T(1533, 11), 'ES']]);
  set('bolivien', [[S, 'N'], [T(1450), 'AM'], [T(1538), 'ES']]);
  set('chile', [[S, 'N'], [T(1471), 'AM'], [T(1541), 'ES']]);
  set('la_plata', [[S, 'N'], [T(1580), 'ES']]);
  set('patagonien feuerland falkland', [[S, 'N']]);
  set('brasilien_ost', [[S, 'N'], [T(1532), 'PT']]);
  set('brasilien_sued', [[S, 'N'], [T(1554), 'PT']]);
  set('brasilien_nord', [[S, 'N'], [T(1616), 'PT']]);
  set('amazonien', [[S, 'N'], [T(1750), 'PT']]);

  const LABELS = [
    [-100, 45, 'NORDAMERIKA', 'region', 0.8],
    [-60, -12, 'SÜDAMERIKA', 'region', 0.8],
    [20, 5, 'AFRIKA', 'region', 0.8],
    [95, 52, 'ASIEN', 'region', 0.8],
    [15, 52, 'EUROPA', 'region', 1.2],
    [134, -25, 'AUSTRALIEN', 'region', 0.9],
    [105, 33, 'CHINA', 'power', 1.4],
    [78, 22, 'INDIEN', 'region', 1.4],
    [-35, 30, 'Atlantischer Ozean', 'sea', 0],
    [-140, 0, 'Pazifischer Ozean', 'sea', 0],
    [160, 25, 'Pazifischer Ozean', 'sea', 0.8],
    [75, -20, 'Indischer Ozean', 'sea', 0],
    [0, 78, 'Nordpolarmeer', 'sea', 1],
    [-120, -52, 'Südpolarmeer', 'sea', 1],
    [-35, -30, 'Atlantischer Ozean', 'sea', 1.2],
    [18, 35, 'Mittelmeer', 'sea', 2]
  ];

  const PLACES = [
    ['venedig', 12.33, 45.44, 'Venedig', 2, 'Heimat Marco Polos'],
    ['genua', 8.95, 44.41, 'Genua', 3, ''],
    ['lissabon', -9.14, 38.71, 'Lissabon', 1, ''],
    ['sagres', -8.94, 37.01, 'Sagres und Lagos', 3, 'Hier lebte Heinrich der Seefahrer'],
    ['palos', -6.90, 37.23, 'Palos', 3, 'Kolumbus’ Abfahrtshafen'],
    ['sanlucar', -6.35, 36.78, 'Sanlúcar', 3, 'Start Magellans'],
    ['tordesillas', -5.00, 41.50, 'Tordesillas', 3, ''],
    ['bristol', -2.59, 51.45, 'Bristol', 3, ''],
    ['plymouth', -4.14, 50.37, 'Plymouth', 2, 'Hafen von Drake und Cook'],
    ['amsterdam', 4.90, 52.37, 'Amsterdam', 2, ''],
    ['saintdie', 6.95, 48.28, 'Saint-Dié', 3, 'Hier wurde der Name „America“ erfunden'],
    ['tanger', -5.80, 35.77, 'Tanger', 2, 'Heimat Ibn Battutas'],
    ['mekka', 39.83, 21.42, 'Mekka', 2, ''],
    ['akkon', 35.07, 32.92, 'Akkon', 3, ''],
    ['hormus', 56.45, 27.10, 'Hormus', 3, 'Handelshafen am Persischen Golf'],
    ['kaschgar', 75.99, 39.47, 'Kaschgar', 3, 'Oase an der Seidenstraße'],
    ['samarkand', 66.96, 39.65, 'Samarkand', 3, ''],
    ['khanbaliq', 116.40, 39.90, 'Khanbaliq (Peking)', 1, 'Hauptstadt Kublai Khans'],
    ['shangdu', 116.18, 42.36, 'Shangdu (Xanadu)', 3, 'Sommerresidenz Kublai Khans'],
    ['quanzhou', 118.59, 24.91, 'Quanzhou', 3, 'Großer Hafen Chinas'],
    ['nanjing', 118.80, 32.06, 'Nanjing', 2, ''],
    ['delhi', 77.20, 28.60, 'Delhi', 2, ''],
    ['kalikut', 75.78, 11.25, 'Kalikut', 2, 'Gewürzhafen in Indien'],
    ['goa', 73.83, 15.49, 'Goa', 3, 'Portugiesisch ab 1510'],
    ['malakka', 102.25, 2.20, 'Malakka', 2, ''],
    ['timbuktu', -3.00, 16.77, 'Timbuktu', 2, 'Stadt der Gelehrten im Reich Mali'],
    ['kilwa', 39.51, -8.96, 'Kilwa', 3, ''],
    ['malindi', 40.12, -3.22, 'Malindi', 3, ''],
    ['bojador', -14.50, 26.13, 'Kap Bojador', 3, ''],
    ['elmina', -1.35, 5.08, 'Elmina', 3, 'Portugiesische Festung'],
    ['kongo', 12.30, -6.00, 'Kongomündung', 3, ''],
    ['kap', 18.47, -34.36, 'Kap der Guten Hoffnung', 1, ''],
    ['guanahani', -74.48, 24.05, 'Guanahani', 2, 'Erste Landung des Kolumbus'],
    ['hispaniola', -72.00, 19.80, 'Hispaniola', 3, ''],
    ['neufundland', -55.60, 51.50, 'Neufundland', 2, ''],
    ['portoseguro', -39.06, -16.45, 'Porto Seguro', 3, ''],
    ['panama', -79.52, 8.98, 'Panama', 2, ''],
    ['tenochtitlan', -99.13, 19.43, 'Tenochtitlan', 1, 'Hauptstadt der Azteken, heute Mexiko-Stadt'],
    ['cajamarca', -78.51, -7.16, 'Cajamarca', 3, ''],
    ['cusco', -71.97, -13.53, 'Cusco', 2, 'Hauptstadt der Inka'],
    ['potosi', -65.75, -19.59, 'Potosí', 3, 'Silberberg'],
    ['magellanstrasse', -70.90, -53.15, 'Magellanstraße', 2, ''],
    ['mactan', 123.98, 10.30, 'Mactan', 3, 'Hier starb Magellan'],
    ['molukken', 127.40, 0.68, 'Molukken', 2, '„Gewürzinseln“'],
    ['quebec', -71.21, 46.81, 'Québec', 2, ''],
    ['nowajasemlja', 68.50, 76.00, 'Nowaja Semlja', 3, ''],
    ['hudsonbay', -85.00, 58.00, 'Hudsonbucht', 2, ''],
    ['batavia', 106.80, -6.20, 'Batavia (Jakarta)', 2, ''],
    ['neuseeland', 172.70, -40.80, 'Neuseeland', 2, ''],
    ['tahiti', -149.50, -17.60, 'Tahiti', 2, ''],
    ['botanybay', 151.20, -34.00, 'Botany Bay', 2, ''],
    ['osterinsel', -109.35, -27.12, 'Osterinsel', 3, ''],
    ['hawaii', -155.93, 19.48, 'Hawaii', 2, ''],
    ['kamtschatka', 158.65, 53.02, 'Kamtschatka', 3, ''],
    ['chimborazo', -78.82, -1.47, 'Chimborazo', 3, 'Vulkan, 6263 m'],
    ['orinoco', -66.50, 3.00, 'Orinoco', 3, 'Fluss in Südamerika'],
    ['philadelphia', -75.16, 39.95, 'Philadelphia', 3, '']
  ];

  const ROUTES = {
    polo1: { f: 'EU', pts: [[12.33, 45.44], [16.0, 41.0], [20.0, 37.0], [28.0, 35.0], [35.07, 32.92], [36.2, 36.6], [39.0, 38.5], [46.3, 38.1], [51.4, 35.7], [56.45, 27.1], [57.0, 30.3], [61.0, 33.0], [66.9, 36.76], [71.0, 37.0], [73.5, 37.5], [75.99, 39.47], [79.9, 37.1], [88.0, 39.0], [94.66, 40.14], [104.0, 38.5], [111.7, 40.8], [116.18, 42.36]] },
    polo2: { f: 'EU', sea: true, pts: [[118.59, 24.91], [116.0, 21.0], [111.0, 15.5], [108.5, 10.0], [104.5, 2.0], [101.0, 3.0], [97.0, 5.0], [95.0, 6.0], [86.0, 6.5], [81.5, 6.0], [77.0, 8.0], [72.0, 14.0], [64.0, 22.0], [58.0, 25.0], [56.45, 27.1], [51.4, 35.7], [46.3, 38.1], [39.72, 41.0], [33.0, 42.0], [28.98, 41.01], [24.0, 37.5], [19.0, 37.5], [17.0, 40.5], [12.33, 45.44]] },
    battuta1: { f: 'IS', pts: [[-5.8, 35.77], [-1.0, 35.5], [3.05, 36.75], [10.2, 36.8], [15.0, 32.5], [20.1, 32.1], [29.9, 31.2], [31.24, 30.04], [34.0, 31.4], [36.3, 33.51], [37.5, 28.0], [39.6, 24.5], [39.83, 21.42]] },
    battuta2: { f: 'IS', pts: [[32.48, 37.87], [35.15, 42.03], [35.38, 45.03], [40.0, 47.2], [45.9, 47.9], [52.0, 45.0], [58.0, 42.0], [64.42, 39.77], [66.96, 39.65], [66.9, 36.76], [69.2, 34.5], [72.0, 33.6], [74.3, 31.5], [77.2, 28.6]] },
    battuta3: { f: 'IS', sea: true, pts: [[75.78, 11.25], [73.5, 4.2], [79.9, 6.9], [85.0, 15.0], [91.8, 22.0], [95.3, 5.55], [100.0, 3.5], [104.2, 1.3], [108.5, 10.0], [113.0, 18.0], [118.59, 24.91]] },
    battuta4: { f: 'IS', pts: [[-5.0, 34.03], [-4.25, 31.28], [-4.9, 23.6], [-7.0, 17.3], [-8.4, 12.5], [-6.0, 14.5], [-3.0, 16.77]] },
    zheng1: { f: 'CN', sea: true, pts: [[118.8, 32.06], [121.8, 31.3], [122.0, 28.0], [119.8, 24.0], [116.0, 21.0], [111.0, 15.5], [109.0, 12.0], [106.0, 8.5], [104.5, 2.0], [102.25, 2.2], [99.0, 4.5], [95.0, 6.0], [86.0, 6.5], [80.3, 6.0], [77.0, 8.0], [75.78, 11.25]] },
    zheng2: { f: 'CN', sea: true, pts: [[75.78, 11.25], [70.0, 10.0], [60.0, 8.0], [52.0, 6.0], [47.0, 3.0], [45.34, 2.04], [42.5, -1.0], [40.12, -3.22]] },
    bojador: { f: 'PT', sea: true, pts: [[-8.94, 37.0], [-10.0, 35.0], [-12.0, 31.5], [-13.5, 28.5], [-14.5, 26.2]] },
    cao: { f: 'PT', sea: true, pts: [[-9.14, 38.71], [-12.0, 33.0], [-17.5, 21.0], [-18.0, 12.0], [-14.0, 6.0], [-8.0, 4.0], [-1.35, 4.9], [5.0, 3.0], [8.5, -1.0], [11.0, -4.5], [12.3, -6.0]] },
    dias: { f: 'PT', sea: true, pts: [[-9.14, 38.71], [-12.0, 33.0], [-17.5, 21.0], [-18.0, 12.0], [-14.0, 6.0], [-5.0, 3.0], [5.0, 2.0], [9.0, -2.0], [11.5, -10.0], [12.5, -17.0], [14.0, -23.0], [15.0, -27.0], [17.0, -32.0], [18.3, -34.5], [20.0, -35.2], [22.1, -34.3], [26.3, -33.8]] },
    kolumbus: { f: 'ES', sea: true, pts: [[-6.9, 37.2], [-10.0, 33.0], [-17.2, 28.1], [-30.0, 28.0], [-50.0, 26.5], [-65.0, 25.0], [-74.48, 24.05], [-75.5, 22.0], [-77.0, 21.3], [-74.5, 20.2], [-72.0, 19.9]] },
    cabot: { f: 'EN', sea: true, pts: [[-2.59, 51.45], [-6.0, 51.0], [-10.5, 52.0], [-30.0, 53.0], [-50.0, 52.0], [-55.6, 51.5]] },
    gama: { f: 'PT', sea: true, pts: [[-9.14, 38.71], [-15.0, 28.0], [-23.5, 15.0], [-25.0, 5.0], [-28.0, -8.0], [-25.0, -24.0], [-12.0, -33.0], [5.0, -35.0], [16.0, -33.5], [18.3, -34.6], [22.0, -34.6], [27.0, -33.8], [32.5, -29.0], [35.5, -24.5], [36.9, -18.5], [40.7, -15.0], [40.6, -10.5], [39.67, -4.05], [40.12, -3.22], [48.0, 3.0], [60.0, 8.0], [70.0, 10.5], [75.78, 11.25]] },
    cabral: { f: 'PT', sea: true, pts: [[-9.14, 38.71], [-15.0, 28.0], [-23.5, 15.0], [-28.0, 2.0], [-33.0, -8.0], [-37.5, -15.0], [-39.06, -16.45]] },
    vespucci: { f: 'PT', sea: true, pts: [[-9.14, 38.71], [-15.0, 28.0], [-23.5, 15.0], [-30.0, 2.0], [-35.0, -6.0], [-38.5, -13.0], [-40.5, -21.0], [-43.2, -22.9], [-48.0, -28.0], [-53.0, -33.0]] },
    balboa: { f: 'ES', pts: [[-77.3, 8.0], [-77.7, 8.3], [-78.2, 8.6], [-78.6, 8.4]] },
    mag0: { f: 'ES', sea: true, pts: [[-6.35, 36.78], [-10.0, 33.0], [-16.3, 28.4], [-22.0, 15.0], [-28.0, 3.0], [-33.0, -6.0], [-38.0, -16.0], [-43.2, -22.9]] },
    mag1: { f: 'ES', sea: true, pts: [[-43.2, -22.9], [-50.0, -30.0], [-56.0, -35.5], [-62.0, -40.0], [-67.7, -49.3], [-68.35, -52.33], [-70.0, -52.7], [-70.9, -53.15], [-72.5, -53.8], [-74.5, -52.7]] },
    mag2: { f: 'ES', sea: true, pts: [[-74.5, -52.7], [-78.0, -45.0], [-82.0, -33.0], [-90.0, -25.0], [-110.0, -18.0], [-130.0, -12.0], [-150.0, -5.0], [-170.0, 5.0], [175.0, 11.0], [160.0, 13.0], [144.75, 13.45], [133.0, 11.0], [125.6, 10.0], [123.98, 10.3]] },
    mag3: { f: 'ES', sea: true, pts: [[123.98, 10.3], [120.0, 8.0], [118.0, 5.5], [122.0, 3.0], [127.4, 0.68], [125.0, -5.0], [124.5, -9.8], [115.0, -15.0], [95.0, -25.0], [65.0, -35.0], [35.0, -37.0], [18.3, -35.5], [10.0, -28.0], [2.0, -15.0], [-10.0, 0.0], [-23.5, 15.0], [-18.0, 28.0], [-10.0, 35.0], [-6.35, 36.78]] },
    cortes: { f: 'ES', pts: [[-96.13, 19.2], [-96.4, 19.45], [-97.4, 19.6], [-98.24, 19.32], [-98.3, 19.06], [-98.7, 19.2], [-99.13, 19.43]] },
    pizarro: { f: 'ES', pts: [[-79.52, 8.98], [-80.5, 3.5], [-81.0, -1.0], [-80.45, -3.57], [-79.5, -5.5], [-78.51, -7.16], [-77.0, -10.0], [-75.0, -12.0], [-71.97, -13.53]] },
    cartier: { f: 'FR', sea: true, pts: [[-2.0, 48.65], [-20.0, 50.0], [-45.0, 51.0], [-56.0, 51.5], [-60.0, 49.5], [-64.0, 49.2], [-68.0, 48.5], [-71.2, 46.8], [-73.55, 45.5]] },
    drake: { f: 'EN', sea: true, pts: [[-4.14, 50.37], [-15.0, 33.0], [-22.0, 15.0], [-35.0, -5.0], [-42.0, -22.0], [-56.0, -36.0], [-67.7, -49.3], [-70.9, -53.15], [-75.0, -56.0], [-76.0, -45.0], [-73.0, -33.0], [-77.0, -12.0], [-81.5, -2.0], [-90.0, 10.0], [-108.0, 21.0], [-123.0, 38.0], [-150.0, 22.0], [-180.0, 12.0], [165.0, 9.0], [140.0, 7.0], [127.4, 0.68], [118.0, -6.0], [106.8, -7.5], [90.0, -20.0], [45.0, -36.0], [18.3, -35.5], [5.0, -20.0], [-12.0, 0.0], [-22.0, 15.0], [-15.0, 33.0], [-4.14, 50.37]] },
    barentsz: { f: 'NL', sea: true, pts: [[4.9, 52.37], [4.0, 56.0], [5.0, 62.0], [15.0, 70.0], [25.0, 71.5], [40.0, 72.5], [52.0, 74.0], [62.0, 76.0], [68.5, 76.0]] },
    hudson: { f: 'EN', sea: true, pts: [[-0.12, 51.5], [-4.0, 58.5], [-14.0, 62.0], [-22.0, 64.0], [-35.0, 62.0], [-45.0, 59.8], [-55.0, 60.5], [-64.0, 61.0], [-72.0, 62.4], [-78.0, 62.0], [-80.0, 58.0], [-80.0, 53.0]] },
    tasman: { f: 'NL', sea: true, pts: [[106.8, -6.2], [80.0, -15.0], [57.5, -20.2], [75.0, -40.0], [110.0, -44.0], [145.5, -42.5], [160.0, -42.0], [172.7, -40.8], [174.5, -36.0], [-175.2, -21.1], [178.0, -17.0], [155.0, -5.0], [145.0, -3.0], [130.0, -3.0], [106.8, -6.2]] },
    bering: { f: 'RU', sea: true, pts: [[143.24, 59.36], [151.0, 55.0], [156.0, 51.5], [158.65, 53.02], [165.0, 52.0], [178.0, 53.0], [-165.0, 55.0], [-150.0, 58.0], [-144.0, 59.9], [-155.0, 56.0], [-170.0, 53.5], [175.0, 54.5], [166.0, 55.2]] },
    cook1: { f: 'EN', sea: true, pts: [[-4.14, 50.37], [-16.9, 32.6], [-25.0, 10.0], [-35.0, -10.0], [-43.2, -22.9], [-55.0, -42.0], [-65.0, -55.0], [-67.3, -56.0], [-80.0, -50.0], [-110.0, -30.0], [-140.0, -20.0], [-149.5, -17.6]] },
    cook2: { f: 'EN', sea: true, pts: [[-149.5, -17.6], [-160.0, -30.0], [-175.0, -38.0], [178.0, -38.7], [176.5, -37.5], [174.5, -35.5], [172.7, -34.4], [173.5, -38.5], [174.8, -41.3], [171.0, -44.0], [166.5, -46.0], [168.5, -46.6], [171.0, -45.0], [173.5, -42.0], [172.7, -40.6], [160.0, -38.0], [150.0, -37.5], [151.2, -34.0], [153.0, -27.0], [150.0, -22.0], [146.0, -16.5], [143.5, -12.0], [142.5, -10.7], [130.0, -10.0], [115.0, -9.0], [106.8, -6.2]] },
    cook3: { f: 'EN', sea: true, pts: [[-149.5, -17.6], [-155.0, 0.0], [-159.6, 22.0], [-140.0, 40.0], [-126.6, 49.6], [-135.0, 57.0], [-150.0, 59.5], [-160.0, 56.0], [-166.0, 60.0], [-168.5, 65.8], [-161.9, 70.3], [-168.0, 66.0], [-163.0, 55.0], [-160.0, 30.0], [-155.93, 19.48]] },
    humboldt1: { f: 'EU', sea: true, pts: [[-8.4, 43.37], [-12.0, 36.0], [-16.3, 28.4], [-35.0, 18.0], [-55.0, 13.0], [-64.17, 10.45], [-66.9, 10.5], [-67.5, 8.0], [-67.6, 6.0], [-67.0, 3.5], [-66.5, 3.0], [-65.5, 4.5], [-63.55, 8.12]] },
    humboldt2: { f: 'EU', pts: [[-82.4, 23.1], [-78.0, 15.0], [-75.5, 10.4], [-74.8, 7.0], [-74.1, 4.7], [-76.5, 2.5], [-78.5, -0.2], [-78.82, -1.47], [-79.0, -5.0], [-78.5, -8.0], [-77.0, -12.05]] },
    humboldt3: { f: 'EU', sea: true, pts: [[-77.0, -12.05], [-82.0, -2.0], [-92.0, 10.0], [-99.9, 16.85], [-99.13, 19.43], [-96.13, 19.2], [-90.0, 22.5], [-82.4, 23.1], [-79.5, 27.0], [-75.0, 35.5], [-75.16, 39.95], [-60.0, 42.0], [-30.0, 45.0], [-10.0, 45.5], [-0.58, 44.84]] }
  };

  const EVENTS = [
    // ===== Wege nach Asien =====
    { id: 'polo1271', t: T(1271, 11), c: 'asien', k: 'reise', key: true, title: 'Marco Polo reist zum Großkhan', date: '1271–1275',
      at: [94.66, 40.14], z: 2, route: 'polo1',
      text: 'Der 17-jährige Marco Polo aus Venedig bricht mit seinem Vater und seinem Onkel, zwei Kaufleuten, nach Osten auf. Über Akkon, Persien und den Hafen Hormus, dann über das Pamirgebirge und an der Wüste Gobi entlang ziehen sie auf der Seidenstraße. Nach dreieinhalb Jahren erreichen sie Kublai Khan, den Herrscher der Mongolen.',
      sides: [{ f: 'EU', who: 'Familie Polo', lead: 'Marco, Niccolò und Maffeo Polo', force: 'kleine Reisegruppe mit Briefen des Papstes' }],
      result: 'Die Polos kommen 1275 am Hof des Großkhans an.', folge: 'Möglich wurde die Reise, weil die Mongolen ein riesiges Reich von China bis Osteuropa beherrschten und die Wege sicherer machten.' },
    { id: 'kublai1275', t: T(1275, 5), c: 'asien', k: 'politik', title: 'Am Hof Kublai Khans', date: '1275–1291',
      at: [116.4, 39.9], z: 6,
      text: 'Kublai Khan, Enkel Dschingis Khans, hat China erobert und regiert von Khanbaliq (heute Peking). Marco Polo dient ihm 17 Jahre lang und reist als Gesandter durch das Reich. Er staunt über Papiergeld, Steinkohle, Postreiter und riesige Städte wie Hangzhou, viel größer als alles in Europa.',
      result: 'Marco Polo lernt China besser kennen als jeder Europäer vor ihm.' },
    { id: 'polo1292', t: T(1292), c: 'asien', k: 'entdeckung', title: 'Rückreise über das Meer', date: '1292–1295',
      at: [95.0, 6.0], z: 1.8, route: 'polo2',
      text: 'Die Polos begleiten eine mongolische Prinzessin, die einen Herrscher in Persien heiraten soll. Mit einer Flotte großer chinesischer Dschunken segeln sie über Sumatra und Ceylon nach Hormus. 1295 sind sie nach 24 Jahren wieder in Venedig – niemand erkennt sie.',
      result: 'Die Polos bringen Edelsteine und Wissen mit.' },
    { id: 'milione1298', t: T(1298), c: 'asien', k: 'kultur', key: true, title: 'Das Buch „Il Milione“', date: '1298',
      at: [8.95, 44.41], z: 5,
      text: 'In einem Seekrieg zwischen Venedig und Genua gerät Marco Polo in Gefangenschaft. Im Gefängnis in Genua erzählt er dem Schriftsteller Rustichello von seinen Reisen, der alles aufschreibt. Viele halten die Geschichten für übertrieben und nennen das Buch „Il Milione“ (die Million Lügen).',
      result: 'Das Buch macht Asien in Europa bekannt.', folge: 'Kolumbus las es und machte sich Notizen hinein. Er wollte das reiche „Cathay“ (China) auf dem Seeweg erreichen.' },
    { id: 'battuta1325', t: T(1325, 6), c: 'asien', k: 'reise', key: true, title: 'Ibn Battuta pilgert nach Mekka', date: '1325–1326',
      at: [39.83, 21.42], z: 3, route: 'battuta1',
      text: 'Der 21-jährige Rechtsgelehrte Ibn Battuta aus Tanger in Marokko bricht zur Pilgerfahrt nach Mekka auf. Er reist mit Karawanen durch Nordafrika, Ägypten und Syrien. Doch statt umzukehren, reist er weiter – fast 30 Jahre lang.',
      sides: [{ f: 'IS', who: 'Ibn Battuta', lead: 'Ibn Battuta', force: 'reist mit Pilger- und Handelskarawanen' }],
      result: 'Der größte Reisende des Mittelalters ist unterwegs.', folge: 'Er legte etwa 120 000 Kilometer zurück, mehr als Marco Polo.' },
    { id: 'battuta1334', t: T(1334), c: 'asien', k: 'reise', title: 'Ibn Battuta in Delhi', date: '1332–1342',
      at: [77.2, 28.6], z: 3, route: 'battuta2',
      text: 'Nach Reisen nach Ostafrika und Kleinasien zieht Ibn Battuta durch die Steppe der Goldenen Horde, über Buchara und Samarkand und den Hindukusch nach Indien. Der Sultan von Delhi macht ihn zum Richter. Acht Jahre bleibt er am Hof des launischen Herrschers.',
      result: 'Ibn Battuta lernt die islamische Welt von Afrika bis Indien kennen.' },
    { id: 'battuta1345', t: T(1345), c: 'asien', k: 'entdeckung', title: 'Ibn Battuta reist nach China', date: '1345–1346',
      at: [118.59, 24.91], z: 2.5, route: 'battuta3',
      text: 'Als Gesandter des Sultans soll er nach China. Nach einem Schiffbruch, Jahren auf den Malediven und Reisen über Ceylon und Sumatra erreicht er den Hafen Quanzhou. Er bewundert die riesigen Dschunken und das Porzellan.',
      result: 'Er besucht die Hafenstädte Südchinas.' },
    { id: 'battuta1352', t: T(1352), c: 'asien', k: 'reise', title: 'Ibn Battuta im Reich Mali', date: '1352–1353',
      at: [-3.0, 16.77], z: 3, route: 'battuta4',
      text: 'Zuletzt durchquert Ibn Battuta die Sahara und besucht das Reich Mali, berühmt für sein Gold. Ein früherer König, Mansa Musa, hatte auf seiner Pilgerreise nach Mekka (1324) so viel Gold verschenkt, dass in Kairo der Goldpreis fiel. In Timbuktu gibt es Moscheen und viele Gelehrte.',
      result: 'Ibn Battuta kehrt nach Marokko zurück und diktiert seinen Reisebericht, die „Rihla“.' },
    { id: 'zhenghe1405', t: T(1405, 7), c: 'asien', k: 'entdeckung', key: true, title: 'Die Schatzflotte des Zheng He', date: '1405–1407',
      at: [75.78, 11.25], z: 1.8, route: 'zheng1',
      text: 'Der chinesische Kaiser Yongle schickt den Admiral Zheng He mit einer gewaltigen Flotte in den Indischen Ozean. Die größten „Schatzschiffe“ sollen über 100 Meter lang gewesen sein, viel größer als alle europäischen Schiffe. Sie bringen Seide und Porzellan und sollen die Macht Chinas zeigen.',
      sides: [{ f: 'CN', who: 'Ming-China', lead: 'Admiral Zheng He', force: 'ca. 250–300 Schiffe, 27 000 Mann' }],
      result: 'Zheng He erreicht Malakka, Ceylon und Kalikut in Indien.' },
    { id: 'zhenghe1418', t: T(1418), c: 'asien', k: 'entdeckung', title: 'Zheng He in Ostafrika', date: '1417–1419',
      at: [40.12, -3.22], z: 3, route: 'zheng2',
      text: 'Auf seinen sieben Reisen kommt Zheng He bis Arabien und an die Küste Ostafrikas. Aus Malindi bringt er eine Giraffe mit, die am Kaiserhof als glückbringendes Fabeltier bestaunt wird.',
      result: 'China kennt die Küsten des Indischen Ozeans.', folge: 'Nach 1433 stellt China die Fahrten ein und verbietet später sogar den Bau großer Schiffe. Wenige Jahrzehnte später kommen die Portugiesen in den Indischen Ozean.' },
    // ===== Um Afrika herum =====
    { id: 'bojador1434', t: T(1434), c: 'afrika', k: 'entdeckung', key: true, title: 'Heinrich der Seefahrer: Kap Bojador', date: '1434',
      at: [-14.5, 26.13], z: 4, route: 'bojador',
      text: 'Portugal hat 1415 die Stadt Ceuta in Nordafrika erobert. Prinz Heinrich, genannt „der Seefahrer“, schickt nun Jahr für Jahr Schiffe an der Küste Afrikas entlang nach Süden. Er selbst fährt kaum mit. Seeleute fürchten das Kap Bojador: Dahinter, glauben sie, koche das Meer. 1434 umsegelt Gil Eanes das Kap – und nichts passiert.',
      result: 'Der Weg nach Süden ist offen.', folge: 'Mit der Karavelle entwickeln die Portugiesen ein wendiges Schiff, das auch gegen den Wind kreuzen kann.' },
    { id: 'sklaven1444', t: T(1444, 8), c: 'afrika', k: 'sklaverei', key: true, title: 'Beginn des Sklavenhandels über den Atlantik', date: '1444',
      at: [-8.94, 37.01], z: 4,
      text: 'In Lagos an der Küste Portugals werden über 200 verschleppte Afrikaner als Sklaven verkauft. Ein Chronist beschreibt, wie Familien auseinandergerissen werden. Bald kaufen Portugiesen Menschen bei afrikanischen Herrschern gegen Waren.',
      result: 'Ein schreckliches Kapitel beginnt.', folge: 'Bis ins 19. Jahrhundert wurden etwa 12 Millionen Menschen aus Afrika nach Amerika verschleppt, Millionen starben auf der Überfahrt. Die Folgen spüren Afrika und Amerika bis heute.' },
    { id: 'cao1482', t: T(1482, 8), c: 'afrika', k: 'entdeckung', title: 'Diogo Cão erreicht den Kongo', date: '1482–1483',
      at: [12.3, -6.0], z: 3, route: 'cao',
      text: 'An der Goldküste baut Portugal 1482 die Festung Elmina für den Gold- und Sklavenhandel. Diogo Cão segelt weiter bis zur Mündung des Kongo. Er stellt steinerne Säulen mit dem Wappen Portugals auf. Mit dem Königreich Kongo knüpfen die Portugiesen Kontakte; sein König lässt sich taufen.',
      result: 'Portugal kommt dem Südende Afrikas näher.' },
    { id: 'dias1488', t: T(1488, 2), c: 'afrika', k: 'entdeckung', key: true, title: 'Bartolomeu Dias umsegelt das Kap', date: '1487–1488',
      at: [18.47, -34.36], z: 3, route: 'dias',
      text: 'Bartolomeu Dias segelt weiter als alle vor ihm. Ein Sturm treibt seine Schiffe tagelang nach Süden. Als er wieder nach Norden steuert, liegt die Küste östlich von ihm: Er hat die Südspitze Afrikas umrundet. Seine Mannschaft zwingt ihn zur Umkehr. Auf dem Rückweg sieht er das „Kap der Stürme“.',
      sides: [{ f: 'PT', who: 'Portugal', lead: 'Bartolomeu Dias', force: '3 Schiffe' }],
      result: 'Der Seeweg nach Indien ist zum Greifen nah.', folge: 'König Johann II. nennt das Kap um: Kap der Guten Hoffnung – Hoffnung auf den Weg nach Indien.' },
    // ===== Neue Welten =====
    { id: 'kolumbus1492', t: T(1492, 10), c: 'amerika', k: 'entdeckung', key: true, title: 'Kolumbus landet in Amerika', date: '12. Oktober 1492',
      at: [-74.48, 24.05], z: 3, route: 'kolumbus',
      text: 'Christoph Kolumbus aus Genua glaubt, die Erde sei viel kleiner, als die Gelehrten berechnen, und will Asien im Westen erreichen. Portugal lehnt ab, doch Königin Isabella von Kastilien gibt ihm drei Schiffe: die Santa María, die Pinta und die Niña. Nach 33 Tagen auf offenem Meer sichten sie Land, eine Insel der Bahamas. Die Taíno nennen sie Guanahani. Kolumbus hält sie für Inseln vor Indien und nennt die Menschen „Indios“.',
      sides: [{ f: 'ES', who: 'Kastilien', lead: 'Christoph Kolumbus', force: '3 Schiffe, ca. 90 Mann' }, { f: 'N', who: 'Taíno', lead: '', force: '' }],
      result: 'Europa und Amerika kommen in dauerhaften Kontakt.', folge: 'Für die Ureinwohner beginnt eine Katastrophe: Gewalt, Zwangsarbeit und eingeschleppte Krankheiten wie Pocken töten in hundert Jahren den größten Teil der Bevölkerung Amerikas. Schon um das Jahr 1000 waren Wikinger unter Leif Eriksson in Nordamerika gelandet.' },
    { id: 'tordesillas1494', t: T(1494, 6), c: 'amerika', k: 'vertrag', key: true, title: 'Vertrag von Tordesillas', date: '7. Juni 1494',
      at: [-5.0, 41.5], z: 4,
      text: 'Spanien und Portugal streiten um die neuen Länder. Mit Hilfe des Papstes teilen sie die Welt außerhalb Europas: Eine Linie von Pol zu Pol, etwa 2000 Kilometer westlich der Kapverden. Alles Land westlich davon soll Spanien gehören, östlich davon Portugal. Die Menschen, die dort leben, fragt niemand.',
      result: 'Darum spricht man in Brasilien heute Portugiesisch, im übrigen Südamerika meist Spanisch.' },
    { id: 'cabot1497', t: T(1497, 6), c: 'amerika', k: 'entdeckung', title: 'John Cabot erreicht Nordamerika', date: 'Juni 1497',
      at: [-55.6, 51.5], z: 3, route: 'cabot',
      text: 'Der Italiener Giovanni Caboto segelt für den englischen König von Bristol aus nach Westen und landet an der Küste Neufundlands. Die Gewässer dort sind voller Kabeljau.',
      result: 'England erhebt Anspruch auf Nordamerika.' },
    { id: 'gama1498', t: T(1498, 5), c: 'amerika', k: 'entdeckung', key: true, title: 'Vasco da Gama: Seeweg nach Indien', date: '1497–1499',
      at: [75.78, 11.25], z: 1.6, route: 'gama',
      text: 'Vasco da Gama fährt in einem großen Bogen durch den Atlantik, umrundet das Kap der Guten Hoffnung und segelt die Ostküste Afrikas hinauf. In Malindi findet er einen erfahrenen Lotsen, der die Flotte mit dem Monsunwind nach Indien führt. Im Mai 1498 erreichen sie Kalikut, den großen Gewürzhafen.',
      sides: [{ f: 'PT', who: 'Portugal', lead: 'Vasco da Gama', force: '4 Schiffe, ca. 170 Mann' }],
      result: 'Europa erreicht Asien auf dem Seeweg. Nur ein Drittel der Mannschaft kehrt zurück.', folge: 'Pfeffer und andere Gewürze kommen nun direkt nach Lissabon. Portugal baut mit Gewalt ein Netz von Stützpunkten auf, etwa Goa (1510) und Malakka (1511).' },
    { id: 'cabral1500', t: T(1500, 4), c: 'amerika', k: 'entdeckung', title: 'Cabral landet in Brasilien', date: '22. April 1500',
      at: [-39.06, -16.45], z: 3, route: 'cabral',
      text: 'Pedro Álvares Cabral soll mit 13 Schiffen nach Indien. Er fährt einen noch weiteren Bogen nach Westen als da Gama und stößt auf Land: die Küste Brasiliens. Es liegt östlich der Linie von Tordesillas, also nimmt er es für Portugal in Besitz.',
      result: 'Brasilien wird portugiesisch.' },
    { id: 'amerika1507', t: T(1507, 4), c: 'amerika', k: 'kultur', key: true, title: 'Der Name „Amerika“', date: '1507',
      at: [6.95, 48.28], z: 4, route: 'vespucci',
      text: 'Der Florentiner Amerigo Vespucci fährt 1501–1502 für Portugal weit an der Küste Südamerikas entlang nach Süden. Er erkennt: Das kann nicht Asien sein, es ist eine „Neue Welt“. Der deutsche Kartograf Martin Waldseemüller liest seine Berichte und schreibt auf seine Weltkarte den Namen „America“.',
      result: 'Der neue Kontinent bekommt seinen Namen nach Amerigo Vespucci.', folge: 'Von der Karte von 1507 gibt es nur noch ein Exemplar; es liegt heute in Washington.' },
    { id: 'balboa1513', t: T(1513, 9), c: 'amerika', k: 'entdeckung', title: 'Balboa sieht den Pazifik', date: '25. September 1513',
      at: [-78.4, 8.5], z: 6, route: 'balboa',
      text: 'Vasco Núñez de Balboa durchquert mit Spaniern und einheimischen Führern die schmale Landenge von Panama durch den Urwald. Von einem Berg aus sieht er als erster Europäer ein riesiges Meer im Westen. Er nennt es „Südsee“.',
      result: 'Hinter Amerika liegt ein weiterer Ozean.' },
    // ===== Eroberer und Weltumsegler =====
    { id: 'magellan1519', t: T(1519, 9), c: 'umrundung', k: 'entdeckung', key: true, title: 'Magellan bricht auf', date: '20. September 1519',
      at: [-6.35, 36.78], z: 2.5, route: 'mag0',
      text: 'Der Portugiese Fernão de Magalhães (Ferdinand Magellan) will für Spanien die Gewürzinseln, die Molukken, auf dem Westweg erreichen. Mit fünf Schiffen und etwa 240 Mann segelt er von Sanlúcar ab, über den Atlantik nach Brasilien.',
      sides: [{ f: 'ES', who: 'Spanien', lead: 'Ferdinand Magellan', force: '5 Schiffe, ca. 240 Mann' }],
      result: 'Die erste Weltumsegelung beginnt.' },
    { id: 'cortes1521', t: T(1521, 8), c: 'umrundung', k: 'belagerung', key: true, title: 'Cortés erobert das Aztekenreich', date: '1519–1521',
      at: [-99.13, 19.43], z: 5, route: 'cortes',
      text: 'Hernán Cortés landet 1519 mit etwa 500 Spaniern in Mexiko. Völker, die unter den Azteken leiden, wie die Tlaxcalteken, verbünden sich mit ihm. Herrscher Moctezuma II. empfängt die Fremden in der prächtigen Hauptstadt Tenochtitlan, die auf einer Insel im See liegt. Nach Kämpfen, Moctezumas Tod und einer Pockenseuche erobern Cortés und seine Verbündeten die Stadt 1521.',
      sides: [{ f: 'ES', who: 'Spanier und Verbündete', lead: 'Hernán Cortés', force: 'ca. 900 Spanier, zehntausende Tlaxcalteken' }, { f: 'AM', who: 'Azteken', lead: 'Moctezuma II., Cuauhtémoc', force: 'Tenochtitlan hatte ca. 200 000 Einwohner' }],
      result: 'Auf den Ruinen entsteht Mexiko-Stadt, Hauptstadt von „Neuspanien“.' },
    { id: 'strasse1520', t: T(1520, 11), c: 'umrundung', k: 'entdeckung', title: 'Durch die Magellanstraße', date: 'Oktober–November 1520',
      at: [-70.9, -53.15], z: 3, route: 'mag1',
      text: 'An der Küste Südamerikas sucht Magellan einen Durchgang nach Westen. Er überwintert in Patagonien und schlägt eine Meuterei nieder. Ein Schiff geht unter, eines kehrt heimlich um. In 38 Tagen findet er durch ein Labyrinth aus Felsen und Kanälen die Durchfahrt. An Land sehen sie viele Feuer der Ureinwohner: „Feuerland“.',
      result: 'Drei Schiffe erreichen das Meer, das Magellan „Pazifik“ (der Friedliche) nennt.' },
    { id: 'mactan1521', t: T(1521, 4), c: 'umrundung', k: 'land', title: 'Magellan stirbt auf den Philippinen', date: '27. April 1521',
      at: [123.98, 10.3], z: 3, route: 'mag2',
      text: 'Die Überquerung des Pazifiks dauert über drei Monate. Die Männer essen Leder und Sägemehl, viele sterben an Skorbut. Endlich erreichen sie Guam und die Philippinen. Magellan mischt sich in einen Streit zwischen Herrschern ein und fällt im Kampf gegen Lapu-Lapu auf der Insel Mactan.',
      sides: [{ f: 'ES', who: 'Spanier', lead: 'Magellan', force: 'ca. 50 Mann' }, { f: 'N', who: 'Krieger von Mactan', lead: 'Lapu-Lapu', force: 'ca. 1500' }],
      result: 'Magellan ist tot, die Fahrt geht weiter.', folge: 'Auf den Philippinen wird Lapu-Lapu bis heute als Held gefeiert.' },
    { id: 'elcano1522', t: T(1522, 9), c: 'umrundung', k: 'entdeckung', key: true, title: 'Die erste Weltumsegelung', date: '6. September 1522',
      at: [-6.35, 36.78], z: 1, route: 'mag3',
      text: 'Juan Sebastián Elcano führt das letzte Schiff, die Victoria, über die Molukken, wo sie Gewürze laden, quer durch den Indischen Ozean und um Afrika herum. Nach drei Jahren kommen 18 Männer in Spanien an. Unterwegs haben sie einen Tag „verloren“: Sie sind um die Erde gefahren und haben die Datumsgrenze überquert.',
      sides: [{ f: 'ES', who: 'Victoria', lead: 'Juan Sebastián Elcano', force: '1 Schiff, 18 Überlebende von ca. 240' }],
      result: 'Bewiesen: Die Erde ist eine Kugel, und alle Meere hängen zusammen.', folge: 'Der Pazifik ist viel größer als gedacht. Allein die Gewürzladung bezahlte die ganze Fahrt.' },
    { id: 'pizarro1532', t: T(1532, 11), c: 'umrundung', k: 'land', key: true, title: 'Pizarro und das Inkareich', date: '1532–1533',
      at: [-78.51, -7.16], z: 4, route: 'pizarro',
      text: 'Das Reich der Inka reicht über 4000 Kilometer an den Anden entlang, mit Straßen, Hängebrücken und Speichern. Gerade endet ein Bürgerkrieg zwischen zwei Brüdern; viele sind an eingeschleppten Pocken gestorben. Francisco Pizarro nimmt mit 168 Männern den Herrscher Atahualpa in Cajamarca gefangen. Atahualpa füllt einen Raum mit Gold als Lösegeld, wird aber trotzdem hingerichtet.',
      sides: [{ f: 'ES', who: 'Spanier', lead: 'Francisco Pizarro', force: '168 Mann, 62 Pferde' }, { f: 'AM', who: 'Inka', lead: 'Atahualpa', force: 'Gefolge von mehreren tausend' }],
      result: '1533 nehmen die Spanier die Hauptstadt Cusco ein.' },
    { id: 'cartier1535', t: T(1535, 9), c: 'umrundung', k: 'entdeckung', title: 'Jacques Cartier am Sankt-Lorenz-Strom', date: '1534–1536',
      at: [-71.21, 46.81], z: 4, route: 'cartier',
      text: 'Der Franzose Jacques Cartier sucht eine Nordwestpassage nach Asien. Er segelt den Sankt-Lorenz-Strom hinauf bis zu Dörfern der Irokesen, wo heute Québec und Montreal liegen. Von ihnen hört er das Wort „Kanata“ (Dorf).',
      result: 'Frankreich beansprucht Kanada.' },
    { id: 'potosi1545', t: T(1545, 4), c: 'umrundung', k: 'handel', title: 'Silber aus Potosí', date: 'ab 1545',
      at: [-65.75, -19.59], z: 4,
      text: 'In den Anden entdecken die Spanier einen Berg voller Silber, den Cerro Rico. Einheimische müssen in den Minen Zwangsarbeit leisten, viele sterben. Silberflotten bringen das Metall nach Spanien und über den Pazifik bis nach China.',
      result: 'Potosí wird eine der größten Städte der Welt.', folge: 'Kartoffeln, Mais und Tomaten kommen nach Europa, Pferde, Rinder, Weizen und Krankheiten nach Amerika. Man nennt das den „Kolumbianischen Austausch“.' },
    { id: 'drake1580', t: T(1580, 9), c: 'umrundung', k: 'entdeckung', title: 'Francis Drake umsegelt die Welt', date: '1577–1580',
      at: [-4.14, 50.37], z: 1, route: 'drake',
      text: 'Der Engländer Francis Drake soll für Königin Elisabeth I. spanische Schiffe und Häfen an der Pazifikküste ausrauben. Er erbeutet große Mengen Silber, segelt bis Kalifornien und kehrt quer über Pazifik und Indischen Ozean zurück.',
      sides: [{ f: 'EN', who: 'England', lead: 'Francis Drake', force: 'zuletzt 1 Schiff, die Golden Hind' }],
      result: 'Die Königin schlägt ihn zum Ritter.', folge: 'Für Spanien ist Drake ein Pirat, für England ein Held.' },
    // ===== Vermessung der Welt =====
    { id: 'barentsz1596', t: T(1596, 9), c: 'pazifik', k: 'entdeckung', title: 'Barentsz überwintert im Eis', date: '1596–1597',
      at: [68.5, 76.0], z: 3, route: 'barentsz',
      text: 'Die Niederländer suchen einen Seeweg nach China nördlich um Russland herum. Willem Barentsz’ Schiff friert vor der Insel Nowaja Semlja ein. Die Männer bauen aus Treibholz eine Hütte und überleben den Polarwinter. Im Frühjahr fahren sie in offenen Booten zurück; Barentsz stirbt unterwegs.',
      result: 'Die Nordostpassage bleibt unbezwungen.', folge: 'Die Barentssee ist nach ihm benannt.' },
    { id: 'hudson1610', t: T(1610, 8), c: 'pazifik', k: 'entdeckung', title: 'Henry Hudson in der Hudsonbucht', date: '1610–1611',
      at: [-85.0, 58.0], z: 2.5, route: 'hudson',
      text: 'Henry Hudson sucht die Nordwestpassage und fährt in eine riesige Bucht im Norden Kanadas. Nach einem harten Winter meutert die Mannschaft und setzt Hudson, seinen Sohn und einige Kranke in einem kleinen Boot aus. Sie werden nie wieder gesehen.',
      result: 'Die Hudsonbucht wird bekannt.', folge: 'Später handelt hier die Hudson’s Bay Company mit Pelzen (gegründet 1670).' },
    { id: 'tasman1642', t: T(1642, 12), c: 'pazifik', k: 'entdeckung', key: true, title: 'Abel Tasman: Tasmanien und Neuseeland', date: '1642–1643',
      at: [172.7, -40.8], z: 2, route: 'tasman',
      text: 'Die Niederländer haben in Batavia (Jakarta) ihr Handelszentrum in Asien. Abel Tasman soll das sagenhafte „Südland“ erkunden. Er findet Tasmanien und die Küste Neuseelands. Bei einem Zusammenstoß mit Māori sterben vier seiner Männer. Er segelt weiter nach Tonga und Fidschi.',
      sides: [{ f: 'NL', who: 'Niederländische Ostindien-Kompanie', lead: 'Abel Tasman', force: '2 Schiffe' }],
      result: 'Australien ist umrundet, ohne dass man es merkt.' },
    { id: 'bering1741', t: T(1741, 7), c: 'pazifik', k: 'entdeckung', title: 'Vitus Bering erreicht Alaska', date: '1741',
      at: [-144.0, 59.9], z: 2.5, route: 'bering',
      text: 'Russland hat ganz Sibirien bis zum Pazifik erobert. Zar Peter der Große beauftragt den Dänen Vitus Bering herauszufinden, ob Asien und Amerika zusammenhängen. Auf seiner zweiten großen Expedition erreicht Bering 1741 Alaska. Auf der Rückfahrt erleidet er Schiffbruch und stirbt an Skorbut auf einer kahlen Insel.',
      sides: [{ f: 'RU', who: 'Russland', lead: 'Vitus Bering, Georg Wilhelm Steller', force: '2 Schiffe' }],
      result: 'Russland beginnt den Pelzhandel in Alaska.', folge: 'Die Beringstraße zwischen Asien und Amerika trägt seinen Namen.' },
    { id: 'cook1769', t: T(1769, 6), c: 'pazifik', k: 'wissenschaft', key: true, title: 'James Cook auf Tahiti', date: '3. Juni 1769',
      at: [-149.5, -17.6], z: 3, route: 'cook1',
      text: 'Die britische Royal Society schickt James Cook mit der Endeavour nach Tahiti. Dort soll er beobachten, wie die Venus vor der Sonne vorbeizieht. Aus solchen Messungen an vielen Orten der Erde lässt sich die Entfernung zur Sonne berechnen. An Bord sind Naturforscher, die Tausende unbekannte Pflanzen sammeln.',
      sides: [{ f: 'EN', who: 'Großbritannien', lead: 'James Cook, Joseph Banks', force: '1 Schiff, ca. 94 Personen' }],
      result: 'Entdeckungsreisen werden zu Forschungsreisen.' },
    { id: 'cook1770', t: T(1770, 4), c: 'pazifik', k: 'entdeckung', title: 'Cook kartiert Neuseeland und Australien', date: '1769–1770',
      at: [151.2, -34.0], z: 2.5, route: 'cook2',
      text: 'Cook umrundet Neuseeland und zeichnet genaue Karten. Dann erreicht er die Ostküste Australiens und landet in der Botany Bay. Im Great Barrier Reef läuft die Endeavour auf ein Korallenriff und wird mühsam repariert. Cook nimmt das Land für Großbritannien in Besitz, obwohl dort seit über 50 000 Jahren Menschen leben.',
      result: 'Großbritannien beansprucht Ostaustralien.' },
    { id: 'osterinsel1774', t: T(1774, 3), c: 'pazifik', k: 'wissenschaft', title: 'Cooks zweite Reise: Eis und Osterinsel', date: '1772–1775',
      at: [-109.35, -27.12], z: 3,
      text: 'Auf seiner zweiten Reise überquert Cook als Erster den südlichen Polarkreis und dringt bis 71 Grad Süd vor. Ein riesiger Südkontinent voller Menschen, wie man ihn vermutet hatte, existiert nicht – nur Eis. Auf der Osterinsel sieht er die gewaltigen Steinfiguren, die Moai. Ein genaues neues Uhrwerk hilft, den Längengrad auf See zu bestimmen.',
      result: 'Die Karte des Pazifiks wird vollständig.', folge: 'Die Antarktis selbst wurde erst 1820 gesichtet.' },
    { id: 'hawaii1779', t: T(1779, 2), c: 'pazifik', k: 'land', title: 'Cooks Tod auf Hawaii', date: '14. Februar 1779',
      at: [-155.93, 19.48], z: 3, route: 'cook3',
      text: 'Auf seiner dritten Reise sucht Cook die Nordwestpassage vom Pazifik aus. Er entdeckt für Europa Hawaii und fährt bis in die Beringstraße, wo ihn das Eis stoppt. Zurück auf Hawaii kommt es zum Streit um ein gestohlenes Boot. Am Strand der Kealakekua-Bucht wird Cook getötet.',
      result: 'Der berühmteste Entdecker seiner Zeit ist tot.' },
    { id: 'sydney1788', t: T(1788, 1), c: 'pazifik', k: 'gruendung', title: 'Die erste Flotte in Australien', date: '26. Januar 1788',
      at: [151.2, -33.86], z: 4,
      text: 'Großbritannien schickt elf Schiffe mit über 750 verurteilten Sträflingen nach Australien. In einer Bucht gründen sie die Siedlung Sydney. Für die Aborigines, die Ureinwohner, beginnt eine Zeit der Vertreibung, Gewalt und Krankheiten.',
      result: 'Australien wird britische Kolonie.', folge: 'Der 26. Januar ist heute Nationalfeiertag in Australien; viele Aborigines nennen ihn „Invasion Day“.' },
    { id: 'humboldt1800', t: T(1800, 5), c: 'pazifik', k: 'wissenschaft', key: true, title: 'Alexander von Humboldt am Orinoco', date: '1799–1800',
      at: [-66.5, 3.0], z: 3, route: 'humboldt1',
      text: 'Der preußische Naturforscher Alexander von Humboldt reist mit dem Botaniker Aimé Bonpland auf eigene Kosten nach Südamerika. Er will verstehen, wie alles in der Natur zusammenhängt. Im Einbaum fahren sie den Orinoco hinauf und beweisen, dass ein Fluss, der Casiquiare, Orinoco und Amazonas verbindet. Sie messen Temperatur, Luftdruck und Magnetfeld und sammeln 60 000 Pflanzen.',
      sides: [{ f: 'EU', who: 'Forscher', lead: 'Alexander von Humboldt, Aimé Bonpland', force: '' }],
      result: 'Humboldt begründet die moderne Erdkunde und Ökologie.' },
    { id: 'humboldt1802', t: T(1802, 6), c: 'pazifik', k: 'wissenschaft', title: 'Humboldt am Chimborazo', date: '23. Juni 1802',
      at: [-78.82, -1.47], z: 4, route: 'humboldt2',
      text: 'In den Anden besteigt Humboldt den Vulkan Chimborazo, damals für den höchsten Berg der Welt gehalten. Ohne Bergsteigerausrüstung kommt er bis auf etwa 5900 Meter, höher als je ein Mensch zuvor. Er zeichnet auf, wie sich die Pflanzen mit der Höhe ändern.',
      result: 'Humboldt wird weltberühmt.' },
    { id: 'humboldt1804', t: T(1804, 8), c: 'pazifik', k: 'wissenschaft', title: 'Humboldts Heimkehr', date: '1803–1804',
      at: [-75.16, 39.95], z: 2, route: 'humboldt3',
      text: 'Über Mexiko und Kuba reist Humboldt in die Vereinigten Staaten und besucht Präsident Thomas Jefferson. Im August 1804 kommt er in Bordeaux an. In 30 Bänden veröffentlicht er seine Forschungen und kritisiert dabei die Sklaverei scharf.',
      result: 'Das Zeitalter der großen Entdeckungen wird zum Zeitalter der Wissenschaft.', folge: 'Nach Humboldt sind ein Meeresstrom, Pflanzen, Tiere, Berge und viele Schulen benannt.' }
  ];

  const RULERS = [
    ['Entdecker', 'Marco Polo', 1271, 1295, 'EU', 'Kaufmann aus Venedig'],
    ['Entdecker', 'Ibn Battuta', 1325, 1354, 'IS', 'Reisender aus Marokko'],
    ['Entdecker', 'Zheng He', 1405, 1433, 'CN', 'chinesischer Admiral'],
    ['Entdecker', 'Heinrich der Seefahrer', 1415, 1460, 'PT', 'portugiesischer Prinz'],
    ['Entdecker', 'Bartolomeu Dias', 1487, 1488, 'PT', 'umsegelt das Kap'],
    ['Entdecker', 'Christoph Kolumbus', 1492, 1504, 'ES', 'vier Fahrten nach Amerika'],
    ['Entdecker', 'Vasco da Gama', 1497, 1524, 'PT', 'Seeweg nach Indien'],
    ['Entdecker', 'Amerigo Vespucci', 1499, 1504, 'PT', 'Namensgeber Amerikas'],
    ['Entdecker', 'Ferdinand Magellan', 1519, 1521, 'ES', 'erste Weltumsegelung'],
    ['Entdecker', 'Juan Sebastián Elcano', 1521, 1522, 'ES', 'vollendet die Weltumsegelung'],
    ['Entdecker', 'Hernán Cortés', 1519, 1528, 'ES', 'Eroberer Mexikos'],
    ['Entdecker', 'Francisco Pizarro', 1531, 1541, 'ES', 'Eroberer Perus'],
    ['Entdecker', 'Francis Drake', 1577, 1596, 'EN', 'Weltumsegler und Kaperfahrer'],
    ['Entdecker', 'Abel Tasman', 1642, 1644, 'NL', 'erkundet Tasmanien und Neuseeland'],
    ['Entdecker', 'Vitus Bering', 1725, 1741, 'RU', 'erforscht den Nordpazifik'],
    ['Entdecker', 'James Cook', 1768, 1779, 'EN', 'drei Pazifikreisen'],
    ['Entdecker', 'Alexander von Humboldt', 1799, 1804, 'EU', 'Naturforscher'],
    ['Herrscher in Europa', 'Isabella I. von Kastilien', 1474, 1504, 'ES', 'unterstützt Kolumbus'],
    ['Herrscher in Europa', 'Johann II. von Portugal', 1481, 1495, 'PT', 'König'],
    ['Herrscher in Europa', 'Manuel I. von Portugal', 1495, 1521, 'PT', 'König'],
    ['Herrscher in Europa', 'Karl V.', 1516, 1556, 'ES', 'König von Spanien und Kaiser'],
    ['Herrscher in Europa', 'Philipp II. von Spanien', 1556, 1598, 'ES', 'König'],
    ['Herrscher in Europa', 'Elisabeth I.', 1558, 1603, 'EN', 'Königin von England'],
    ['Herrscher in Europa', 'Peter der Große', 1682, 1725, 'RU', 'Zar von Russland'],
    ['Herrscher in Europa', 'Katharina die Große', 1762, 1796, 'RU', 'Zarin von Russland'],
    ['Herrscher in Europa', 'Georg III.', 1760, 1820, 'EN', 'König von Großbritannien'],
    ['Herrscher der Welt', 'Kublai Khan', 1260, 1294, 'MO', 'Großkhan der Mongolen, Kaiser von China'],
    ['Herrscher der Welt', 'Mansa Musa', 1312, 1337, 'AF', 'König von Mali'],
    ['Herrscher der Welt', 'Yongle', 1402, 1424, 'CN', 'Kaiser von China'],
    ['Herrscher der Welt', 'Moctezuma II.', 1502, 1520, 'AM', 'Herrscher der Azteken'],
    ['Herrscher der Welt', 'Atahualpa', 1532, 1533, 'AM', 'letzter Herrscher der Inka'],
    ['Herrscher der Welt', 'Süleyman der Prächtige', 1520, 1566, 'OS', 'Sultan der Osmanen'],
    ['Herrscher der Welt', 'Akbar', 1556, 1605, 'IS', 'Großmogul in Indien'],
    ['Herrscher der Welt', 'Kangxi', 1661, 1722, 'CN', 'Kaiser von China'],
    ['Herrscher der Welt', 'George Washington', 1789, 1797, 'US', 'erster Präsident der USA'],
    ['Herrscher der Welt', 'Thomas Jefferson', 1801, 1809, 'US', 'Präsident der USA']
  ];
  const RULER_GROUPS = [['Entdecker', 'PT'], ['Herrscher in Europa', 'ES'], ['Herrscher der Welt', 'CN']];
  const RULER_NOTES = { 'Entdecker': 'Farbe: das Land, in dessen Auftrag sie reisten.' };

  const OVERVIEW = {
    asien: {
      title: 'Wege nach Asien (1271–1433)',
      ursachen: ['Das Mongolenreich verbindet Ost und West, die Seidenstraße ist offen.', 'Kaufleute suchen Seide, Gewürze und Porzellan.'],
      verlauf: ['1271–1295: Marco Polo in China.', '1325–1354: Ibn Battuta bereist die islamische Welt, Indien, China und Mali.', '1405–1433: Zheng He fährt mit der chinesischen Schatzflotte bis Ostafrika.'],
      folgen: ['Marco Polos Buch weckt in Europa die Sehnsucht nach Asien.', 'China zieht sich vom Meer zurück.'],
      merksatz: 'Erst kamen die Reisenden über Land – Marco Polo, Ibn Battuta – dann die Flotten.'
    },
    afrika: {
      title: 'Um Afrika herum (1434–1492)',
      ursachen: ['Die Osmanen und Venedig kontrollieren den Handel mit dem Orient; Gewürze sind teuer.', 'Portugal will Gold, Gewürze und neue Seewege – und Christen bekehren.', 'Neue Schiffe (Karavellen) und Geräte (Kompass, Astrolabium).'],
      verlauf: ['1415: Portugal erobert Ceuta.', '1434: Kap Bojador.', '1444: Beginn des Sklavenhandels.', '1482: Elmina und Kongo.', '1488: Dias umsegelt das Kap der Guten Hoffnung.'],
      folgen: ['Der Seeweg nach Indien ist fast gefunden.', 'Der transatlantische Sklavenhandel beginnt.'],
      merksatz: '1488 – Dias am Kap der Guten Hoffnung.'
    },
    amerika: {
      title: 'Neue Welten (1492–1519)',
      ursachen: ['Kolumbus will Asien im Westen erreichen.', 'Spanien und Portugal wetteifern um Handelswege.'],
      verlauf: ['1492: Kolumbus landet in Amerika.', '1494: Vertrag von Tordesillas teilt die Welt.', '1497: Cabot in Nordamerika.', '1498: Vasco da Gama erreicht Indien.', '1500: Cabral in Brasilien.', '1507: Der Name „Amerika“.', '1513: Balboa sieht den Pazifik.'],
      folgen: ['Europa entdeckt einen für sie unbekannten Kontinent.', 'Für die Menschen Amerikas beginnt die Eroberung.'],
      merksatz: '1492 – Kolumbus segelt über den Ozean.'
    },
    umrundung: {
      title: 'Eroberer und Weltumsegler (1519–1580)',
      ursachen: ['Gier nach Gold, Silber und Gewürzen.', 'Überlegene Waffen, Pferde, Bündnisse mit Unterdrückten – und eingeschleppte Krankheiten.'],
      verlauf: ['1519–1522: Magellan und Elcano umsegeln die Welt.', '1521: Cortés erobert Tenochtitlan.', '1532/1533: Pizarro besiegt die Inka.', '1535: Cartier in Kanada.', '1545: Silber aus Potosí.', '1577–1580: Drake umsegelt die Welt.'],
      folgen: ['Spanien wird die reichste Macht Europas.', 'Die Reiche der Azteken und Inka gehen unter; Millionen Menschen sterben.', 'Pflanzen, Tiere und Krankheiten wechseln zwischen den Kontinenten.'],
      merksatz: '1519–1522: Die Erde ist rund – Magellans Schiff hat es bewiesen.'
    },
    pazifik: {
      title: 'Vermessung der Welt (1581–1804)',
      ursachen: ['Niederländer, Engländer, Franzosen und Russen suchen eigene Handelswege und Kolonien.', 'Die Wissenschaft will die Erde genau vermessen.'],
      verlauf: ['1596: Barentsz im Eis.', '1610: Hudson in Kanada.', '1642: Tasman findet Neuseeland.', '1741: Bering in Alaska.', '1768–1779: Cooks drei Reisen.', '1788: Sydney wird gegründet.', '1799–1804: Humboldt in Amerika.'],
      folgen: ['Fast alle Küsten der Erde sind kartiert.', 'Europäische Kolonialreiche umspannen die Welt.', 'Forschung tritt an die Stelle von Eroberung – doch die Kolonien wachsen weiter.'],
      merksatz: 'Cook vermaß den Pazifik, Humboldt die Natur.'
    }
  };

  const QUIZ = [
    { c: 'asien', type: 'mc', q: 'Aus welcher Stadt stammte Marco Polo?', a: ['Venedig', 'Genua', 'Lissabon', 'Rom'], ok: 0, ev: 'polo1271', why: 'Die Polos waren venezianische Kaufleute.' },
    { c: 'asien', type: 'mc', q: 'An wessen Hof lebte Marco Polo 17 Jahre lang?', a: ['Kublai Khan', 'Dschingis Khan', 'Kaiser Yongle', 'Mansa Musa'], ok: 0, ev: 'kublai1275', why: 'Kublai Khan war der Enkel Dschingis Khans und herrschte über China.' },
    { c: 'asien', type: 'where', q: 'Tippe auf Khanbaliq, die Hauptstadt Kublai Khans.', a: ['khanbaliq', 'samarkand', 'delhi', 'kalikut'], ok: 0, ev: 'kublai1275', why: 'Khanbaliq ist das heutige Peking.' },
    { c: 'asien', type: 'mc', q: 'Woher kam der Reisende Ibn Battuta?', a: ['Aus Marokko', 'Aus China', 'Aus Indien', 'Aus Spanien'], ok: 0, ev: 'battuta1325', why: 'Er stammte aus Tanger in Marokko.' },
    { c: 'asien', type: 'mc', q: 'Welches Tier brachte Zheng He aus Afrika nach China?', a: ['Eine Giraffe', 'Einen Elefanten', 'Einen Löwen', 'Ein Nashorn'], ok: 0, ev: 'zhenghe1418', why: 'Am Kaiserhof hielt man sie für ein Fabeltier, das Glück bringt.' },
    { c: 'afrika', type: 'mc', q: 'Welcher portugiesische Prinz förderte die Fahrten entlang der Küste Afrikas?', a: ['Heinrich der Seefahrer', 'Manuel der Glückliche', 'Johann der Täufer', 'Karl der Große'], ok: 0, ev: 'bojador1434', why: 'Prinz Heinrich schickte jedes Jahr Schiffe nach Süden.' },
    { c: 'afrika', type: 'where', q: 'Tippe auf das Kap der Guten Hoffnung.', a: ['kap', 'bojador', 'kongo', 'elmina'], ok: 0, ev: 'dias1488', why: 'Bartolomeu Dias umsegelte es 1488.' },
    { c: 'afrika', type: 'mc', q: 'Was begann 1444 in Lagos in Portugal?', a: ['Der Handel mit versklavten Afrikanern', 'Der Bau von Karavellen', 'Die Reise nach Indien', 'Der Vertrag von Tordesillas'], ok: 0, ev: 'sklaven1444', why: 'Millionen Menschen wurden später aus Afrika nach Amerika verschleppt.' },
    { c: 'amerika', type: 'when', q: 'Wann landete Kolumbus in Amerika?', a: ['1492', '1498', '1519', '1271'], ok: 0, ev: 'kolumbus1492', why: 'Am 12. Oktober 1492 auf einer Insel der Bahamas.' },
    { c: 'amerika', type: 'mc', q: 'Wohin wollte Kolumbus eigentlich segeln?', a: ['Nach Asien (Indien und China)', 'Nach Afrika', 'Zum Nordpol', 'Nach Australien'], ok: 0, ev: 'kolumbus1492', why: 'Deshalb nannte er die Ureinwohner „Indios“.' },
    { c: 'amerika', type: 'mc', q: 'Was regelte der Vertrag von Tordesillas 1494?', a: ['Die Aufteilung der Welt zwischen Spanien und Portugal', 'Das Ende des Sklavenhandels', 'Einen Frieden mit den Azteken', 'Die Gründung von Amerika'], ok: 0, ev: 'tordesillas1494', why: 'Deshalb spricht man in Brasilien Portugiesisch.' },
    { c: 'amerika', type: 'where', q: 'Tippe auf Kalikut, das Vasco da Gama 1498 erreichte.', a: ['kalikut', 'malakka', 'hormus', 'malindi'], ok: 0, ev: 'gama1498', why: 'Kalikut war ein großer Gewürzhafen an der Westküste Indiens.' },
    { c: 'amerika', type: 'mc', q: 'Nach wem ist Amerika benannt?', a: ['Amerigo Vespucci', 'Christoph Kolumbus', 'Vasco da Gama', 'John Cabot'], ok: 0, ev: 'amerika1507', why: 'Martin Waldseemüller schrieb 1507 den Namen auf seine Weltkarte.' },
    { c: 'umrundung', type: 'mc', q: 'Wie viele Männer kamen von Magellans Weltumsegelung zurück?', a: ['18', '240', '90', '1000'], ok: 0, ev: 'elcano1522', why: 'Von etwa 240 Männern überlebten nur 18 auf der Victoria.' },
    { c: 'umrundung', type: 'where', q: 'Tippe auf Tenochtitlan, die Hauptstadt der Azteken.', a: ['tenochtitlan', 'cusco', 'panama', 'potosi'], ok: 0, ev: 'cortes1521', why: 'Heute steht dort Mexiko-Stadt.' },
    { c: 'umrundung', type: 'mc', q: 'Welches Reich eroberte Francisco Pizarro?', a: ['Das Inkareich', 'Das Aztekenreich', 'Das Reich Mali', 'Das Mogulreich'], ok: 0, ev: 'pizarro1532', why: 'Er nahm den Inka-Herrscher Atahualpa gefangen.' },
    { c: 'umrundung', type: 'mc', q: 'Was war ein Hauptgrund, warum so viele Ureinwohner Amerikas starben?', a: ['Eingeschleppte Krankheiten wie Pocken', 'Ein Vulkanausbruch', 'Eine Eiszeit', 'Hungersnot durch Kartoffeln'], ok: 0, ev: 'cortes1521', why: 'Gegen Krankheiten aus Europa hatten sie keine Abwehrkräfte.' },
    { c: 'pazifik', type: 'mc', q: 'Was sollte James Cook 1769 auf Tahiti beobachten?', a: ['Wie die Venus vor der Sonne vorbeizieht', 'Eine Sonnenfinsternis', 'Einen Vulkanausbruch', 'Den Halleyschen Kometen'], ok: 0, ev: 'cook1769', why: 'So wollte man die Entfernung zur Sonne berechnen.' },
    { c: 'pazifik', type: 'where', q: 'Tippe auf Hawaii, wo James Cook 1779 starb.', a: ['hawaii', 'tahiti', 'botanybay', 'neuseeland'], ok: 0, ev: 'hawaii1779', why: 'Cook wurde in der Kealakekua-Bucht getötet.' },
    { c: 'pazifik', type: 'mc', q: 'Welchen Berg bestieg Alexander von Humboldt 1802 fast bis zum Gipfel?', a: ['Chimborazo', 'Mount Everest', 'Kilimandscharo', 'Mont Blanc'], ok: 0, ev: 'humboldt1802', why: 'Er kam bis auf etwa 5900 Meter.' }
  ];

  window.HISTORY = {
    ID: 'entdecker', TITLE: 'Entdecker der Welt', ICON: '🧭',
    SUBTITLE: '1271–1804 · Marco Polo, Kolumbus, Magellan, Cook, Humboldt', ALL_LABEL: '1271–1804',
    VIEW: [10, 15, 1.0], VIEW_MOBILE: [10, 20], YEARS: 'ad', HOLD: 6, MAXZOOM: 24, RULER_GROUPS, RULER_NOTES,
    KINDS: { reise: ['🐫', 'Reise über Land'], entdeckung: ['🧭', 'Entdeckung'], handel: ['💰', 'Handel'], gruendung: ['🏙️', 'Gründung'], wissenschaft: ['🔭', 'Forschung'], sklaverei: ['⛓️', 'Sklaverei'], kultur: ['📚', 'Bücher und Karten'] },
    OTHER_LABEL: 'Wüste',
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(1271), END: T(1805)
  };
})();
