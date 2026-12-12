// Kriege im Mittelalter (732–1492)
(function () {
  const T = (y, m = 1) => y - 1 + (m - 1) / 12;

  const FACTIONS = {
    FR: { color: '#3b6fb6', name: 'Frankenreich, ab 843 Westfranken / Frankreich', short: 'Franken / Frankreich', bloc: 'fr' },
    HR: { color: '#d4a017', name: 'Ostfranken, ab 962 Heiliges Römisches Reich', short: 'Heiliges Röm. Reich', bloc: 'hr' },
    EN: { color: '#a83279', name: 'England (mit Besitz in Frankreich)', short: 'England', bloc: 'en' },
    SC: { color: '#5fa8d3', name: 'Schottland', short: 'Schottland', bloc: 'sc' },
    WK: { color: '#1b4f72', name: 'Wikinger und skandinavische Reiche', short: 'Skandinavier', bloc: 'wk' },
    BU: { color: '#b5bd2d', name: 'Burgund (Herzöge von Burgund)', short: 'Burgund', bloc: 'bu' },
    IB: { color: '#e67e22', name: 'Christliche Reiche Spaniens und Portugals', short: 'Christliches Spanien', bloc: 'ib' },
    AN: { color: '#2e7d32', name: 'Muslimische Reiche (al-Andalus, Nordafrika)', short: 'Muslime im Westen', bloc: 'an' },
    BY: { color: '#8e44ad', name: 'Byzantinisches Reich', short: 'Byzanz', bloc: 'by' },
    TU: { color: '#7fb8a8', name: 'Türkische Reiche (Seldschuken, Fürstentümer)', short: 'Seldschuken', bloc: 'tu' },
    OS: { color: '#0e6655', name: 'Osmanisches Reich', short: 'Osmanen', bloc: 'os' },
    MO: { color: '#8e9aa6', name: 'Mongolen (Goldene Horde)', short: 'Mongolen', bloc: 'mo' },
    RU: { color: '#b39470', name: 'Rus, später Moskau', short: 'Rus', bloc: 'ru' },
    PL: { color: '#e57373', name: 'Polen', short: 'Polen', bloc: 'pl' },
    LI: { color: '#9ccc65', name: 'Litauen', short: 'Litauen', bloc: 'pl' },
    DO: { color: '#263238', name: 'Deutscher Orden', short: 'Deutscher Orden', bloc: 'do' },
    UN: { color: '#7d5a2c', name: 'Ungarn (Magyaren)', short: 'Ungarn', bloc: 'un' },
    SX: { color: '#a1887f', name: 'Heidnische Völker (Sachsen, Awaren, Slawen, Pruzzen)', short: 'Heidnische Völker' },
    CH: { color: '#e6d3ad', name: 'Andere christliche Reiche und Städte', short: 'Andere Christen' },
    N:  { color: '#cfc4a6', name: 'Andere Völker', short: 'Andere' }
  };

  const PHASES = [
    { id: 'frueh', name: 'Frühmittelalter', short: 'Frühes MA', from: T(732), to: T(1000), color: '#6b4f2a', view: [10, 49, 1.4],
      legend: { FR: 'Frankenreich (ab 843 Westfranken)', HR: 'Ostfrankenreich und Lotharingien, ab 962 Heiliges Römisches Reich', EN: 'Angelsächsische Königreiche, später England', SC: 'Pikten und Skoten (Schottland)', WK: 'Wikinger (Skandinavien, Danelag, Normandie)', AN: 'Muslime (Umayyaden, al-Andalus)', IB: 'Christliche Reiche Nordspaniens', BY: 'Byzantinisches Reich', SX: 'Heidnische Völker (Sachsen, Awaren, Slawen)', UN: 'Magyaren (ab 895)', PL: 'Polen (ab etwa 960)', RU: 'Kiewer Rus', CH: 'Andere christliche Reiche (Langobarden, Kirchenstaat, Bulgaren, Bretonen …)', N: 'Andere Völker' } },
    { id: 'hoch', name: 'Hochmittelalter', short: 'Hohes MA', from: T(1000), to: T(1300), color: '#8e5b3a', view: [12, 49, 1.15],
      legend: { FR: 'Frankreich', HR: 'Heiliges Römisches Reich', EN: 'England (ab 1154 mit großem Besitz in Frankreich)', SC: 'Schottland', WK: 'Skandinavische Königreiche', IB: 'Christliche Reiche Spaniens und Portugals', AN: 'Muslimische Reiche (al-Andalus, Almohaden)', BY: 'Byzantinisches Reich', TU: 'Seldschuken (ab 1071)', MO: 'Mongolen (ab 1240 Goldene Horde)', RU: 'Russische Fürstentümer', PL: 'Polen', LI: 'Litauen', DO: 'Deutscher Orden', UN: 'Ungarn', SX: 'Heidnische Völker (Pruzzen, Balten)', CH: 'Andere christliche Reiche (Italien, Bulgarien, Serbien …)', N: 'Andere Völker' } },
    { id: 'hundert', name: 'Spätmittelalter', short: 'Spätes MA', from: T(1300), to: T(1453, 8), color: '#7b241c', view: [8, 48.5, 1.35],
      legend: { FR: 'Frankreich', EN: 'England (mit Besitz in Frankreich)', BU: 'Burgund (ab 1363)', HR: 'Heiliges Römisches Reich', SC: 'Schottland', WK: 'Skandinavische Königreiche (ab 1397 Kalmarer Union)', IB: 'Christliche Reiche Spaniens und Portugals', AN: 'Emirat Granada', OS: 'Osmanisches Reich', BY: 'Byzantinisches Reich', TU: 'Türkische Fürstentümer', MO: 'Goldene Horde', RU: 'Moskau und andere russische Fürstentümer', PL: 'Polen (ab 1386 mit Litauen vereint)', LI: 'Litauen', DO: 'Deutscher Orden', UN: 'Ungarn', CH: 'Andere christliche Reiche (Eidgenossen, Italien, Serbien, Walachei …)', N: 'Andere Völker' } },
    { id: 'ende', name: 'Ende des Mittelalters', short: 'Ende', from: T(1453, 8), to: T(1493), color: '#4a5d23', view: [5, 47, 1.25],
      legend: { FR: 'Frankreich', EN: 'England', BU: 'Burgund (bis 1477)', HR: 'Heiliges Römisches Reich (Habsburger)', SC: 'Schottland', WK: 'Kalmarer Union (Skandinavien)', IB: 'Kastilien, Aragón und Portugal', AN: 'Emirat Granada (bis 1492)', OS: 'Osmanisches Reich', MO: 'Tataren (Nachfolger der Goldenen Horde)', RU: 'Großfürstentum Moskau', PL: 'Polen', LI: 'Litauen', DO: 'Deutscher Orden', UN: 'Ungarn', CH: 'Andere christliche Reiche (Eidgenossen, Italien, Walachei, Moldau …)', N: 'Andere Völker' } }
  ];

  // ---------- Regionen (stark vereinfacht) ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const S = T(732);
  // Frankreich
  set('ile_de_france orleans berry bourbonnais auvergne', [[S, 'FR']]);
  set('champagne', [[S, 'FR'], [T(1420, 5), 'EN'], [T(1429, 7), 'FR']]);
  set('picardie', [[S, 'FR'], [T(1435, 9), 'BU'], [T(1477, 2), 'FR']]);
  set('flandern', [[S, 'FR'], [T(1384), 'BU'], [T(1482, 3), 'HR']]);
  set('burgund', [[S, 'FR'], [T(1363), 'BU'], [T(1477, 2), 'FR']]);
  set('normandie', [[S, 'FR'], [T(911), 'WK'], [T(1066, 10), 'EN'], [T(1204, 6), 'FR'], [T(1419, 1), 'EN'], [T(1450, 8), 'FR']]);
  set('bretagne', [[S, 'CH'], [T(1491, 12), 'FR']]);
  set('anjou', [[S, 'FR'], [T(1154), 'EN'], [T(1204, 6), 'FR'], [T(1424), 'EN'], [T(1429, 7), 'FR']]);
  set('poitou vendee limousin', [[S, 'FR'], [T(1154), 'EN'], [T(1224), 'FR'], [T(1360, 5), 'EN'], [T(1372), 'FR']]);
  set('guyenne gascogne', [[S, 'FR'], [T(1154), 'EN'], [T(1453, 7), 'FR']]);
  set('quercy', [[S, 'FR'], [T(1360, 5), 'EN'], [T(1372), 'FR']]);
  set('toulouse', [[S, 'FR']]);
  set('languedoc roussillon', [[S, 'AN'], [T(759), 'FR']]);
  set('provence', [[S, 'FR'], [T(843, 8), 'HR'], [T(1481), 'FR']]);
  set('dauphine', [[S, 'FR'], [T(843, 8), 'HR'], [T(1349), 'FR']]);
  set('lyonnais', [[S, 'FR'], [T(843, 8), 'HR'], [T(1312), 'FR']]);
  set('franche_comte', [[S, 'FR'], [T(843, 8), 'HR'], [T(1384), 'BU'], [T(1493), 'HR']]);
  set('savoyen nizza lothringen elsass', [[S, 'FR'], [T(843, 8), 'HR']]);
  // Niederlande
  set('brabant holland seeland_nl', [[S, 'FR'], [T(843, 8), 'HR'], [T(1430), 'BU'], [T(1482, 3), 'HR']]);
  set('luxemburg', [[S, 'FR'], [T(843, 8), 'HR'], [T(1443), 'BU'], [T(1482, 3), 'HR']]);
  set('luettich', [[S, 'FR'], [T(843, 8), 'HR']]);
  set('friesland', [[S, 'SX'], [T(734), 'FR'], [T(843, 8), 'HR']]);
  // Britische Inseln
  set('wessex suedostengland', [[S, 'EN'], [T(1016), 'WK'], [T(1042), 'EN']]);
  set('cornwall', [[S, 'CH'], [T(838), 'EN']]);
  set('mercia', [[S, 'EN'], [T(878, 5), 'WK'], [T(918), 'EN'], [T(1016), 'WK'], [T(1042), 'EN']]);
  set('ostanglien', [[S, 'EN'], [T(870), 'WK'], [T(917), 'EN'], [T(1016), 'WK'], [T(1042), 'EN']]);
  set('northumbria', [[S, 'EN'], [T(867), 'WK'], [T(954), 'EN'], [T(1016), 'WK'], [T(1042), 'EN']]);
  set('wales', [[S, 'CH'], [T(1283), 'EN']]);
  set('schottland_sued highlands', [[S, 'SC']]);
  set('irland_west', [[S, 'CH']]);
  set('irland_ost', [[S, 'CH'], [T(841), 'WK'], [T(1014, 4), 'CH'], [T(1171), 'EN']]);
  // Deutschland und Alpen
  set('rheinland pfalz hessen franken schwaben thueringen tirol', [[S, 'FR'], [T(843, 8), 'HR']]);
  set('bayern', [[S, 'FR'], [T(843, 8), 'HR']]);
  set('schweiz', [[S, 'FR'], [T(843, 8), 'HR'], [T(1315, 11), 'CH']]);
  set('niedersachsen westfalen', [[S, 'SX'], [T(785), 'FR'], [T(843, 8), 'HR']]);
  set('holstein', [[S, 'SX'], [T(804), 'FR'], [T(843, 8), 'HR']]);
  set('oesterreich', [[S, 'SX'], [T(796), 'FR'], [T(843, 8), 'HR'], [T(907), 'UN'], [T(955, 8), 'HR']]);
  set('steiermark', [[S, 'SX'], [T(788), 'FR'], [T(843, 8), 'HR']]);
  set('sachsen', [[S, 'SX'], [T(968), 'HR']]);
  set('brandenburg', [[S, 'SX'], [T(1157), 'HR']]);
  set('mecklenburg', [[S, 'SX'], [T(1160), 'HR']]);
  set('pommern', [[S, 'SX'], [T(990), 'PL'], [T(1181), 'HR']]);
  set('boehmen maehren', [[S, 'SX'], [T(870), 'CH'], [T(1004), 'HR']]);
  set('schlesien', [[S, 'SX'], [T(990), 'PL'], [T(1335), 'HR']]);
  // Italien
  set('lombardei piemont emilia etrurien ligurien', [[S, 'CH'], [T(774, 6), 'FR'], [T(843, 8), 'HR']]);
  set('istrien', [[S, 'BY'], [T(788), 'FR'], [T(843, 8), 'HR']]);
  set('venetien', [[S, 'BY'], [T(840), 'CH']]);
  set('romagna rom latium umbrien picenum sabiner veji volsker aequer', [[S, 'CH']]);
  set('sardinien korsika', [[S, 'CH']]);
  set('apulien lukanien bruttium messapien grossgriechenland', [[S, 'BY'], [T(1071), 'CH'], [T(1194, 12), 'HR'], [T(1266, 2), 'CH']]);
  set('kampanien samnium', [[S, 'CH'], [T(1194, 12), 'HR'], [T(1266, 2), 'CH']]);
  set('sizilien_ost sizilien_west', [[S, 'BY'], [T(902), 'AN'], [T(1091), 'CH'], [T(1194, 12), 'HR'], [T(1266, 2), 'CH']]);
  // Iberische Halbinsel und Nordafrika
  set('asturien', [[S, 'IB']]);
  set('galicien', [[S, 'AN'], [T(750), 'IB']]);
  set('navarra baskenland', [[S, 'CH'], [T(824), 'IB']]);
  set('leon portugal_nord', [[S, 'AN'], [T(868), 'IB']]);
  set('kastilien_alt', [[S, 'AN'], [T(884), 'IB']]);
  set('katalonien', [[S, 'AN'], [T(801), 'FR'], [T(988), 'IB']]);
  set('aragon', [[S, 'AN'], [T(1118, 12), 'IB']]);
  set('kastilien_neu', [[S, 'AN'], [T(1085, 5), 'IB']]);
  set('portugal_sued', [[S, 'AN'], [T(1147, 10), 'IB']]);
  set('extremadura', [[S, 'AN'], [T(1230), 'IB']]);
  set('balearen', [[S, 'AN'], [T(1229, 12), 'IB']]);
  set('cordoba', [[S, 'AN'], [T(1236, 6), 'IB']]);
  set('valencia', [[S, 'AN'], [T(1238, 9), 'IB']]);
  set('murcia', [[S, 'AN'], [T(1243), 'IB']]);
  set('sevilla', [[S, 'AN'], [T(1248, 11), 'IB']]);
  set('granada', [[S, 'AN'], [T(1492, 1), 'IB']]);
  set('marokko algerien_west numidien africa tripolitanien', [[S, 'AN']]);
  // Skandinavien und Ostsee
  set('jutland seeland_dk schonen goetaland svealand gotland norwegen_sued norwegen_west norrland', [[S, 'WK']]);
  set('finnland', [[S, 'N'], [T(1249), 'WK']]);
  set('karelien', [[S, 'N'], [T(1300), 'RU']]);
  set('estland', [[S, 'N'], [T(1219, 6), 'WK'], [T(1346), 'DO']]);
  set('livland', [[S, 'N'], [T(1237), 'DO']]);
  set('kulm', [[S, 'SX'], [T(990), 'PL'], [T(1231), 'DO'], [T(1466, 10), 'PL']]);
  set('pommerellen', [[S, 'SX'], [T(990), 'PL'], [T(1308, 11), 'DO'], [T(1466, 10), 'PL']]);
  set('preussen', [[S, 'SX'], [T(1283), 'DO']]);
  set('samogitien', [[S, 'N'], [T(1236), 'LI'], [T(1398, 10), 'DO'], [T(1411, 2), 'LI']]);
  set('litauen', [[S, 'N'], [T(1236), 'LI']]);
  // Polen, Rus, Steppe
  set('grosspolen kleinpolen masowien', [[S, 'SX'], [T(966), 'PL']]);
  set('podlachien', [[S, 'SX'], [T(1300), 'LI']]);
  set('galizien', [[S, 'N'], [T(981), 'RU'], [T(1349), 'PL']]);
  set('wolhynien polesien', [[S, 'N'], [T(882), 'RU'], [T(1340), 'LI']]);
  set('polozk minsk', [[S, 'N'], [T(882), 'RU'], [T(1307), 'LI']]);
  set('kiew poltawa podolien tschernigow', [[S, 'N'], [T(882), 'RU'], [T(1240, 12), 'MO'], [T(1362), 'LI']]);
  set('smolensk', [[S, 'N'], [T(882), 'RU'], [T(1404), 'LI']]);
  set('sewerien', [[S, 'N'], [T(882), 'RU'], [T(1240, 12), 'MO'], [T(1370), 'LI']]);
  set('nowgorod pskow russland_nord twer moskau wladimir rjasan', [[S, 'N'], [T(882), 'RU']]);
  set('steppe_west asow don_steppe sarai wolga_mitte kuban', [[S, 'N'], [T(1240), 'MO']]);
  set('krim', [[S, 'BY'], [T(800), 'N'], [T(1240), 'MO']]);
  set('wolgabulgarien', [[S, 'N'], [T(1236), 'MO']]);
  set('budschak', [[S, 'N'], [T(1240), 'MO'], [T(1484, 8), 'OS']]);
  set('walachei', [[S, 'N'], [T(1241), 'MO'], [T(1330), 'CH']]);
  set('moldau', [[S, 'N'], [T(1241), 'MO'], [T(1359), 'CH']]);
  // Ungarn und Balkan
  set('ungarn_west oberungarn ungarn_ost siebenbuergen banat', [[S, 'SX'], [T(895), 'UN']]);
  set('kroatien', [[S, 'CH'], [T(1102), 'UN']]);
  set('dalmatien', [[S, 'BY'], [T(925), 'CH'], [T(1102), 'UN'], [T(1409), 'CH']]);
  set('bosnien', [[S, 'CH'], [T(1463, 6), 'OS']]);
  set('serbien', [[S, 'CH'], [T(1459, 6), 'OS']]);
  set('kosovo', [[S, 'CH'], [T(1455), 'OS']]);
  set('bulgarien_west bulgarien_ost dobrudscha', [[S, 'CH'], [T(1018), 'BY'], [T(1185, 10), 'CH'], [T(1393, 7), 'OS']]);
  set('thrakien_ost rhodopen', [[S, 'BY'], [T(1204, 4), 'CH'], [T(1261, 7), 'BY'], [T(1365), 'OS']]);
  set('konstantinopel', [[S, 'BY'], [T(1204, 4), 'CH'], [T(1261, 7), 'BY'], [T(1453, 5), 'OS']]);
  set('makedonien', [[S, 'BY'], [T(850), 'CH'], [T(1018), 'BY'], [T(1345), 'CH'], [T(1371, 9), 'OS']]);
  set('thessalien', [[S, 'BY'], [T(1393), 'OS']]);
  set('epirus illyrien', [[S, 'BY'], [T(1204, 4), 'CH'], [T(1449), 'OS']]);
  set('attika boiotien mittelgriechenland euboia peloponnes sparta', [[S, 'BY'], [T(1205), 'CH'], [T(1458, 6), 'OS']]);
  set('kykladen nordaegaeis', [[S, 'BY'], [T(1205), 'CH']]);
  set('kreta', [[S, 'BY'], [T(824), 'AN'], [T(961), 'BY'], [T(1205), 'CH']]);
  set('rhodos', [[S, 'BY'], [T(1309), 'CH']]);
  set('zypern', [[S, 'BY'], [T(1191, 5), 'CH']]);
  // Kleinasien
  set('bithynien troas', [[S, 'BY'], [T(1081), 'TU'], [T(1097, 6), 'BY'], [T(1326, 4), 'OS']]);
  set('lydien karien ostaegaeis', [[S, 'BY'], [T(1081), 'TU'], [T(1097, 6), 'BY'], [T(1300), 'TU'], [T(1425), 'OS']]);
  set('lykien pamphylien pisidien phrygien', [[S, 'BY'], [T(1081), 'TU'], [T(1425), 'OS']]);
  set('galatien paphlagonien hatti', [[S, 'BY'], [T(1081), 'TU'], [T(1354), 'OS']]);
  set('lykaonien kappadokien', [[S, 'BY'], [T(1081), 'TU'], [T(1468), 'OS']]);
  set('pontus', [[S, 'BY'], [T(1461, 8), 'OS']]);
  set('kilikien', [[S, 'N'], [T(1080), 'CH'], [T(1375), 'N']]);
  set('armenien kommagene obermesopotamien nordsyrien syrien_kueste hamath damaskus ituraea phoenikien galilaea samaria scharon basan dekapolis mittlerer_euphrat assyrien babylonien medien atropatene elam sumer kaukasien sahara syrische_wueste perm kyrenaika marmarica aegypten_unter', [[S, '-']]);

  const LABELS = [
    [2.4, 47.0, 'FRANKREICH', 'power', 1],
    [10.0, 51.0, 'HEILIGES RÖMISCHES REICH', 'power', 1],
    [-1.6, 52.6, 'ENGLAND', 'power', 1.4],
    [-4.0, 56.9, 'SCHOTTLAND', 'power', 1.8],
    [-4.0, 40.3, 'Iberische Halbinsel', 'region', 1.4],
    [19.5, 47.2, 'UNGARN', 'power', 1.6],
    [19.5, 52.0, 'POLEN', 'power', 1.6],
    [25.0, 54.8, 'LITAUEN', 'power', 2],
    [36.0, 56.0, 'RUS', 'power', 1.2],
    [42.0, 49.5, 'Steppe', 'region', 1.4],
    [24.0, 40.8, 'Balkan', 'region', 1.6],
    [32.0, 39.0, 'Kleinasien', 'region', 1.4],
    [15.0, 62.0, 'Skandinavien', 'region', 1.2],
    [12.5, 42.6, 'Italien', 'region', 1.8],
    [3.0, 34.8, 'Maghreb', 'region', 1.4],
    [17.0, 37.0, 'Mittelmeer', 'sea', 0],
    [34.0, 43.4, 'Schwarzes Meer', 'sea', 0.6],
    [19.5, 56.5, 'Ostsee', 'sea', 1],
    [3.0, 56.0, 'Nordsee', 'sea', 1],
    [-8.0, 46.5, 'Atlantik', 'sea', 0.8],
    [-1.0, 50.2, 'Ärmelkanal', 'sea', 3]
  ];

  const PLACES = [
    ['tours', 0.47, 46.73, 'Tours und Poitiers', 2, ''],
    ['aachen', 6.08, 50.78, 'Aachen', 2, 'Lieblingspfalz Karls des Großen'],
    ['paris', 2.35, 48.86, 'Paris', 1, ''],
    ['rom', 12.48, 41.90, 'Rom', 1, ''],
    ['pavia', 9.16, 45.19, 'Pavia', 3, 'Hauptstadt der Langobarden'],
    ['roncesvalles', -1.32, 43.01, 'Roncesvalles', 3, ''],
    ['verden', 9.23, 52.92, 'Verden', 3, ''],
    ['lindisfarne', -1.80, 55.67, 'Lindisfarne', 2, 'Kloster auf einer Insel'],
    ['verdun', 5.39, 49.16, 'Verdun', 2, ''],
    ['edington', -2.13, 51.27, 'Edington', 3, ''],
    ['rouen', 1.10, 49.44, 'Rouen', 3, ''],
    ['lechfeld', 10.90, 48.30, 'Lechfeld', 2, 'bei Augsburg'],
    ['hastings', 0.49, 50.91, 'Hastings', 1, ''],
    ['stamford', -0.91, 53.99, 'Stamford Bridge', 3, ''],
    ['london', -0.12, 51.51, 'London', 2, ''],
    ['manzikert', 42.53, 39.14, 'Manzikert', 2, ''],
    ['toledo', -4.03, 39.86, 'Toledo', 2, ''],
    ['clermont', 3.08, 45.78, 'Clermont', 3, ''],
    ['legnano', 8.92, 45.60, 'Legnano', 3, ''],
    ['lasnavas', -3.58, 38.28, 'Las Navas de Tolosa', 3, ''],
    ['bouvines', 3.21, 50.58, 'Bouvines', 2, ''],
    ['runnymede', -0.56, 51.44, 'Runnymede', 3, 'Wiese an der Themse'],
    ['liegnitz', 16.16, 51.21, 'Liegnitz', 2, 'heute Legnica'],
    ['peipus', 27.50, 58.60, 'Peipussee', 2, ''],
    ['marchfeld', 16.85, 48.35, 'Marchfeld', 3, 'bei Dürnkrut'],
    ['stirling', -3.94, 56.12, 'Stirling', 2, ''],
    ['bannockburn', -3.92, 56.09, 'Bannockburn', 3, ''],
    ['morgarten', 8.62, 47.11, 'Morgarten', 3, ''],
    ['crecy', 1.93, 50.25, 'Crécy', 2, ''],
    ['kaffa', 35.38, 45.03, 'Kaffa', 3, 'Handelsstadt auf der Krim'],
    ['messina', 15.55, 38.19, 'Messina', 3, ''],
    ['poitiers', 0.34, 46.58, 'Poitiers', 3, ''],
    ['kosovo', 21.10, 42.73, 'Amselfeld (Kosovo Polje)', 2, ''],
    ['tannenberg', 20.09, 53.49, 'Tannenberg (Grunwald)', 2, ''],
    ['marienburg', 19.03, 54.04, 'Marienburg', 3, 'Sitz des Hochmeisters'],
    ['azincourt', 2.14, 50.46, 'Azincourt', 2, ''],
    ['prag', 14.42, 50.09, 'Prag', 2, ''],
    ['konstanz', 9.17, 47.66, 'Konstanz', 3, ''],
    ['orleans', 1.91, 47.90, 'Orléans', 2, ''],
    ['reims', 4.03, 49.26, 'Reims', 3, 'Krönungsstadt der Könige'],
    ['domremy', 5.67, 48.44, 'Domrémy', 3, 'Geburtsort der Jeanne d’Arc'],
    ['castillon', -0.04, 44.86, 'Castillon', 3, ''],
    ['bordeaux', -0.58, 44.84, 'Bordeaux', 3, ''],
    ['konstantinopel', 28.98, 41.01, 'Konstantinopel', 1, ''],
    ['stalbans', -0.34, 51.75, 'St Albans', 3, ''],
    ['nancy', 6.18, 48.69, 'Nancy', 3, ''],
    ['murten', 7.12, 46.93, 'Murten', 3, ''],
    ['bosworth', -1.41, 52.59, 'Bosworth', 3, ''],
    ['granada', -3.60, 37.18, 'Granada', 1, 'mit der Alhambra'],
    ['moskau', 37.62, 55.75, 'Moskau', 2, ''],
    ['kiew', 30.52, 50.45, 'Kiew', 2, '']
  ];

  const ROUTES = {
    roncesvalles: { f: 'FR', pts: [[-0.88, 41.65], [-1.3, 42.3], [-1.64, 42.81], [-1.32, 43.01]] },
    wikinger: { f: 'WK', sea: true, pts: [[5.32, 60.39], [3.0, 59.0], [0.5, 57.5], [-1.0, 56.4], [-1.8, 55.67]] },
    wilhelm: { f: 'FR', sea: true, pts: [[1.63, 50.18], [1.0, 50.5], [0.33, 50.78], [0.49, 50.88]] },
    hardrada: { f: 'WK', sea: true, pts: [[5.32, 60.39], [2.0, 58.5], [0.5, 56.0], [-0.1, 54.3], [-0.6, 53.75], [-0.91, 53.99]] },
    harold: { f: 'EN', pts: [[-0.91, 53.99], [-1.08, 53.96], [-1.5, 52.6], [-0.12, 51.51], [0.49, 50.91]] },
    mongolen: { f: 'MO', pts: [[30.52, 50.45], [27.5, 50.6], [25.3, 50.75], [23.2, 51.2], [21.75, 50.68], [19.94, 50.06], [18.5, 50.6], [17.04, 51.11], [16.16, 51.21]] },
    eduard: { f: 'EN', pts: [[-1.27, 49.59], [-0.37, 49.18], [1.1, 49.44], [2.05, 48.93], [1.9, 49.6], [1.78, 50.12], [1.93, 50.25]] },
    pest: { f: 'MO', sea: true, pts: [[35.38, 45.03], [33.0, 43.3], [29.4, 41.4], [28.98, 41.01], [26.4, 40.2], [24.5, 38.0], [22.0, 36.5], [18.5, 37.0], [15.55, 38.19], [12.0, 39.5], [9.0, 42.0], [5.37, 43.3], [4.83, 45.76], [2.35, 48.86], [1.3, 50.4], [-0.12, 51.51]] },
    heinrich: { f: 'EN', pts: [[0.2, 49.51], [1.0, 49.9], [1.85, 50.0], [3.0, 49.75], [2.5, 50.3], [2.14, 50.46]] },
    jeanne: { f: 'FR', pts: [[5.67, 48.44], [3.0, 47.4], [0.24, 47.17], [1.0, 47.6], [1.91, 47.9], [3.1, 48.3], [4.03, 49.26]] },
    tannenberg: { f: 'PL', pts: [[20.06, 52.4], [20.0, 52.9], [20.15, 53.2], [20.09, 53.49]] },
    tudor: { f: 'EN', pts: [[-5.05, 51.71], [-3.8, 52.1], [-2.75, 52.7], [-2.1, 52.6], [-1.41, 52.59]] }
  };

  const EVENTS = [
    // ===== Frühmittelalter =====
    { id: 'tours732', t: T(732, 10), c: 'frueh', k: 'land', key: true, title: 'Schlacht bei Tours und Poitiers', date: 'Oktober 732',
      at: [0.47, 46.73], z: 5,
      text: 'Arabische und berberische Heere haben in wenigen Jahren fast ganz Spanien erobert. Nun dringt der Statthalter Abd ar-Rahman bis tief ins Frankenreich vor. Zwischen Tours und Poitiers stellt sich ihm der fränkische Hausmeier Karl entgegen. Seine Fußkrieger bilden eine feste Mauer. Abd ar-Rahman fällt, sein Heer zieht ab.',
      sides: [{ f: 'FR', who: 'Franken', lead: 'Karl Martell', force: 'ca. 15 000–20 000' }, { f: 'AN', who: 'Umayyaden (Araber und Berber)', lead: 'Abd ar-Rahman', force: 'ca. 20 000–25 000' }],
      result: 'Karl erhält den Beinamen Martell („der Hammer“).', folge: 'Früher galt die Schlacht als Rettung Europas. Heute sieht man sie eher als einen von vielen Kämpfen; die Araber zogen sich auch aus anderen Gründen zurück.' },
    { id: 'pavia774', t: T(774, 6), c: 'frueh', k: 'belagerung', title: 'Karl erobert das Langobardenreich', date: 'Juni 774',
      at: [9.16, 45.19], z: 5,
      text: 'Karl, der Enkel Karl Martells, ist seit 768 König der Franken. Der Papst bittet ihn um Hilfe gegen die Langobarden in Italien. Karl belagert ihre Hauptstadt Pavia, bis sie sich ergibt, und nennt sich nun „König der Franken und Langobarden“.',
      result: 'Norditalien gehört zum Frankenreich.' },
    { id: 'roncesvalles778', t: T(778, 8), c: 'frueh', k: 'land', title: 'Roncesvalles: Rolands Tod', date: '15. August 778',
      at: [-1.32, 43.01], z: 6, route: 'roncesvalles',
      text: 'Karl zieht nach Spanien, scheitert aber vor Saragossa. Auf dem Rückweg über die Pyrenäen überfallen Basken die Nachhut in einem engen Tal. Dabei fällt der Graf Hruodland.',
      result: 'Ein kleiner Hinterhalt – aber er wird zur großen Sage.', folge: 'Im „Rolandslied“ (um 1100) wird Hruodland zum Helden Roland, der gegen Muslime kämpft und mit seinem Horn um Hilfe ruft. Roland-Statuen stehen bis heute in vielen Städten, etwa in Bremen.' },
    { id: 'sachsen782', t: T(782), c: 'frueh', k: 'brand', key: true, title: 'Die Sachsenkriege', date: '772–804',
      at: [9.23, 52.92], z: 5,
      text: 'Über 30 Jahre kämpft Karl gegen die heidnischen Sachsen. Sie sollen Christen werden und sich unterwerfen. Ihr Anführer Widukind leistet lange Widerstand. Bei Verden an der Aller soll Karl 782 Tausende gefangene Sachsen hinrichten lassen haben. 785 lässt sich Widukind taufen.',
      sides: [{ f: 'FR', who: 'Franken', lead: 'Karl der Große', force: '' }, { f: 'SX', who: 'Sachsen', lead: 'Widukind', force: '' }],
      result: 'Sachsen wird Teil des Frankenreichs und christlich.' },
    { id: 'lindisfarne793', t: T(793, 6), c: 'frueh', k: 'brand', key: true, title: 'Die Wikinger kommen', date: '8. Juni 793',
      at: [-1.8, 55.67], z: 5, route: 'wikinger',
      text: 'Seeleute aus Skandinavien überfallen das reiche Kloster Lindisfarne an der Küste Englands, töten Mönche und rauben die Schätze. Mit schnellen Langschiffen, die auch Flüsse hinauffahren können, plündern Wikinger von nun an die Küsten Europas. Andere handeln, siedeln und gründen Reiche – von Island bis Kiew.',
      sides: [{ f: 'WK', who: 'Wikinger', lead: '', force: 'einige Langschiffe' }],
      result: 'Für fast 300 Jahre beginnt die Wikingerzeit.' },
    { id: 'kaiser800', t: T(800, 12), c: 'frueh', k: 'politik', key: true, title: 'Karl der Große wird Kaiser', date: '25. Dezember 800',
      at: [12.48, 41.9], z: 4,
      text: 'Am Weihnachtstag krönt Papst Leo III. Karl in Rom zum Kaiser. Karls Reich reicht nach Kriegen gegen Langobarden, Sachsen, Bayern und Awaren von der Nordsee bis nach Italien und von den Pyrenäen bis zur Elbe. Er regiert oft von seiner Pfalz in Aachen aus.',
      result: 'Im Westen gibt es zum ersten Mal seit 476 wieder einen Kaiser.', folge: 'Karl gilt als „Vater Europas“. Der Karlspreis der Stadt Aachen erinnert daran.' },
    { id: 'verdun843', t: T(843, 8), c: 'frueh', k: 'vertrag', key: true, title: 'Vertrag von Verdun', date: 'August 843',
      at: [5.39, 49.16], z: 4,
      text: 'Nach dem Tod Ludwigs des Frommen, Karls Sohn, kämpfen seine drei Söhne um das Erbe. Im Vertrag von Verdun teilen sie das Reich: Karl der Kahle erhält den Westen, Ludwig der Deutsche den Osten, Lothar die Mitte mit Italien und den Kaisertitel.',
      result: 'Das Frankenreich wird geteilt.', folge: 'Aus dem Westreich wird Frankreich, aus dem Ostreich Deutschland. Um das Mittelreich (Lothringen, Elsass) streiten beide noch tausend Jahre.' },
    { id: 'edington878', t: T(878, 5), c: 'frueh', k: 'land', title: 'Alfred der Große besiegt die Dänen', date: 'Mai 878',
      at: [-2.13, 51.27], z: 5,
      text: 'Ein großes Wikingerheer hat fast alle angelsächsischen Königreiche erobert. König Alfred von Wessex muss sich in den Sümpfen verstecken. Dann sammelt er ein Heer und siegt bei Edington. Der dänische Anführer Guthrum lässt sich taufen.',
      sides: [{ f: 'EN', who: 'Wessex', lead: 'Alfred der Große', force: '' }, { f: 'WK', who: 'Dänen', lead: 'Guthrum', force: '' }],
      result: 'England wird geteilt: Im Nordosten gilt dänisches Recht (Danelag).', folge: 'Alfreds Nachfolger erobern den Danelag zurück und schaffen das Königreich England.' },
    { id: 'paris885', t: T(885, 11), c: 'frueh', k: 'belagerung', title: 'Wikinger belagern Paris', date: '885–886',
      at: [2.35, 48.86], z: 6,
      text: 'Hunderte Wikingerschiffe fahren die Seine hinauf und belagern Paris fast ein Jahr lang. Graf Odo verteidigt die Insel-Stadt. Der Kaiser kauft die Wikinger schließlich mit Silber frei.',
      result: 'Odo wird später König der Westfranken.' },
    { id: 'normandie911', t: T(911), c: 'frueh', k: 'vertrag', title: 'Die Normandie entsteht', date: '911',
      at: [1.1, 49.44], z: 5,
      text: 'König Karl der Einfältige schließt einen Vertrag mit dem Wikingerführer Rollo: Er bekommt das Land an der Seinemündung, wenn er es gegen andere Wikinger verteidigt und Christ wird. Das Land der „Nordmänner“ heißt bald Normandie.',
      result: 'Aus Wikingern werden französisch sprechende Normannen.' },
    { id: 'lechfeld955', t: T(955, 8), c: 'frueh', k: 'land', key: true, title: 'Schlacht auf dem Lechfeld', date: '10. August 955',
      at: [10.9, 48.3], z: 5,
      text: 'Seit Jahrzehnten unternehmen die Ungarn, ein Reitervolk aus dem Osten, Raubzüge bis nach Frankreich und Italien. Als sie Augsburg belagern, stellt sich ihnen König Otto I. mit einem Heer aus allen Stämmen des Reiches. Die gepanzerten Reiter siegen.',
      sides: [{ f: 'HR', who: 'Ostfranken', lead: 'Otto I.', force: 'ca. 8000 Panzerreiter' }, { f: 'UN', who: 'Ungarn (Magyaren)', lead: 'Bulcsú, Lél', force: 'ca. 10 000–20 000 Reiter' }],
      result: 'Die Ungarnzüge hören auf. Die Ungarn werden sesshaft und Christen.', folge: 'Im Jahr 1000 wird Stephan der erste König von Ungarn.' },
    { id: 'otto962', t: T(962, 2), c: 'frueh', k: 'politik', title: 'Otto der Große wird Kaiser', date: '2. Februar 962',
      at: [12.48, 41.9], z: 4,
      text: 'Der Papst krönt Otto I. in Rom zum Kaiser. Von nun an sind die Könige des Ostreichs zugleich Kaiser.',
      result: 'Das Heilige Römische Reich beginnt (der Name entstand erst später).', folge: 'Es bestand bis 1806.' },
    // ===== Hochmittelalter =====
    { id: 'hastings1066', t: T(1066, 10), c: 'hoch', k: 'land', key: true, title: 'Schlacht bei Hastings', date: '14. Oktober 1066',
      at: [0.49, 50.91], z: 5, route: ['hardrada', 'harold', 'wilhelm'],
      text: 'Drei Männer wollen König von England werden. Harold Godwinson wird gekrönt. Im September landet der Norweger Harald Hardrada im Norden; Harold besiegt ihn bei Stamford Bridge. Drei Tage später landet Herzog Wilhelm von der Normandie im Süden. Harold eilt zurück. Bei Hastings kämpfen seine Krieger hinter einer Schildwand, bis Harold fällt.',
      sides: [{ f: 'FR', who: 'Normannen', lead: 'Wilhelm der Eroberer', force: 'ca. 7000–8000' }, { f: 'EN', who: 'Angelsachsen', lead: 'König Harold II.', force: 'ca. 7000–8000' }],
      result: 'Wilhelm wird König von England.', folge: 'Der normannische Adel übernimmt das Land, die Sprache mischt sich: Viele englische Wörter stammen aus dem Französischen. Der Teppich von Bayeux erzählt die Geschichte wie ein 70 Meter langer Comic.' },
    { id: 'manzikert1071', t: T(1071, 8), c: 'hoch', k: 'land', title: 'Schlacht bei Manzikert', date: '26. August 1071',
      at: [42.53, 39.14], z: 4,
      text: 'Die Seldschuken, ein türkisches Volk, besiegen das Heer von Byzanz. Kaiser Romanos IV. gerät in Gefangenschaft. Danach strömen türkische Krieger nach Kleinasien.',
      sides: [{ f: 'TU', who: 'Seldschuken', lead: 'Sultan Alp Arslan', force: 'ca. 20 000–30 000' }, { f: 'BY', who: 'Byzanz', lead: 'Kaiser Romanos IV.', force: 'ca. 40 000' }],
      result: 'Byzanz verliert den größten Teil Kleinasiens.', folge: 'Die Hilferufe aus Byzanz führen 1095 zum Ersten Kreuzzug (siehe Epoche „Die Kreuzzüge“).' },
    { id: 'toledo1085', t: T(1085, 5), c: 'hoch', k: 'belagerung', title: 'Reconquista: Toledo wird christlich', date: 'Mai 1085',
      at: [-4.03, 39.86], z: 5,
      text: 'In Spanien erobern die christlichen Königreiche des Nordens Schritt für Schritt das Land von den Muslimen zurück. Diese „Reconquista“ dauert Jahrhunderte. 1085 nimmt König Alfons VI. von Kastilien die alte Hauptstadt Toledo ein. Der berühmteste Ritter dieser Zeit ist Rodrigo Díaz, genannt El Cid, der für Christen und Muslime kämpft und 1094 Valencia erobert.',
      result: 'Kastilien wird zur Vormacht in Spanien.' },
    { id: 'legnano1176', t: T(1176, 5), c: 'hoch', k: 'land', title: 'Schlacht bei Legnano', date: '29. Mai 1176',
      at: [8.92, 45.6], z: 5,
      text: 'Kaiser Friedrich I. Barbarossa will die reichen Städte Norditaliens beherrschen. Mailand und seine Verbündeten (der Lombardenbund) wehren sich. Bei Legnano besiegen ihre Fußtruppen das kaiserliche Ritterheer.',
      sides: [{ f: 'CH', who: 'Lombardenbund', lead: 'Mailand und Verbündete', force: 'ca. 15 000' }, { f: 'HR', who: 'Kaiser', lead: 'Friedrich I. Barbarossa', force: 'ca. 3000–4000 Reiter' }],
      result: 'Barbarossa muss den Städten weitgehende Freiheiten lassen.' },
    { id: 'lasnavas1212', t: T(1212, 7), c: 'hoch', k: 'land', title: 'Las Navas de Tolosa', date: '16. Juli 1212',
      at: [-3.58, 38.28], z: 5,
      text: 'Die Könige von Kastilien, Aragón und Navarra verbünden sich und schlagen das Heer der Almohaden aus Nordafrika entscheidend.',
      sides: [{ f: 'IB', who: 'Christliche Königreiche', lead: 'Alfons VIII. von Kastilien', force: 'ca. 12 000–14 000' }, { f: 'AN', who: 'Almohaden', lead: 'Muhammad an-Nasir', force: 'ca. 22 000–30 000' }],
      result: 'Bis 1248 fallen Córdoba, Valencia und Sevilla. Nur Granada bleibt muslimisch.' },
    { id: 'bouvines1214', t: T(1214, 7), c: 'hoch', k: 'land', key: true, title: 'Schlacht bei Bouvines', date: '27. Juli 1214',
      at: [3.21, 50.58], z: 6,
      text: 'Der englische König Johann Ohneland hat die Normandie an Frankreich verloren und will sie zurück. Er verbündet sich mit dem deutschen Kaiser Otto IV. und dem Grafen von Flandern. Bei Bouvines besiegt König Philipp II. August von Frankreich das Bündnis.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Philipp II. August', force: 'ca. 7000' }, { f: 'HR', who: 'Kaiser und Verbündete', lead: 'Otto IV., Ferrand von Flandern', force: 'ca. 9000' }],
      result: 'Frankreich wird zur führenden Macht. Otto verliert die Kaiserkrone an Friedrich II.' },
    { id: 'magnacarta1215', t: T(1215, 6), c: 'hoch', k: 'vertrag', key: true, title: 'Die Magna Carta', date: '15. Juni 1215',
      at: [-0.56, 51.44], z: 6,
      text: 'Nach der Niederlage von Bouvines lehnen sich Englands Barone gegen König Johann auf. Auf der Wiese von Runnymede an der Themse muss er die „Große Urkunde“ besiegeln: Auch der König steht unter dem Recht. Kein freier Mann darf ohne Gerichtsurteil eingesperrt werden.',
      result: 'Die Macht des Königs wird begrenzt.', folge: 'Die Magna Carta gilt als ein Anfang von Rechtsstaat und Parlament. Einige Sätze gelten in England bis heute.' },
    { id: 'liegnitz1241', t: T(1241, 4), c: 'hoch', k: 'land', key: true, title: 'Der Mongolensturm: Liegnitz', date: '9. April 1241',
      at: [16.16, 51.21], z: 4, route: 'mongolen',
      text: 'Die Mongolen, Nachfolger Dschingis Khans, haben die Rus erobert und Kiew zerstört (1240). Ein Heer unter Batu Khan dringt nach Polen und Ungarn vor. Bei Liegnitz in Schlesien besiegen sie ein Heer aus polnischen und deutschen Rittern; zwei Tage später vernichten sie bei Mohi das ungarische Heer.',
      sides: [{ f: 'MO', who: 'Mongolen', lead: 'Baidar, Kadan (unter Batu Khan)', force: 'ca. 8000–20 000 Reiter' }, { f: 'PL', who: 'Polen, Deutsche, Ordensritter', lead: 'Herzog Heinrich II. von Schlesien', force: 'ca. 8000' }],
      result: 'Mitteleuropa zittert, doch 1242 ziehen die Mongolen ab: Ihr Großkhan ist gestorben.', folge: 'Die Rus bleiben 240 Jahre unter der Herrschaft der Goldenen Horde.' },
    { id: 'peipus1242', t: T(1242, 4), c: 'hoch', k: 'land', title: 'Schlacht auf dem Peipussee', date: '5. April 1242',
      at: [27.5, 58.6], z: 5,
      text: 'Ritter des Deutschen Ordens wollen das Gebiet von Nowgorod erobern. Fürst Alexander Newski schlägt sie in der Nähe des zugefrorenen Peipussees.',
      sides: [{ f: 'RU', who: 'Nowgorod', lead: 'Alexander Newski', force: 'ca. 4000–5000' }, { f: 'DO', who: 'Livländischer Orden und Esten', lead: '', force: 'ca. 2000–2600' }],
      result: 'Die Grenze zwischen Orden und Rus bleibt bestehen.', folge: 'In Russland wird Alexander Newski bis heute als Nationalheld verehrt.' },
    { id: 'marchfeld1278', t: T(1278, 8), c: 'hoch', k: 'land', title: 'Schlacht auf dem Marchfeld', date: '26. August 1278',
      at: [16.85, 48.35], z: 6,
      text: 'Rudolf von Habsburg ist 1273 zum deutschen König gewählt worden. Der mächtige König Ottokar II. von Böhmen erkennt ihn nicht an. Auf dem Marchfeld östlich von Wien siegt Rudolf; Ottokar fällt.',
      sides: [{ f: 'HR', who: 'Rudolf von Habsburg und Ungarn', lead: 'Rudolf I.', force: '' }, { f: 'CH', who: 'Böhmen', lead: 'Ottokar II.', force: '' }],
      result: 'Die Habsburger erhalten Österreich.', folge: 'Die Habsburger regierten Österreich bis 1918.' },
    { id: 'stirling1297', t: T(1297, 9), c: 'hoch', k: 'land', title: 'William Wallace bei Stirling Bridge', date: '11. September 1297',
      at: [-3.94, 56.12], z: 6,
      text: 'König Eduard I. von England hat Schottland erobert. Der Ritter William Wallace führt einen Aufstand an. Als das englische Heer über die schmale Brücke bei Stirling marschiert, greifen die Schotten an und siegen.',
      sides: [{ f: 'SC', who: 'Schotten', lead: 'William Wallace, Andrew Moray', force: 'ca. 6000' }, { f: 'EN', who: 'England', lead: 'Earl of Surrey', force: 'ca. 9000' }],
      result: 'Wallace wird 1305 gefangen und hingerichtet, doch der Kampf geht weiter.' },
    // ===== Spätmittelalter =====
    { id: 'bannockburn1314', t: T(1314, 6), c: 'hundert', k: 'land', title: 'Schlacht von Bannockburn', date: '24. Juni 1314',
      at: [-3.92, 56.09], z: 6,
      text: 'Robert the Bruce, König der Schotten, stellt sich dem viel größeren Heer Eduards II. Die schottischen Speerträger in dichten Igelformationen schlagen die englischen Ritter.',
      sides: [{ f: 'SC', who: 'Schotten', lead: 'Robert the Bruce', force: 'ca. 7000' }, { f: 'EN', who: 'England', lead: 'Eduard II.', force: 'ca. 15 000–20 000' }],
      result: 'Schottland bleibt unabhängig.' },
    { id: 'morgarten1315', t: T(1315, 11), c: 'hundert', k: 'land', title: 'Morgarten: Die Eidgenossen', date: '15. November 1315',
      at: [8.62, 47.11], z: 6,
      text: '1291 haben sich die Talschaften Uri, Schwyz und Unterwalden verbündet. Als ein habsburgisches Ritterheer nach Schwyz zieht, lauern ihm Bauern am Ägerisee auf und schlagen es mit Hellebarden und Steinen.',
      sides: [{ f: 'CH', who: 'Eidgenossen', lead: '', force: 'ca. 1500' }, { f: 'HR', who: 'Habsburger', lead: 'Herzog Leopold I.', force: 'ca. 3000–9000' }],
      result: 'Bauern besiegen Ritter. Die Eidgenossenschaft wächst.', folge: 'Aus ihr entsteht die Schweiz.' },
    { id: 'crecy1346', t: T(1346, 8), c: 'hundert', k: 'land', key: true, title: 'Der Hundertjährige Krieg: Crécy', date: '26. August 1346',
      at: [1.93, 50.25], z: 5, route: 'eduard',
      text: 'Der englische König Eduard III. beansprucht die französische Krone, denn seine Mutter war eine französische Prinzessin. So beginnt 1337 der Hundertjährige Krieg. Bei Crécy schießen die englischen Bogenschützen mit dem Langbogen einen Pfeilregen auf die französischen Ritter, die immer wieder angreifen.',
      sides: [{ f: 'EN', who: 'England', lead: 'Eduard III., der Schwarze Prinz', force: 'ca. 12 000, davon viele Bogenschützen' }, { f: 'FR', who: 'Frankreich', lead: 'Philipp VI.', force: 'ca. 25 000–30 000' }],
      result: 'Eine schwere Niederlage der französischen Ritter.', folge: 'Danach erobert Eduard Calais, das bis 1558 englisch bleibt.' },
    { id: 'pest1347', t: T(1347, 10), c: 'hundert', k: 'seuche', key: true, title: 'Der Schwarze Tod', date: '1347–1351',
      at: [15.55, 38.19], z: 1.3, route: 'pest',
      text: 'Auf Handelsschiffen aus Kaffa am Schwarzen Meer kommt die Pest nach Messina auf Sizilien. Ratten und Flöhe übertragen sie. In vier Jahren breitet sie sich über ganz Europa aus. Ein Drittel bis die Hälfte der Menschen stirbt. Viele suchen Schuldige: In zahlreichen Städten werden Juden verfolgt und ermordet.',
      result: 'Europa verliert etwa 25 Millionen Menschen.', folge: 'Weil Arbeitskräfte fehlen, steigen die Löhne der Überlebenden. Das Wort „Quarantäne“ kommt von den 40 Tagen, die Schiffe in Venedig warten mussten.' },
    { id: 'poitiers1356', t: T(1356, 9), c: 'hundert', k: 'land', title: 'Schlacht bei Poitiers', date: '19. September 1356',
      at: [0.34, 46.58], z: 6,
      text: 'Eduard, der „Schwarze Prinz“, Sohn des englischen Königs, plündert Frankreich. Bei Poitiers siegt er erneut und nimmt sogar den französischen König Johann II. gefangen.',
      sides: [{ f: 'EN', who: 'England', lead: 'der Schwarze Prinz', force: 'ca. 6000–8000' }, { f: 'FR', who: 'Frankreich', lead: 'Johann II.', force: 'ca. 14 000–16 000' }],
      result: 'Im Frieden von Brétigny (1360) erhält England ein Drittel Frankreichs.' },
    { id: 'kosovo1389', t: T(1389, 6), c: 'hundert', k: 'land', key: true, title: 'Schlacht auf dem Amselfeld', date: '15. Juni 1389',
      at: [21.1, 42.73], z: 5,
      text: 'Die Osmanen, ein türkisches Fürstentum aus Kleinasien, sind seit 1354 auf den Balkan vorgedrungen. Auf dem Amselfeld (Kosovo Polje) kämpfen sie gegen die Serben und ihre Verbündeten. Beide Anführer sterben: Fürst Lazar und Sultan Murad I.',
      sides: [{ f: 'OS', who: 'Osmanen', lead: 'Sultan Murad I., Bayezid', force: 'ca. 25 000–30 000' }, { f: 'CH', who: 'Serben und Verbündete', lead: 'Fürst Lazar', force: 'ca. 15 000–20 000' }],
      result: 'Serbien muss den Osmanen Tribut zahlen.', folge: 'Die Schlacht ist bis heute ein wichtiger Teil der serbischen Erinnerung.' },
    { id: 'tannenberg1410', t: T(1410, 7), c: 'hundert', k: 'land', key: true, title: 'Schlacht bei Tannenberg', date: '15. Juli 1410',
      at: [20.09, 53.49], z: 5, route: 'tannenberg',
      text: 'Seit 1386 sind Polen und Litauen durch die Heirat von Königin Jadwiga mit dem Großfürsten Jogaila verbunden. Ihr gemeinsames Heer stellt den Deutschen Orden bei Tannenberg (polnisch Grunwald). Hochmeister Ulrich von Jungingen und viele Ritter fallen.',
      sides: [{ f: 'PL', who: 'Polen und Litauen', lead: 'König Władysław II. Jagiełło, Großfürst Vytautas', force: 'ca. 30 000' }, { f: 'DO', who: 'Deutscher Orden und Gäste', lead: 'Ulrich von Jungingen', force: 'ca. 20 000' }],
      result: 'Die Macht des Deutschen Ordens ist gebrochen.', folge: 'Eine der größten Ritterschlachten des Mittelalters. 1466 verliert der Orden Westpreußen an Polen.' },
    { id: 'azincourt1415', t: T(1415, 10), c: 'hundert', k: 'land', key: true, title: 'Schlacht bei Azincourt', date: '25. Oktober 1415',
      at: [2.14, 50.46], z: 6, route: 'heinrich',
      text: 'Frankreich ist in einem Bürgerkrieg zerrissen. König Heinrich V. von England landet in der Normandie. Sein kleines, krankes Heer wird bei Azincourt von einem viel größeren französischen Heer gestellt. Auf dem schlammigen Acker bleiben die schwer gepanzerten Ritter stecken; die Bogenschützen treffen sie zu Tausenden.',
      sides: [{ f: 'EN', who: 'England', lead: 'Heinrich V.', force: 'ca. 6000–9000, meist Bogenschützen' }, { f: 'FR', who: 'Frankreich', lead: 'Charles d’Albret', force: 'ca. 12 000–15 000 (früher bis 36 000 angegeben)' }],
      result: 'Heinrich erobert die Normandie und wird 1420 Erbe der französischen Krone.' },
    { id: 'hussiten1420', t: T(1420, 7), c: 'hundert', k: 'aufstand', title: 'Die Hussitenkriege', date: '1419–1434',
      at: [14.42, 50.09], z: 5,
      text: 'Der Prager Prediger Jan Hus kritisiert die Kirche. 1415 wird er auf dem Konzil von Konstanz als Ketzer verbrannt, obwohl man ihm freies Geleit versprochen hatte. In Böhmen erheben sich seine Anhänger, die Hussiten. Ihr Feldherr Jan Žižka verteidigt Prag mit Bauern und Wagenburgen gegen die Kreuzzugsheere des Kaisers.',
      sides: [{ f: 'CH', who: 'Hussiten', lead: 'Jan Žižka, Prokop der Große', force: '' }, { f: 'HR', who: 'Kreuzzugsheere', lead: 'König Sigismund', force: '' }],
      result: 'Fünf Kreuzzüge scheitern; 1436 einigt man sich.', folge: 'Hundert Jahre vor Luther war Hus ein Vorläufer der Reformation.' },
    { id: 'orleans1429', t: T(1429, 5), c: 'hundert', k: 'belagerung', key: true, title: 'Jeanne d’Arc befreit Orléans', date: '8. Mai 1429',
      at: [1.91, 47.9], z: 5, route: 'jeanne',
      text: 'Die Engländer und ihre Verbündeten, die Burgunder, beherrschen den Norden Frankreichs und belagern Orléans. Ein Bauernmädchen aus Domrémy, Jeanne d’Arc, sagt, Stimmen von Heiligen hätten sie geschickt. Sie überzeugt den Thronfolger Karl, ihr Truppen zu geben. In Rüstung und mit Banner reißt sie die Soldaten mit: Orléans wird befreit.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Jeanne d’Arc, der Bastard von Orléans', force: 'ca. 6000–7000' }, { f: 'EN', who: 'England', lead: 'Earl of Suffolk, John Talbot', force: 'ca. 5000' }],
      result: 'Im Juli 1429 wird Karl VII. in Reims gekrönt.' },
    { id: 'jeanne1431', t: T(1431, 5), c: 'hundert', k: 'brand', title: 'Jeanne d’Arc wird verbrannt', date: '30. Mai 1431',
      at: [1.1, 49.44], z: 6,
      text: 'Burgundische Soldaten nehmen Jeanne gefangen und verkaufen sie an die Engländer. In Rouen wird ihr der Prozess gemacht. Sie wird als Ketzerin und Hexe verurteilt und mit 19 Jahren verbrannt.',
      result: 'Ihr Tod macht sie zur Märtyrerin.', folge: '1456 wird das Urteil aufgehoben, 1920 wird sie heiliggesprochen. Sie ist eine Nationalheldin Frankreichs.' },
    { id: 'konstantinopel1453', t: T(1453, 5), c: 'hundert', k: 'belagerung', key: true, title: 'Der Fall Konstantinopels', date: '29. Mai 1453',
      at: [28.98, 41.01], z: 6,
      text: 'Von Byzanz ist nur noch die Hauptstadt übrig. Sultan Mehmed II. belagert sie mit einem riesigen Heer und gewaltigen Kanonen. Seine Schiffe lässt er über Land in das Goldene Horn ziehen. Nach 53 Tagen stürmen die Osmanen die Mauern. Der letzte Kaiser Konstantin XI. fällt im Kampf.',
      sides: [{ f: 'OS', who: 'Osmanen', lead: 'Sultan Mehmed II.', force: 'ca. 80 000, riesige Kanonen' }, { f: 'BY', who: 'Byzanz und Venezianer, Genuesen', lead: 'Konstantin XI., Giovanni Giustiniani', force: 'ca. 7000–8000' }],
      result: 'Das Byzantinische Reich endet. Konstantinopel (Istanbul) wird osmanische Hauptstadt.', folge: 'Viele Gelehrte fliehen mit griechischen Büchern nach Italien. Oft gilt 1453 als Ende des Mittelalters.' },
    { id: 'castillon1453', t: T(1453, 7), c: 'hundert', k: 'land', key: true, title: 'Castillon: Ende des Hundertjährigen Krieges', date: '17. Juli 1453',
      at: [-0.04, 44.86], z: 6,
      text: 'Karl VII. hat ein stehendes Heer und starke Kanonen aufgebaut und erobert die Normandie (1450) und Bordeaux. Bei Castillon zerschlagen die französischen Kanonen den letzten englischen Angriff; der alte Feldherr John Talbot fällt.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Jean Bureau', force: 'ca. 7000–10 000, 300 Kanonen' }, { f: 'EN', who: 'England', lead: 'John Talbot', force: 'ca. 6000–10 000' }],
      result: 'England verliert alles in Frankreich außer Calais.', folge: 'Kanonen machen Ritterrüstungen und Burgmauern nutzlos.' },
    // ===== Ende des Mittelalters =====
    { id: 'stalbans1455', t: T(1455, 5), c: 'ende', k: 'land', title: 'Die Rosenkriege beginnen', date: '22. Mai 1455',
      at: [-0.34, 51.75], z: 6,
      text: 'Nach der Niederlage in Frankreich kämpfen in England zwei Zweige der Königsfamilie um die Krone: das Haus Lancaster (rote Rose) und das Haus York (weiße Rose). Die erste Schlacht findet in St Albans statt. 30 Jahre lang wechseln die Könige.',
      sides: [{ f: 'EN', who: 'Haus York', lead: 'Richard von York', force: '' }, { f: 'EN', who: 'Haus Lancaster', lead: 'Heinrich VI.', force: '' }],
      result: 'Ein langer Bürgerkrieg beginnt.' },
    { id: 'nancy1477', t: T(1477, 1), c: 'ende', k: 'land', key: true, title: 'Karl der Kühne fällt bei Nancy', date: '5. Januar 1477',
      at: [6.18, 48.69], z: 5,
      text: 'Herzog Karl der Kühne von Burgund herrscht über reiche Länder von Holland bis Burgund und will ein eigenes Königreich. Doch die Eidgenossen schlagen ihn bei Grandson und Murten (1476). Bei Nancy fällt Karl im Kampf gegen Eidgenossen und Lothringer.',
      sides: [{ f: 'CH', who: 'Eidgenossen und Lothringen', lead: 'Herzog René II.', force: 'ca. 20 000' }, { f: 'BU', who: 'Burgund', lead: 'Karl der Kühne', force: 'ca. 10 000' }],
      result: 'Burgund zerfällt. Frankreich nimmt das Herzogtum Burgund.', folge: 'Karls Tochter Maria heiratet Maximilian von Habsburg; so kommen die reichen Niederlande an die Habsburger.' },
    { id: 'bosworth1485', t: T(1485, 8), c: 'ende', k: 'land', title: 'Schlacht bei Bosworth', date: '22. August 1485',
      at: [-1.41, 52.59], z: 6, route: 'tudor',
      text: 'Heinrich Tudor landet aus dem Exil in Wales und besiegt König Richard III., der im Kampf fällt. Heinrich wird König und heiratet Elisabeth von York.',
      sides: [{ f: 'EN', who: 'Lancaster (Tudor)', lead: 'Heinrich Tudor', force: 'ca. 5000' }, { f: 'EN', who: 'York', lead: 'Richard III.', force: 'ca. 10 000' }],
      result: 'Die Rosenkriege enden, die Tudor-Dynastie beginnt.', folge: 'Das Skelett Richards III. wurde 2012 unter einem Parkplatz in Leicester gefunden.' },
    { id: 'granada1492', t: T(1492, 1), c: 'ende', k: 'belagerung', key: true, title: 'Fall von Granada', date: '2. Januar 1492',
      at: [-3.6, 37.18], z: 6,
      text: 'Isabella von Kastilien und Ferdinand von Aragón haben durch ihre Heirat Spanien vereint. Nach zehn Jahren Krieg ergibt sich der letzte muslimische Herrscher Boabdil und übergibt die Alhambra.',
      sides: [{ f: 'IB', who: 'Kastilien und Aragón', lead: 'Isabella und Ferdinand', force: '' }, { f: 'AN', who: 'Emirat Granada', lead: 'Boabdil (Muhammad XII.)', force: '' }],
      result: 'Die Reconquista ist nach fast 800 Jahren beendet.', folge: 'Im selben Jahr werden die Juden aus Spanien vertrieben – und Kolumbus segelt nach Westen (siehe Epoche „Entdecker der Welt“).' }
  ];

  const RULERS = [
    ['Franken und Frankreich', 'Karl Martell', 718, 741, 'FR', 'Hausmeier der Franken'],
    ['Franken und Frankreich', 'Karl der Große', 768, 814, 'FR', 'König, ab 800 Kaiser'],
    ['Franken und Frankreich', 'Ludwig der Fromme', 814, 840, 'FR', 'Kaiser'],
    ['Franken und Frankreich', 'Philipp II. August', 1180, 1223, 'FR', 'König von Frankreich'],
    ['Franken und Frankreich', 'Philipp VI.', 1328, 1350, 'FR', 'König von Frankreich'],
    ['Franken und Frankreich', 'Johann II.', 1350, 1364, 'FR', 'König, bei Poitiers gefangen'],
    ['Franken und Frankreich', 'Jeanne d’Arc', 1429, 1431, 'FR', 'Heerführerin, die „Jungfrau von Orléans“'],
    ['Franken und Frankreich', 'Karl VII.', 1422, 1461, 'FR', 'König von Frankreich'],
    ['Franken und Frankreich', 'Karl der Kühne', 1467, 1477, 'BU', 'Herzog von Burgund'],
    ['Heiliges Römisches Reich', 'Otto I. der Große', 936, 973, 'HR', 'König, ab 962 Kaiser'],
    ['Heiliges Römisches Reich', 'Friedrich I. Barbarossa', 1152, 1190, 'HR', 'Kaiser'],
    ['Heiliges Römisches Reich', 'Rudolf I. von Habsburg', 1273, 1291, 'HR', 'König'],
    ['Heiliges Römisches Reich', 'Sigismund', 1410, 1437, 'HR', 'König, ab 1433 Kaiser'],
    ['Heiliges Römisches Reich', 'Jan Hus', 1400, 1415, 'CH', 'Prediger in Prag'],
    ['Britische Inseln', 'Alfred der Große', 871, 899, 'EN', 'König von Wessex'],
    ['Britische Inseln', 'Knut der Große', 1016, 1035, 'WK', 'König von England, Dänemark und Norwegen'],
    ['Britische Inseln', 'Wilhelm der Eroberer', 1066, 1087, 'EN', 'König von England, Herzog der Normandie'],
    ['Britische Inseln', 'Johann Ohneland', 1199, 1216, 'EN', 'König, Magna Carta'],
    ['Britische Inseln', 'William Wallace', 1297, 1305, 'SC', 'schottischer Freiheitskämpfer'],
    ['Britische Inseln', 'Robert the Bruce', 1306, 1329, 'SC', 'König der Schotten'],
    ['Britische Inseln', 'Eduard III.', 1327, 1377, 'EN', 'König, beginnt den Hundertjährigen Krieg'],
    ['Britische Inseln', 'Heinrich V.', 1413, 1422, 'EN', 'König, Sieger von Azincourt'],
    ['Britische Inseln', 'Heinrich VII. Tudor', 1485, 1509, 'EN', 'König'],
    ['Norden und Osten', 'Alexander Newski', 1236, 1263, 'RU', 'Fürst von Nowgorod'],
    ['Norden und Osten', 'Dschingis Khan', 1206, 1227, 'MO', 'Gründer des Mongolenreichs'],
    ['Norden und Osten', 'Batu Khan', 1227, 1255, 'MO', 'Gründer der Goldenen Horde'],
    ['Norden und Osten', 'Władysław II. Jagiełło', 1386, 1434, 'PL', 'König von Polen'],
    ['Norden und Osten', 'Vytautas', 1392, 1430, 'LI', 'Großfürst von Litauen'],
    ['Norden und Osten', 'Ulrich von Jungingen', 1407, 1410, 'DO', 'Hochmeister des Deutschen Ordens'],
    ['Norden und Osten', 'Iwan III.', 1462, 1505, 'RU', 'Großfürst von Moskau'],
    ['Süden und Osten', 'El Cid', 1081, 1099, 'IB', 'Ritter in Spanien'],
    ['Süden und Osten', 'Murad I.', 1362, 1389, 'OS', 'Sultan der Osmanen'],
    ['Süden und Osten', 'Mehmed II.', 1451, 1481, 'OS', 'Sultan, erobert Konstantinopel'],
    ['Süden und Osten', 'Konstantin XI.', 1449, 1453, 'BY', 'letzter Kaiser von Byzanz'],
    ['Süden und Osten', 'Isabella I.', 1474, 1504, 'IB', 'Königin von Kastilien'],
    ['Süden und Osten', 'Ferdinand II.', 1479, 1516, 'IB', 'König von Aragón'],
    ['Süden und Osten', 'Boabdil', 1482, 1492, 'AN', 'letzter Emir von Granada']
  ];
  const RULER_GROUPS = [['Franken und Frankreich', 'FR'], ['Heiliges Römisches Reich', 'HR'], ['Britische Inseln', 'EN'], ['Norden und Osten', 'PL'], ['Süden und Osten', 'OS']];
  const RULER_NOTES = {};

  const OVERVIEW = {
    frueh: {
      title: 'Frühmittelalter (732–1000)',
      ursachen: ['Nach dem Ende Westroms entstehen neue Reiche, das stärkste ist das der Franken.', 'Von außen drängen Muslime, Wikinger und Ungarn heran.'],
      verlauf: ['732: Karl Martell siegt bei Tours und Poitiers.', '772–804: Sachsenkriege Karls des Großen.', '793: Die Wikingerzeit beginnt.', '800: Karl wird Kaiser.', '843: Teilung des Reiches in Verdun.', '955: Otto I. siegt auf dem Lechfeld, 962 wird er Kaiser.'],
      folgen: ['Aus dem Frankenreich entstehen Frankreich und das Heilige Römische Reich.', 'Wikinger und Ungarn werden sesshaft und Christen.'],
      merksatz: '800: Karl der Große wird Kaiser – der „Vater Europas“.'
    },
    hoch: {
      title: 'Hochmittelalter (1000–1300)',
      ursachen: ['Ritter beherrschen das Schlachtfeld.', 'Könige, Kaiser und Päpste ringen um die Macht.'],
      verlauf: ['1066: Hastings – die Normannen erobern England.', '1071: Manzikert, danach beginnen die Kreuzzüge.', '1085/1212: Reconquista in Spanien.', '1214: Bouvines, 1215: Magna Carta.', '1241: Mongolensturm.', '1278: Die Habsburger gewinnen Österreich.'],
      folgen: ['Frankreich und England werden starke Königreiche.', 'Die Rus geraten unter mongolische Herrschaft.'],
      merksatz: '1066 – Wilhelm der Eroberer siegt bei Hastings.'
    },
    hundert: {
      title: 'Spätmittelalter (1300–1453)',
      ursachen: ['England beansprucht die französische Krone.', 'Die Osmanen dringen auf den Balkan vor.', 'Fußvolk und Bogenschützen werden wichtiger als Ritter.'],
      verlauf: ['1314/1315: Bannockburn und Morgarten.', '1337: Der Hundertjährige Krieg beginnt; 1346 Crécy.', '1347–1351: Die Pest.', '1389: Amselfeld.', '1410: Tannenberg.', '1415: Azincourt; 1429: Jeanne d’Arc.', '1453: Fall Konstantinopels und Castillon.'],
      folgen: ['Frankreich gewinnt den Hundertjährigen Krieg.', 'Kanonen verändern den Krieg.', 'Das Byzantinische Reich endet.'],
      merksatz: '1453 – Konstantinopel fällt, der Hundertjährige Krieg endet.'
    },
    ende: {
      title: 'Ende des Mittelalters (1453–1492)',
      ursachen: ['Starke Fürsten bauen große Staaten auf.'],
      verlauf: ['1455–1485: Rosenkriege in England.', '1476/1477: Burgund unterliegt den Eidgenossen.', '1492: Granada fällt.'],
      folgen: ['Frankreich, Spanien, England und die Habsburger werden die Großmächte der Neuzeit.', '1492 segelt Kolumbus nach Amerika – oft als Beginn der Neuzeit gesehen.'],
      merksatz: '1492 – Granada fällt, Kolumbus segelt los.'
    }
  };

  const QUIZ = [
    { c: 'frueh', type: 'mc', q: 'Welchen Beinamen bekam Karl nach der Schlacht von 732?', a: ['Martell („der Hammer“)', 'der Große', 'der Kahle', 'der Kühne'], ok: 0, ev: 'tours732', why: 'Karl Martell war der Großvater Karls des Großen.' },
    { c: 'frueh', type: 'when', q: 'Wann wurde Karl der Große zum Kaiser gekrönt?', a: ['800', '732', '955', '1066'], ok: 0, ev: 'kaiser800', why: 'Am Weihnachtstag 800 in Rom.' },
    { c: 'frueh', type: 'where', q: 'Tippe auf das Kloster, das die Wikinger 793 überfielen.', a: ['lindisfarne', 'london', 'paris', 'rouen'], ok: 0, ev: 'lindisfarne793', why: 'Der Überfall auf Lindisfarne gilt als Beginn der Wikingerzeit.' },
    { c: 'frueh', type: 'mc', q: 'Was wurde 843 in Verdun beschlossen?', a: ['Die Teilung des Frankenreichs', 'Die Krönung Karls', 'Ein Frieden mit den Wikingern', 'Die Taufe der Sachsen'], ok: 0, ev: 'verdun843', why: 'Die Enkel Karls teilten das Reich in drei Teile.' },
    { c: 'frueh', type: 'mc', q: 'Gegen wen kämpfte Otto I. 955 auf dem Lechfeld?', a: ['Gegen die Ungarn', 'Gegen die Wikinger', 'Gegen die Sachsen', 'Gegen die Araber'], ok: 0, ev: 'lechfeld955', why: 'Nach der Niederlage hörten die Raubzüge der Ungarn auf.' },
    { c: 'hoch', type: 'when', q: 'In welchem Jahr war die Schlacht bei Hastings?', a: ['1066', '1214', '1346', '1415'], ok: 0, ev: 'hastings1066', why: 'Wilhelm der Eroberer wurde danach König von England.' },
    { c: 'hoch', type: 'where', q: 'Tippe auf Hastings.', a: ['hastings', 'bouvines', 'crecy', 'azincourt'], ok: 0, ev: 'hastings1066', why: 'Hastings liegt an der Südküste Englands.' },
    { c: 'hoch', type: 'mc', q: 'Was legte die Magna Carta von 1215 fest?', a: ['Auch der König steht unter dem Recht.', 'Der König darf alles.', 'England wird eine Republik.', 'Die Kirche ernennt den König.'], ok: 0, ev: 'magnacarta1215', why: 'Kein freier Mann durfte ohne Urteil eingesperrt werden.' },
    { c: 'hoch', type: 'mc', q: 'Wer drang 1241 bis nach Schlesien und Ungarn vor?', a: ['Die Mongolen', 'Die Osmanen', 'Die Wikinger', 'Die Hussiten'], ok: 0, ev: 'liegnitz1241', why: 'Bei Liegnitz und Mohi siegten die Mongolen.' },
    { c: 'hoch', type: 'mc', q: 'Welche Familie gewann 1278 Österreich?', a: ['Die Habsburger', 'Die Staufer', 'Die Tudors', 'Die Karolinger'], ok: 0, ev: 'marchfeld1278', why: 'Rudolf von Habsburg besiegte Ottokar von Böhmen.' },
    { c: 'hundert', type: 'mc', q: 'Welche Waffe brachte den Engländern bei Crécy und Azincourt den Sieg?', a: ['Der Langbogen', 'Die Kanone', 'Das Schwert', 'Die Lanze'], ok: 0, ev: 'crecy1346', why: 'Englische Bogenschützen schossen einen Pfeilregen auf die Ritter.' },
    { c: 'hundert', type: 'mc', q: 'Wie kam die Pest 1347 nach Europa?', a: ['Mit Handelsschiffen aus dem Schwarzen Meer', 'Mit Kreuzfahrern aus Jerusalem', 'Mit Wikingern aus Island', 'Mit Pilgern aus Rom'], ok: 0, ev: 'pest1347', why: 'Schiffe aus Kaffa brachten sie nach Messina.' },
    { c: 'hundert', type: 'where', q: 'Tippe auf Tannenberg, wo 1410 der Deutsche Orden unterlag.', a: ['tannenberg', 'liegnitz', 'peipus', 'prag'], ok: 0, ev: 'tannenberg1410', why: 'Polen und Litauen siegten gemeinsam.' },
    { c: 'hundert', type: 'mc', q: 'Welche Stadt befreite Jeanne d’Arc 1429?', a: ['Orléans', 'Paris', 'Calais', 'Bordeaux'], ok: 0, ev: 'orleans1429', why: 'Sie heißt deshalb auch „Jungfrau von Orléans“.' },
    { c: 'hundert', type: 'mc', q: 'Wer eroberte 1453 Konstantinopel?', a: ['Sultan Mehmed II.', 'Dschingis Khan', 'Saladin', 'Karl der Große'], ok: 0, ev: 'konstantinopel1453', why: 'Mit riesigen Kanonen brachen die Osmanen die Mauern.' },
    { c: 'hundert', type: 'mc', q: 'Wie lange dauerte der Hundertjährige Krieg wirklich?', a: ['116 Jahre (1337–1453)', 'genau 100 Jahre', '30 Jahre', '7 Jahre'], ok: 0, ev: 'castillon1453', why: 'Mit vielen Pausen dauerte er von 1337 bis 1453.' },
    { c: 'ende', type: 'mc', q: 'Wofür standen die rote und die weiße Rose in England?', a: ['Für die Häuser Lancaster und York', 'Für England und Schottland', 'Für Kirche und König', 'Für Krieg und Frieden'], ok: 0, ev: 'stalbans1455', why: 'Die Rosenkriege waren ein Bürgerkrieg um die Krone.' },
    { c: 'ende', type: 'where', q: 'Tippe auf Granada, das 1492 an Kastilien und Aragón fiel.', a: ['granada', 'toledo', 'lasnavas', 'bordeaux'], ok: 0, ev: 'granada1492', why: 'Mit Granada endete die Reconquista.' }
  ];

  window.HISTORY = {
    ID: 'mittelalter', TITLE: 'Kriege im Mittelalter', ICON: '🛡️',
    SUBTITLE: '732–1492 · Franken, Wikinger, Ritter, Mongolen, Hundertjähriger Krieg', ALL_LABEL: '732–1492',
    VIEW: [12, 49, 1.0], VIEW_MOBILE: [10, 48], YEARS: 'ad', HOLD: 3, MAXZOOM: 30, RULER_GROUPS, RULER_NOTES,
    KINDS: {},
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(732), END: T(1493)
  };
})();
