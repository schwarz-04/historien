// Die Französische Revolution (1774–1804)
(function () {
  const T = (y, m = 1) => y - 1 + (m - 1) / 12;
  // Tagesgenaue Zeitpunkte: Monat plus Tag (0–1 innerhalb des Monats)
  const D = (y, m, d) => T(y, m + (d - 1) / 31);

  const FACTIONS = {
    FK: { color: '#6d8fc7', name: 'Königreich Frankreich (bis 1792)', short: 'Königreich Frankreich', bloc: 'fr' },
    FR: { color: '#1f4e9c', name: 'Französische Republik (ab 1792), ab 1804 Kaiserreich', short: 'Republik Frankreich', bloc: 'fr' },
    TR: { color: '#8fb3e6', name: 'Tochterrepubliken und von Frankreich besetzte Gebiete', short: 'Tochterrepubliken', bloc: 'fr' },
    RV: { color: '#8e44ad', name: 'Aufstände gegen die Revolution (Vendée, Chouans, Lyon, Toulon) und in Irland', short: 'Aufstände', hatch: true },
    AU: { color: '#d4a017', name: 'Österreich (Habsburger)', short: 'Österreich', bloc: 'ko' },
    PR: { color: '#4d4d4d', name: 'Preußen', short: 'Preußen', bloc: 'ko' },
    GB: { color: '#c0392b', name: 'Großbritannien', short: 'Großbritannien', bloc: 'ko' },
    RU: { color: '#8d6e63', name: 'Russland', short: 'Russland', bloc: 'ko' },
    ES: { color: '#d35400', name: 'Spanien', short: 'Spanien' },
    NL: { color: '#f5b041', name: 'Republik der Vereinigten Niederlande (bis 1795)', short: 'Niederlande', bloc: 'ko' },
    DE: { color: '#e3c98f', name: 'Andere Staaten des Heiligen Römischen Reiches', short: 'Deutsche Staaten' },
    IT: { color: '#c9b8a0', name: 'Italienische Staaten (Sardinien-Piemont, Venedig, Kirchenstaat, Neapel …)', short: 'Italienische Staaten' },
    PL: { color: '#e57373', name: 'Polen-Litauen (bis 1795)', short: 'Polen' },
    OS: { color: '#117864', name: 'Osmanisches Reich', short: 'Osmanen' },
    N:  { color: '#cfc4a6', name: 'Andere Staaten', short: 'Andere' }
  };

  const PHASES = [
    { id: 'vorabend', name: 'Vorabend der Revolution', short: 'Vorabend', from: T(1774, 5), to: D(1789, 5, 5), color: '#7f8c8d', view: [6, 47.5, 2.4],
      legend: { FK: 'Königreich Frankreich (Ludwig XVI.)', AU: 'Österreich', PR: 'Preußen', GB: 'Großbritannien', ES: 'Spanien', NL: 'Niederlande', RU: 'Russland', DE: 'Andere deutsche Staaten', IT: 'Italienische Staaten', PL: 'Polen-Litauen', OS: 'Osmanisches Reich', N: 'Andere Staaten' } },
    { id: 'revolution', name: 'Die Revolution beginnt', short: 'Revolution', from: D(1789, 5, 5), to: D(1792, 4, 20), color: '#c0392b', view: [2.3, 48.8, 30],
      legend: { FK: 'Frankreich (ab 1791 konstitutionelle Monarchie)', AU: 'Österreich', PR: 'Preußen', GB: 'Großbritannien', ES: 'Spanien', NL: 'Niederlande', DE: 'Andere deutsche Staaten', IT: 'Italienische Staaten', N: 'Andere Staaten' } },
    { id: 'republik', name: 'Krieg, Republik und Terror', short: 'Republik', from: D(1792, 4, 20), to: D(1794, 7, 28), color: '#7b241c', view: [3.5, 48, 2.6],
      legend: { FK: 'Königreich Frankreich', FR: 'Französische Republik (ab September 1792)', RV: 'Aufstände gegen die Revolution', AU: 'Österreich (Erste Koalition)', PR: 'Preußen (Erste Koalition)', GB: 'Großbritannien (ab 1793 im Krieg)', ES: 'Spanien (1793–1795 im Krieg)', NL: 'Niederlande', RU: 'Russland', DE: 'Andere deutsche Staaten', IT: 'Italienische Staaten', PL: 'Polen-Litauen', OS: 'Osmanisches Reich', N: 'Andere Staaten' } },
    { id: 'direktorium', name: 'Direktorium und Napoleons Aufstieg', short: 'Direktorium', from: D(1794, 7, 28), to: D(1799, 11, 9), color: '#5b4a8a', view: [12, 42, 1.3],
      legend: { FR: 'Französische Republik', TR: 'Tochterrepubliken und besetzte Gebiete', RV: 'Aufstände (Vendée bis 1796, Irland 1798)', AU: 'Österreich', PR: 'Preußen (ab 1795 neutral)', GB: 'Großbritannien', RU: 'Russland (ab 1798 im Krieg)', ES: 'Spanien (ab 1796 mit Frankreich verbündet)', OS: 'Osmanisches Reich (mit Ägypten)', DE: 'Andere deutsche Staaten', IT: 'Italienische Staaten', N: 'Andere Staaten' } },
    { id: 'napoleon', name: 'Napoleon an der Macht', short: 'Napoleon', from: D(1799, 11, 9), to: T(1805), color: '#1f4e9c', view: [8, 47, 2.0],
      legend: { FR: 'Frankreich (Konsulat, ab 1804 Kaiserreich)', TR: 'Tochterrepubliken', AU: 'Österreich', PR: 'Preußen', GB: 'Großbritannien', RU: 'Russland', ES: 'Spanien', OS: 'Osmanisches Reich', DE: 'Andere deutsche Staaten', IT: 'Italienische Staaten', N: 'Andere Staaten' } }
  ];

  // ---------- Regionen ----------
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });
  const S = T(1774);
  const REP = D(1792, 9, 21);
  // Frankreich
  set('ile_de_france orleans champagne picardie berry bourbonnais burgund normandie anjou poitou limousin guyenne gascogne toulouse quercy languedoc roussillon dauphine auvergne franche_comte lothringen elsass', [[S, 'FK'], [REP, 'FR']]);
  set('vendee', [[S, 'FK'], [REP, 'FR'], [T(1793, 3), 'RV'], [T(1796, 3), 'FR']]);
  set('bretagne', [[S, 'FK'], [REP, 'FR'], [T(1793, 6), 'RV'], [T(1796, 6), 'FR']]);
  set('lyonnais', [[S, 'FK'], [REP, 'FR'], [T(1793, 5.9), 'RV'], [D(1793, 10, 9), 'FR']]);
  set('provence', [[S, 'FK'], [REP, 'FR'], [T(1793, 8.9), 'RV'], [D(1793, 12, 19), 'FR']]);
  set('korsika', [[S, 'FK'], [REP, 'FR'], [T(1794, 6), 'GB'], [T(1796, 10), 'FR']]);
  set('savoyen', [[S, 'IT'], [T(1792, 9.8), 'FR']]);
  set('nizza', [[S, 'IT'], [T(1792, 9.9), 'FR']]);
  // Niederlande und Rheinland
  set('flandern brabant luxemburg', [[S, 'AU'], [D(1792, 11, 6), 'FR'], [T(1793, 3.6), 'AU'], [D(1794, 6, 26), 'FR']]);
  set('luettich', [[S, 'DE'], [D(1792, 11, 28), 'FR'], [T(1793, 3.1), 'DE'], [T(1794, 7.9), 'FR']]);
  set('holland friesland seeland_nl', [[S, 'NL'], [T(1795, 1.6), 'TR']]);
  set('rheinland pfalz', [[S, 'DE'], [T(1794, 10), 'FR']]);
  // Deutschland, Österreich, Preußen
  set('niedersachsen westfalen hessen franken schwaben bayern thueringen sachsen mecklenburg', [[S, 'DE']]);
  set('holstein', [[S, 'N']]);
  set('oesterreich steiermark tirol boehmen maehren galizien ungarn_west ungarn_ost oberungarn siebenbuergen banat kroatien istrien', [[S, 'AU']]);
  set('brandenburg pommern preussen schlesien', [[S, 'PR']]);
  set('pommerellen kulm', [[S, 'PR']]);
  set('grosspolen', [[S, 'PL'], [T(1793, 1), 'PR']]);
  set('masowien podlachien', [[S, 'PL'], [T(1795, 10), 'PR']]);
  set('kleinpolen', [[S, 'PL'], [T(1795, 10), 'AU']]);
  set('litauen samogitien', [[S, 'PL'], [T(1795, 10), 'RU']]);
  set('minsk polesien wolhynien podolien', [[S, 'PL'], [T(1793, 1), 'RU']]);
  set('polozk', [[S, 'RU']]);
  set('schweiz', [[S, 'N'], [T(1798, 4), 'TR']]);
  // Britische Inseln
  set('suedostengland wessex cornwall ostanglien mercia northumbria wales schottland_sued highlands', [[S, 'GB']]);
  set('irland_ost irland_west', [[S, 'GB'], [T(1798, 5), 'RV'], [T(1798, 10), 'GB']]);
  // Iberische Halbinsel
  set('galicien asturien leon kastilien_alt kastilien_neu extremadura navarra baskenland aragon katalonien valencia murcia granada sevilla cordoba balearen', [[S, 'ES']]);
  set('portugal_nord portugal_sued', [[S, 'N']]);
  // Italien
  set('piemont', [[S, 'IT'], [T(1798, 12), 'FR'], [T(1799, 5), 'AU'], [D(1800, 6, 14), 'FR']]);
  set('sardinien sizilien_ost sizilien_west', [[S, 'IT']]);
  set('lombardei', [[S, 'AU'], [D(1796, 5, 10), 'TR'], [T(1799, 4.9), 'AU'], [D(1800, 6, 14), 'TR']]);
  set('emilia romagna', [[S, 'IT'], [T(1797, 2), 'TR'], [T(1799, 5), 'AU'], [D(1800, 6, 14), 'TR']]);
  set('ligurien', [[S, 'IT'], [T(1797, 6), 'TR']]);
  set('venetien dalmatien', [[S, 'IT'], [T(1797, 5), 'TR'], [D(1797, 10, 17), 'AU']]);
  set('etrurien', [[S, 'IT'], [T(1801, 3), 'TR']]);
  set('rom latium umbrien picenum sabiner veji volsker aequer', [[S, 'IT'], [T(1798, 2), 'TR'], [T(1799, 9), 'IT']]);
  set('kampanien samnium apulien lukanien bruttium messapien grossgriechenland', [[S, 'IT'], [T(1799, 1), 'TR'], [T(1799, 6), 'IT']]);
  // Skandinavien und Russland
  set('jutland seeland_dk schonen goetaland svealand gotland norwegen_sued norwegen_west finnland', [[S, 'N']]);
  set('estland livland pskow nowgorod twer moskau wladimir rjasan smolensk sewerien kiew tschernigow poltawa asow don_steppe', [[S, 'RU']]);
  set('krim kuban', [[S, 'OS'], [T(1783, 4), 'RU']]);
  set('steppe_west', [[S, 'OS'], [T(1792, 1), 'RU']]);
  // Osmanisches Reich
  set('budschak moldau walachei dobrudscha bulgarien_ost bulgarien_west serbien kosovo bosnien thrakien_ost konstantinopel rhodopen makedonien thessalien epirus illyrien attika boiotien mittelgriechenland euboia peloponnes sparta kykladen nordaegaeis ostaegaeis kreta rhodos zypern', [[S, 'OS']]);
  set('bithynien troas lydien karien lykien pamphylien pisidien phrygien galatien lykaonien kappadokien hatti paphlagonien pontus kilikien kommagene nordsyrien syrien_kueste hamath damaskus ituraea phoenikien galilaea samaria scharon juda philistaea peraea basan dekapolis ammon moab edom negev', [[S, 'OS']]);
  set('aegypten_unter aegypten_ober sinai', [[S, 'OS'], [T(1798, 7), 'FR'], [T(1801, 9), 'OS']]);
  set('tripolitanien africa numidien algerien_west kyrenaika marmarica', [[S, 'OS']]);
  set('marokko', [[S, 'N']]);
  set('sahara syrische_wueste arabien ostwueste kaukasien', [[S, '-']]);

  const LABELS = [
    [2.2, 46.8, 'FRANKREICH', 'power', 1.2],
    [-1.5, 52.4, 'GROSSBRITANNIEN', 'power', 1.6],
    [-3.6, 40.2, 'SPANIEN', 'power', 1.4],
    [15.5, 47.8, 'ÖSTERREICH', 'power', 1.6],
    [13.5, 52.6, 'PREUSSEN', 'power', 1.6],
    [10.0, 50.0, 'Heiliges Römisches Reich', 'region', 2.2],
    [12.5, 42.8, 'Italien', 'region', 2],
    [28.0, 53.5, 'RUSSLAND', 'power', 1.4],
    [28.0, 39.5, 'OSMANISCHES REICH', 'power', 1.2],
    [30.8, 27.5, 'Ägypten', 'region', 1.6],
    [-6.6, 53.3, 'Irland', 'region', 2.6],
    [-1.2, 46.95, 'Vendée', 'region', 6],
    [2.35, 48.9, 'PARIS', 'region', 12],
    [4.0, 37.5, 'Mittelmeer', 'sea', 0.8],
    [3.0, 55.0, 'Nordsee', 'sea', 1.4],
    [-7.5, 46.0, 'Atlantik', 'sea', 1],
    [-2.0, 50.0, 'Ärmelkanal', 'sea', 4],
    [33.5, 43.4, 'Schwarzes Meer', 'sea', 1]
  ];

  const PLACES = [
    ['versailles', 2.12, 48.805, 'Versailles', 2, 'Schloss des Königs'],
    ['bastille', 2.369, 48.853, 'Bastille', 2, 'Festung und Gefängnis'],
    ['tuilerien', 2.332, 48.862, 'Tuilerien', 3, 'Stadtschloss in Paris'],
    ['concorde', 2.321, 48.866, 'Revolutionsplatz', 3, 'Heute Place de la Concorde'],
    ['marsfeld', 2.298, 48.856, 'Marsfeld', 3, ''],
    ['notredame', 2.350, 48.853, 'Notre-Dame', 3, ''],
    ['saintcloud', 2.215, 48.845, 'Saint-Cloud', 3, ''],
    ['varennes', 5.00, 49.23, 'Varennes', 2, ''],
    ['strassburg', 7.75, 48.58, 'Straßburg', 2, ''],
    ['marseille', 5.37, 43.30, 'Marseille', 2, ''],
    ['valmy', 4.77, 49.08, 'Valmy', 2, ''],
    ['jemappes', 3.88, 50.45, 'Jemappes', 3, ''],
    ['koblenz', 7.60, 50.36, 'Koblenz', 3, 'Treffpunkt der Emigranten'],
    ['vendee', -1.20, 46.70, 'Cholet (Vendée)', 2, ''],
    ['nantes', -1.55, 47.22, 'Nantes', 3, ''],
    ['lyon', 4.83, 45.76, 'Lyon', 2, ''],
    ['toulon', 5.93, 43.12, 'Toulon', 2, ''],
    ['fleurus', 4.55, 50.48, 'Fleurus', 3, ''],
    ['lodi', 9.50, 45.31, 'Lodi', 3, ''],
    ['mailand', 9.19, 45.46, 'Mailand', 2, ''],
    ['rivoli', 10.81, 45.57, 'Rivoli', 3, ''],
    ['campoformio', 13.08, 46.00, 'Campo Formio', 3, ''],
    ['malta', 14.50, 35.90, 'Malta', 3, ''],
    ['alexandria', 29.90, 31.20, 'Alexandria', 2, ''],
    ['kairo', 31.24, 30.04, 'Kairo', 2, ''],
    ['pyramiden', 31.13, 29.98, 'Pyramiden von Gizeh', 2, ''],
    ['abukir', 30.07, 31.33, 'Bucht von Abukir', 3, ''],
    ['akkon', 35.07, 32.92, 'Akkon', 3, ''],
    ['killala', -9.22, 54.21, 'Killala', 3, ''],
    ['zuerich', 8.54, 47.37, 'Zürich', 3, ''],
    ['grandstbernard', 7.17, 45.87, 'Großer Sankt Bernhard', 3, 'Alpenpass'],
    ['marengo', 8.68, 44.89, 'Marengo', 2, ''],
    ['hohenlinden', 12.00, 48.16, 'Hohenlinden', 3, ''],
    ['amiens', 2.30, 49.89, 'Amiens', 3, ''],
    ['wien', 16.37, 48.21, 'Wien', 2, ''],
    ['berlin', 13.40, 52.52, 'Berlin', 2, ''],
    ['london', -0.12, 51.51, 'London', 2, ''],
    ['madrid', -3.70, 40.42, 'Madrid', 3, '']
  ];

  const ROUTES = {
    versailles: { f: 'FK', pts: [[2.352, 48.857], [2.30, 48.84], [2.22, 48.82], [2.12, 48.805]] },
    versaillesback: { f: 'FK', pts: [[2.12, 48.805], [2.22, 48.83], [2.30, 48.85], [2.332, 48.862]] },
    varennes: { f: 'FK', pts: [[2.332, 48.862], [3.0, 48.95], [3.95, 48.95], [4.36, 48.96], [4.9, 49.1], [5.00, 49.23], [4.36, 48.96], [3.4, 49.0], [2.332, 48.862]] },
    preussen1792: { f: 'PR', pts: [[7.60, 50.36], [6.64, 49.75], [5.76, 49.52], [5.39, 49.16], [5.0, 49.12], [4.77, 49.08]] },
    marseillais: { f: 'FR', pts: [[5.37, 43.30], [4.83, 43.95], [4.83, 45.76], [4.3, 46.9], [3.5, 47.8], [2.352, 48.857]] },
    italien: { f: 'FR', pts: [[7.26, 43.70], [8.0, 44.1], [8.38, 44.40], [8.3, 44.7], [9.2, 45.0], [9.50, 45.31], [9.19, 45.46], [10.0, 45.3], [10.79, 45.16], [11.28, 45.36], [10.81, 45.57]] },
    aegypten: { f: 'FR', sea: true, pts: [[5.93, 43.10], [7.5, 42.0], [9.6, 40.2], [11.5, 37.6], [14.5, 35.9], [20.0, 34.0], [26.0, 32.4], [29.90, 31.25], [30.5, 30.8], [31.13, 29.98]] },
    nelson: { f: 'GB', sea: true, pts: [[14.6, 36.6], [20.0, 34.2], [26.0, 32.0], [29.5, 31.5], [30.07, 31.36]] },
    syrien: { f: 'FR', pts: [[31.24, 30.04], [32.3, 30.9], [33.8, 31.1], [34.45, 31.5], [34.75, 32.05], [34.9, 32.5], [35.07, 32.92]] },
    killala: { f: 'FR', sea: true, pts: [[-4.49, 48.39], [-7.5, 48.5], [-11.0, 51.0], [-11.0, 54.3], [-9.22, 54.21]] },
    alpen1800: { f: 'FR', pts: [[6.14, 46.20], [6.9, 46.4], [7.07, 46.10], [7.17, 45.87], [7.32, 45.74], [7.9, 45.4], [9.19, 45.46], [9.0, 45.1], [8.68, 44.89]] }
  };

  const EVENTS = [
    // ===== Vorabend =====
    { id: 'ludwig1774', t: T(1774, 5), c: 'vorabend', k: 'politik', key: true, title: 'Ludwig XVI. wird König', date: '10. Mai 1774',
      at: [2.12, 48.805], z: 40,
      text: 'Der 19-jährige Ludwig XVI. wird König von Frankreich, seine Frau ist die österreichische Prinzessin Marie-Antoinette. Der König herrscht absolut, also allein und ohne Parlament, „von Gottes Gnaden“. Die Gesellschaft ist in drei Stände geteilt: Geistliche (1. Stand) und Adlige (2. Stand) zahlen kaum Steuern, alle anderen, der 3. Stand mit über 97 Prozent der Menschen, tragen die Lasten.',
      result: 'Am Hof in Versailles lebt man im Luxus, das Land ist hoch verschuldet.', folge: 'Philosophen der Aufklärung wie Voltaire, Montesquieu und Rousseau fordern Freiheit, Gewaltenteilung und Herrschaft des Volkes.' },
    { id: 'amerika1778', t: T(1778, 2), c: 'vorabend', k: 'vertrag', title: 'Frankreich hilft den Amerikanern', date: '6. Februar 1778',
      at: [2.352, 48.857], z: 8,
      text: 'Die amerikanischen Kolonien kämpfen seit 1775 gegen Großbritannien um ihre Unabhängigkeit. Frankreich verbündet sich mit ihnen. Französische Soldaten wie der junge Marquis de Lafayette kämpfen mit. 1783 gewinnen die USA – mit einer Verfassung ohne König.',
      result: 'Frankreich siegt, ist aber danach fast bankrott.', folge: 'Die Soldaten bringen die Ideen von Freiheit und Menschenrechten aus Amerika mit.' },
    { id: 'schulden1787', t: T(1787, 2), c: 'vorabend', k: 'politik', title: 'Der Staat ist pleite', date: '1787',
      at: [2.12, 48.805], z: 40,
      text: 'Fast die Hälfte der Staatseinnahmen geht für Zinsen drauf. Die Minister wollen, dass auch Adel und Kirche Steuern zahlen. Eine Versammlung von Adligen (Notabeln) lehnt ab. Die Königin wird als „Madame Defizit“ verspottet.',
      result: 'Der König muss die Generalstände einberufen – zum ersten Mal seit 1614.' },
    { id: 'hunger1788', t: T(1788, 7.4), c: 'vorabend', k: 'hunger', key: true, title: 'Hagel und Hunger', date: 'Juli 1788–Frühjahr 1789',
      at: [2.6, 48.4], z: 6,
      text: 'Am 13. Juli 1788 vernichtet ein gewaltiges Hagelunwetter die Ernte in weiten Teilen Nordfrankreichs. Darauf folgt ein eisiger Winter. Der Brotpreis steigt so stark, dass eine Arbeiterfamilie fast ihren ganzen Lohn für Brot ausgeben muss.',
      result: 'Hunger und Wut machen die Menschen bereit zum Aufstand.' },
    { id: 'sieyes1789', t: T(1789, 1), c: 'vorabend', k: 'kultur', title: '„Was ist der Dritte Stand?“', date: 'Januar 1789',
      at: [2.352, 48.857], z: 10,
      text: 'Der Geistliche Emmanuel Joseph Sieyès schreibt eine Flugschrift: Was ist der Dritte Stand? Alles. Was war er bisher? Nichts. Was will er? Etwas werden. In ganz Frankreich schreiben die Menschen ihre Beschwerden in Hefte (Cahiers de doléances).',
      result: 'Der Dritte Stand fordert mehr Mitsprache.' },
    // ===== Revolution =====
    { id: 'generalstaende1789', t: D(1789, 5, 5), c: 'revolution', k: 'politik', key: true, title: 'Die Generalstände', date: '5. Mai 1789',
      at: [2.12, 48.805], z: 45,
      text: 'In Versailles treten die Vertreter der drei Stände zusammen: etwa 300 Geistliche, 300 Adlige und 600 Abgeordnete des Dritten Standes. Abgestimmt werden soll nach Ständen – dann würden Adel und Kirche den Dritten Stand immer 2:1 überstimmen. Der Dritte Stand verlangt eine Abstimmung nach Köpfen.',
      result: 'Es kommt zum Streit. Am 17. Juni erklärt sich der Dritte Stand zur Nationalversammlung.' },
    { id: 'ballhaus1789', t: D(1789, 6, 20), c: 'revolution', k: 'politik', key: true, title: 'Der Ballhausschwur', date: '20. Juni 1789',
      at: [2.125, 48.802], z: 50,
      text: 'Die Abgeordneten finden ihren Sitzungssaal verschlossen. Sie versammeln sich in einer Sporthalle, dem Ballhaus, und schwören, nicht auseinanderzugehen, bis Frankreich eine Verfassung hat.',
      result: 'Der König gibt nach; bald schließen sich Adel und Klerus der Nationalversammlung an.' },
    { id: 'bastille1789', t: D(1789, 7, 14), c: 'revolution', k: 'aufstand', key: true, title: 'Sturm auf die Bastille', date: '14. Juli 1789',
      at: [2.369, 48.853], z: 90,
      text: 'Der König lässt Truppen um Paris aufmarschieren und entlässt den beliebten Minister Necker. Die Pariser fürchten einen Angriff. Sie holen sich Gewehre und ziehen zur Bastille, einer Festung und einem Gefängnis, wo sie Schießpulver vermuten. Nach einem Feuergefecht ergibt sich die Besatzung. Der Kommandant wird getötet.',
      sides: [{ f: 'FR', who: 'Pariser Bürger, Handwerker, Soldaten', lead: '', force: 'ca. 1000' }, { f: 'FK', who: 'Besatzung der Bastille', lead: 'Kommandant de Launay', force: 'ca. 110' }],
      result: 'Der König zieht die Truppen ab. Die Revolution hat gesiegt.', folge: 'In der Bastille saßen nur sieben Gefangene. Sie wurde abgerissen. Der 14. Juli ist heute französischer Nationalfeiertag.' },
    { id: 'grandepeur1789', t: D(1789, 7, 25), c: 'revolution', k: 'aufstand', title: 'Die Große Furcht', date: 'Ende Juli 1789',
      at: [4.6, 46.6], z: 4,
      text: 'Auf dem Land geht das Gerücht um, Räuberbanden im Auftrag der Adligen kämen, um die Ernte zu zerstören. In Panik bewaffnen sich die Bauern. Sie stürmen Schlösser und verbrennen die Urkunden, in denen ihre Abgaben an die Grundherren aufgeschrieben sind.',
      result: 'Die Revolution erfasst ganz Frankreich.' },
    { id: 'august1789', t: D(1789, 8, 4), c: 'revolution', k: 'politik', title: 'Die Nacht des 4. August', date: '4. August 1789',
      at: [2.13, 48.80], z: 45,
      text: 'In einer dramatischen Nachtsitzung verzichten Adlige und Geistliche auf ihre Vorrechte: keine Frondienste und Zehnten mehr, gleiche Steuern für alle, jedes Amt für jeden.',
      result: 'Die Ständegesellschaft ist abgeschafft.' },
    { id: 'menschenrechte1789', t: D(1789, 8, 26), c: 'revolution', k: 'politik', key: true, title: 'Erklärung der Menschen- und Bürgerrechte', date: '26. August 1789',
      at: [2.115, 48.808], z: 45,
      text: 'Die Nationalversammlung verkündet: Die Menschen sind frei und gleich an Rechten geboren. Jeder hat das Recht auf Freiheit, Eigentum, Sicherheit und Widerstand gegen Unterdrückung. Alle Macht geht vom Volk aus. Jeder darf seine Meinung sagen und schreiben.',
      result: 'Ein Grundtext der modernen Demokratie.', folge: 'Frauen, Arme und Sklaven in den Kolonien waren zunächst nicht wirklich mitgemeint. Die Erklärung prägt bis heute die Menschenrechte, zum Beispiel das deutsche Grundgesetz.' },
    { id: 'versailles1789', t: D(1789, 10, 5), c: 'revolution', k: 'aufstand', key: true, title: 'Der Marsch der Frauen nach Versailles', date: '5.–6. Oktober 1789',
      at: [2.12, 48.805], z: 20, route: ['versailles', 'versaillesback'],
      text: 'Das Brot ist immer noch knapp. Tausende Pariser Marktfrauen ziehen im Regen 20 Kilometer nach Versailles, gefolgt von der Nationalgarde. Sie dringen ins Schloss ein und zwingen die Königsfamilie, mit ihnen nach Paris zu kommen. „Wir bringen den Bäcker, die Bäckerin und den Bäckerjungen“, rufen sie.',
      sides: [{ f: 'FR', who: 'Pariser Frauen und Nationalgarde', lead: 'Lafayette', force: 'ca. 7000 Frauen, 20 000 Gardisten' }],
      result: 'Der König lebt nun in den Tuilerien in Paris – unter den Augen des Volkes.' },
    { id: 'foederation1790', t: D(1790, 7, 14), c: 'revolution', k: 'politik', title: 'Das Föderationsfest', date: '14. Juli 1790',
      at: [2.298, 48.856], z: 90,
      text: 'Ein Jahr nach dem Bastillesturm feiern 300 000 Menschen auf dem Marsfeld in Paris. Abgesandte aus ganz Frankreich, Lafayette und der König schwören der Nation, dem Gesetz und dem König die Treue. Frankreich wird in 83 neue Départements eingeteilt.',
      result: 'Für einen Augenblick scheint die Revolution vollendet.', folge: 'Zum Ärger vieler Gläubiger muss die Kirche ihre Güter abgeben und die Priester einen Eid auf den Staat schwören.' },
    { id: 'varennes1791', t: D(1791, 6, 21), c: 'revolution', k: 'politik', key: true, title: 'Die Flucht nach Varennes', date: '20.–25. Juni 1791',
      at: [5.0, 49.23], z: 6, route: 'varennes',
      text: 'Verkleidet flieht die Königsfamilie nachts aus Paris. Sie will zu treuen Truppen an der Grenze und nach Österreich. In Varennes erkennt ein Postmeister den König – angeblich nach seinem Bild auf einer Geldmünze. Die Familie wird nach Paris zurückgebracht, schweigend empfangen von einer riesigen Menge.',
      result: 'Das Vertrauen in den König ist zerstört.' },
    { id: 'verfassung1791', t: D(1791, 9, 3), c: 'revolution', k: 'politik', title: 'Verfassung und Rechte der Frau', date: 'September 1791',
      at: [2.33, 48.865], z: 80,
      text: 'Frankreich bekommt eine Verfassung: Der König bleibt, aber ein gewähltes Parlament macht die Gesetze. Wählen dürfen nur Männer, die Steuern zahlen. Die Schriftstellerin Olympe de Gouges veröffentlicht eine „Erklärung der Rechte der Frau und Bürgerin“: Die Frau wird frei geboren und ist dem Mann an Rechten gleich.',
      result: 'Frankreich ist eine konstitutionelle Monarchie.', folge: 'Olympe de Gouges wurde 1793 hingerichtet. In Frankreich durften Frauen erst ab 1944 wählen.' },
    // ===== Republik =====
    { id: 'krieg1792', t: D(1792, 4, 20), c: 'republik', k: 'feldzug', key: true, title: 'Krieg gegen Österreich – und die Marseillaise', date: '20. April 1792',
      at: [7.75, 48.58], z: 6, route: 'marseillais',
      text: 'Viele Adlige sind ins Ausland geflohen und hetzen gegen die Revolution. Österreich und Preußen drohen. Die Nationalversammlung erklärt Österreich den Krieg. In Straßburg dichtet der Offizier Rouget de Lisle ein Kriegslied; Freiwillige aus Marseille singen es auf ihrem Marsch nach Paris.',
      sides: [{ f: 'FK', who: 'Frankreich', lead: 'Nationalversammlung', force: 'Armee mit vielen Freiwilligen' }, { f: 'AU', who: 'Österreich und Preußen', lead: 'Kaiser Franz II., König Friedrich Wilhelm II.', force: '' }],
      result: 'Der Krieg beginnt schlecht für Frankreich.', folge: 'Die „Marseillaise“ ist heute die Nationalhymne Frankreichs.' },
    { id: 'tuilerien1792', t: D(1792, 8, 10), c: 'republik', k: 'aufstand', key: true, title: 'Sturm auf die Tuilerien', date: '10. August 1792',
      at: [2.332, 48.862], z: 90,
      text: 'Der preußische Oberbefehlshaber droht, Paris zu zerstören, falls der Königsfamilie etwas geschieht. Das macht die Pariser wütend. Bewaffnete Bürger, die „Sansculottes“ (ohne Kniebundhosen, also einfache Leute), und die Marseiller Freiwilligen stürmen das Schloss. Die Schweizergarde des Königs wird niedergemacht.',
      sides: [{ f: 'FR', who: 'Sansculottes, Nationalgardisten, Marseiller', lead: '', force: 'ca. 20 000' }, { f: 'FK', who: 'Schweizergarde', lead: '', force: 'ca. 900' }],
      result: 'Der König wird abgesetzt und mit seiner Familie eingesperrt.' },
    { id: 'september1792', t: D(1792, 9, 2), c: 'republik', k: 'brand', title: 'Die Septembermorde', date: '2.–6. September 1792',
      at: [2.345, 48.85], z: 80,
      text: 'Die Preußen rücken auf Paris vor. In Panik dringen Volksmengen in die Gefängnisse ein und töten über 1000 Gefangene, darunter viele Priester, aber auch einfache Kriminelle.',
      result: 'Die Revolution wird gewalttätiger.' },
    { id: 'valmy1792', t: D(1792, 9, 20), c: 'republik', k: 'land', key: true, title: 'Kanonade von Valmy', date: '20. September 1792',
      at: [4.77, 49.08], z: 6, route: 'preussen1792',
      text: 'Bei dem Dorf Valmy in der Champagne stellt sich die französische Armee den Preußen. Es kommt kaum zum Nahkampf, aber die französischen Kanonen und die Begeisterung der Soldaten, die „Es lebe die Nation!“ rufen, beeindrucken die Preußen. Krank und im Regen ziehen sie ab.',
      sides: [{ f: 'FR', who: 'Revolutionsarmee', lead: 'Dumouriez, Kellermann', force: 'ca. 50 000' }, { f: 'PR', who: 'Preußen und Österreicher', lead: 'Herzog von Braunschweig', force: 'ca. 35 000' }],
      result: 'Die Revolution ist gerettet.', folge: 'Goethe war dabei und soll gesagt haben: Von hier und heute geht eine neue Epoche der Weltgeschichte aus.' },
    { id: 'republik1792', t: D(1792, 9, 21), c: 'republik', k: 'politik', key: true, title: 'Frankreich wird Republik', date: '21.–22. September 1792',
      at: [2.33, 48.86], z: 80,
      text: 'Ein neues Parlament, der Nationalkonvent, wird von allen Männern gewählt. Am ersten Tag schafft er das Königtum ab. Frankreich ist eine Republik. Ein neuer Kalender beginnt mit dem „Jahr I“.',
      result: 'Die Monarchie ist abgeschafft.', folge: 'Der Revolutionskalender hatte Monate wie „Thermidor“ (Hitzemonat) und „Brumaire“ (Nebelmonat).' },
    { id: 'jemappes1792', t: D(1792, 11, 6), c: 'republik', k: 'land', title: 'Schlacht bei Jemappes', date: '6. November 1792',
      at: [3.88, 50.45], z: 6,
      text: 'Die Revolutionsarmee geht zum Angriff über und besiegt die Österreicher bei Jemappes. Sie besetzt die Österreichischen Niederlande (das heutige Belgien). Der Konvent verspricht allen Völkern Hilfe, die ihre Freiheit wollen.',
      sides: [{ f: 'FR', who: 'Revolutionsarmee', lead: 'Dumouriez', force: 'ca. 40 000' }, { f: 'AU', who: 'Österreich', lead: 'Herzog Albert von Sachsen-Teschen', force: 'ca. 14 000' }],
      result: 'Aus der Verteidigung wird ein Eroberungskrieg.' },
    { id: 'hinrichtung1793', t: D(1793, 1, 21), c: 'republik', k: 'brand', key: true, title: 'Hinrichtung Ludwigs XVI.', date: '21. Januar 1793',
      at: [2.321, 48.866], z: 90,
      text: 'In einem Schrank in den Tuilerien hat man Briefe des Königs an ausländische Fürsten gefunden. Der Konvent verurteilt „Bürger Louis Capet“ wegen Verrats mit knapper Mehrheit zum Tod. Auf dem Revolutionsplatz wird er mit der Guillotine hingerichtet.',
      result: 'Ganz Europa ist entsetzt. Großbritannien, Spanien und die Niederlande treten in den Krieg ein.' },
    { id: 'vendee1793', t: T(1793, 3), c: 'republik', k: 'aufstand', key: true, title: 'Aufstand in der Vendée', date: 'März 1793–1796',
      at: [-1.2, 46.7], z: 6,
      text: 'Als die Republik 300 000 Männer für die Armee einziehen will, erheben sich die Bauern der Vendée im Westen Frankreichs. Sie sind gläubige Katholiken und königstreu. Die Republik schlägt den Aufstand mit äußerster Brutalität nieder: „Höllenkolonnen“ verwüsten das Land, in Nantes werden Gefangene in der Loire ertränkt.',
      sides: [{ f: 'RV', who: 'Aufständische („Katholische und königliche Armee“)', lead: 'Cathelineau, Charette', force: 'zeitweise ca. 40 000' }, { f: 'FR', who: 'Republik', lead: 'Turreau', force: '' }],
      result: 'Über 100 000 Menschen sterben.', folge: 'Auch in Lyon, Marseille, Toulon und der Bretagne erheben sich Gegner der Pariser Regierung.' },
    { id: 'massenaushebung1793', t: D(1793, 8, 23), c: 'republik', k: 'feldzug', title: 'Die Massenaushebung', date: '23. August 1793',
      at: [2.6, 49.0], z: 5,
      text: 'Frankreich ist von allen Seiten bedroht. Der Konvent beschließt die „levée en masse“: Alle unverheirateten Männer von 18 bis 25 Jahren müssen Soldat werden, alle anderen helfen mit, Waffen, Kleidung und Nahrung herzustellen.',
      result: 'Frankreich hat bald über 800 000 Soldaten, das größte Heer Europas.', folge: 'Das war der Beginn der allgemeinen Wehrpflicht.' },
    { id: 'terror1793', t: D(1793, 9, 5), c: 'republik', k: 'brand', key: true, title: 'Die Schreckensherrschaft', date: 'September 1793–Juli 1794',
      at: [2.352, 48.857], z: 60,
      text: 'Der Wohlfahrtsausschuss unter Maximilien Robespierre regiert fast wie eine Diktatur. „Der Terror ist auf die Tagesordnung gesetzt“, heißt es. Wer verdächtig ist, ein Feind der Republik zu sein, kann verhaftet und vom Revolutionstribunal zum Tod verurteilt werden. Auch frühere Revolutionäre wie Danton werden guillotiniert.',
      result: 'In ganz Frankreich werden etwa 17 000 Menschen nach Urteilen hingerichtet, viele weitere sterben in Gefängnissen.' },
    { id: 'antoinette1793', t: D(1793, 10, 16), c: 'republik', k: 'brand', title: 'Hinrichtung Marie-Antoinettes', date: '16. Oktober 1793',
      at: [2.322, 48.865], z: 90,
      text: 'Die Königin wird nach einem kurzen Prozess zum Tod verurteilt und auf einem offenen Karren zur Guillotine gefahren.',
      result: 'Der Satz „Sollen sie doch Kuchen essen“ wird ihr zugeschrieben – sie hat ihn aber wohl nie gesagt.' },
    { id: 'toulon1793', t: D(1793, 12, 19), c: 'republik', k: 'belagerung', title: 'Napoleon vor Toulon', date: 'Dezember 1793',
      at: [5.93, 43.12], z: 6,
      text: 'Königstreue haben den Kriegshafen Toulon den Briten übergeben. Ein 24-jähriger Artillerie-Hauptmann aus Korsika entwirft den Plan zur Rückeroberung: Napoleon Bonaparte. Mit seinen Kanonen vertreibt er die britische Flotte.',
      sides: [{ f: 'FR', who: 'Republik', lead: 'Dugommier, Napoleon Bonaparte', force: 'ca. 37 000' }, { f: 'GB', who: 'Briten, Spanier, Königstreue', lead: 'Admiral Hood', force: 'ca. 18 000' }],
      result: 'Napoleon wird mit 24 Jahren General.' },
    { id: 'sklaverei1794', t: D(1794, 2, 4), c: 'republik', k: 'politik', title: 'Abschaffung der Sklaverei', date: '4. Februar 1794',
      at: [2.335, 48.862], z: 80,
      text: 'In der Kolonie Saint-Domingue (heute Haiti) haben sich seit 1791 die versklavten Menschen unter Toussaint Louverture erhoben. Der Konvent schafft die Sklaverei in allen französischen Kolonien ab.',
      result: 'Frankreich ist das erste große Land, das die Sklaverei abschafft.', folge: 'Napoleon führte sie 1802 wieder ein. Haiti erkämpfte 1804 seine Unabhängigkeit, endgültig abgeschafft wurde die Sklaverei in Frankreich erst 1848.' },
    { id: 'fleurus1794', t: D(1794, 6, 26), c: 'republik', k: 'land', title: 'Schlacht bei Fleurus', date: '26. Juni 1794',
      at: [4.55, 50.48], z: 6,
      text: 'Die französische Armee besiegt die Österreicher bei Fleurus. Zum ersten Mal in einer Schlacht beobachtet ein Offizier den Feind aus einem Heißluftballon.',
      sides: [{ f: 'FR', who: 'Revolutionsarmee', lead: 'Jourdan', force: 'ca. 75 000' }, { f: 'AU', who: 'Österreich und Verbündete', lead: 'Prinz von Coburg', force: 'ca. 52 000' }],
      result: 'Belgien wird endgültig französisch. Die Gefahr ist vorbei – der Terror erscheint vielen nun unnötig.' },
    { id: 'thermidor1794', t: D(1794, 7, 27), c: 'republik', k: 'politik', key: true, title: 'Der Sturz Robespierres', date: '27.–28. Juli 1794 (9. Thermidor)',
      at: [2.352, 48.856], z: 80,
      text: 'Viele Abgeordnete fürchten, die Nächsten auf Robespierres Liste zu sein. Im Konvent wird er niedergeschrien und verhaftet. Am nächsten Tag wird er selbst guillotiniert.',
      result: 'Die Schreckensherrschaft endet.' },
    // ===== Direktorium =====
    { id: 'vendemiaire1795', t: D(1795, 10, 5), c: 'direktorium', k: 'aufstand', key: true, title: 'Das Direktorium', date: 'Oktober 1795',
      at: [2.33, 48.866], z: 80,
      text: 'Eine neue Verfassung gibt die Macht fünf Direktoren und zwei Parlamentskammern; wählen dürfen wieder nur Besitzende. Als Königstreue in Paris einen Aufstand wagen, lässt General Bonaparte mit Kanonen in die Menge schießen.',
      sides: [{ f: 'FR', who: 'Konvent', lead: 'Barras, Napoleon Bonaparte', force: '' }, { f: 'RV', who: 'Königstreue Aufständische', lead: '', force: 'ca. 25 000' }],
      result: 'Das Direktorium regiert bis 1799. Napoleon wird Oberbefehlshaber in Italien.' },
    { id: 'italien1796', t: D(1796, 5, 10), c: 'direktorium', k: 'land', key: true, title: 'Napoleons Feldzug in Italien', date: '1796–1797',
      at: [9.5, 45.31], z: 4, route: 'italien',
      text: 'Napoleon übernimmt eine hungrige, schlecht ausgerüstete Armee. In schnellen Märschen schlägt er die Piemontesen und Österreicher, bei Lodi stürmt er eine Brücke. Er erobert Mailand, belagert Mantua und siegt bei Arcole und Rivoli (Januar 1797). Kunstschätze aus Italien schickt er nach Paris.',
      sides: [{ f: 'FR', who: 'Italienarmee', lead: 'Napoleon Bonaparte', force: 'ca. 40 000' }, { f: 'AU', who: 'Österreich und Piemont', lead: 'Beaulieu, Alvinczy', force: 'ca. 50 000' }],
      result: 'Norditalien wird zur Cisalpinischen Republik, einer Tochterrepublik Frankreichs.' },
    { id: 'campoformio1797', t: D(1797, 10, 17), c: 'direktorium', k: 'vertrag', title: 'Frieden von Campo Formio', date: '17. Oktober 1797',
      at: [13.08, 46.0], z: 6,
      text: 'Österreich schließt Frieden. Es tritt Belgien und das linke Rheinufer an Frankreich ab und erkennt die Cisalpinische Republik an. Dafür bekommt es Venedig, die über 1000 Jahre alte Republik, die Napoleon zuvor erobert hat.',
      result: 'Von den Gegnern ist nur noch Großbritannien im Krieg.' },
    { id: 'pyramiden1798', t: D(1798, 7, 21), c: 'direktorium', k: 'land', key: true, title: 'Ägypten: Schlacht bei den Pyramiden', date: '21. Juli 1798',
      at: [31.13, 29.98], z: 5, route: 'aegypten',
      text: 'Um Großbritanniens Weg nach Indien zu stören, segelt Napoleon mit einer Flotte nach Ägypten, erobert unterwegs Malta und landet bei Alexandria. Bei den Pyramiden besiegen seine Soldaten in großen Vierecken die berittenen Mamluken. „Soldaten, vierzig Jahrhunderte blicken auf euch herab“, soll er gerufen haben.',
      sides: [{ f: 'FR', who: 'Orientarmee', lead: 'Napoleon Bonaparte', force: 'ca. 25 000' }, { f: 'OS', who: 'Mamluken', lead: 'Murad Bey', force: 'ca. 20 000–40 000' }],
      result: 'Napoleon zieht in Kairo ein.', folge: 'Mit ihm kamen 160 Wissenschaftler. Sie fanden 1799 den Stein von Rosette, mit dessen Hilfe die Hieroglyphen entschlüsselt wurden.' },
    { id: 'abukir1798', t: D(1798, 8, 1), c: 'direktorium', k: 'see', title: 'Seeschlacht bei Abukir', date: '1. August 1798',
      at: [30.07, 31.33], z: 6, route: 'nelson',
      text: 'Der britische Admiral Horatio Nelson findet die französische Flotte vor Anker in der Bucht von Abukir und vernichtet sie fast vollständig. Das Flaggschiff L’Orient explodiert.',
      sides: [{ f: 'GB', who: 'Royal Navy', lead: 'Horatio Nelson', force: '14 Linienschiffe' }, { f: 'FR', who: 'Französische Flotte', lead: 'Brueys', force: '13 Linienschiffe' }],
      result: 'Napoleons Armee sitzt in Ägypten fest.' },
    { id: 'irland1798', t: T(1798, 8.7), c: 'direktorium', k: 'aufstand', title: 'Aufstand in Irland', date: 'Mai–Oktober 1798',
      at: [-9.22, 54.21], z: 5, route: 'killala',
      text: 'Die „Vereinigten Iren“ wollen nach französischem Vorbild eine Republik und erheben sich gegen die britische Herrschaft. Ein kleines französisches Heer landet bei Killala zur Unterstützung, kommt aber zu spät und wird besiegt.',
      sides: [{ f: 'RV', who: 'Vereinigte Iren und Franzosen', lead: 'Wolfe Tone, General Humbert', force: 'ca. 1000 Franzosen' }, { f: 'GB', who: 'Großbritannien', lead: 'Lord Cornwallis', force: '' }],
      result: 'Der Aufstand scheitert, etwa 10 000–30 000 Menschen sterben.', folge: '1801 wird Irland mit Großbritannien vereinigt.' },
    { id: 'akkon1799', t: T(1799, 4), c: 'direktorium', k: 'belagerung', title: 'Napoleon scheitert vor Akkon', date: 'März–Mai 1799',
      at: [35.07, 32.92], z: 5, route: 'syrien',
      text: 'Napoleon zieht nach Syrien, erobert Jaffa und lässt dort Tausende Gefangene töten. Die Festung Akkon, unterstützt von britischen Schiffen, hält stand. Die Pest wütet in seinem Heer.',
      result: 'Napoleon kehrt nach Ägypten zurück und fährt im August heimlich nach Frankreich.' },
    { id: 'zuerich1799', t: D(1799, 9, 25), c: 'direktorium', k: 'land', title: 'Krieg der Zweiten Koalition', date: '1799',
      at: [8.54, 47.37], z: 5,
      text: 'Österreich und Russland greifen wieder an. Der russische General Suworow erobert Norditalien zurück und zieht über den Gotthardpass in die Schweiz. Doch bei Zürich siegen die Franzosen.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'André Masséna', force: 'ca. 75 000' }, { f: 'RU', who: 'Russland und Österreich', lead: 'Korsakow, Suworow', force: 'ca. 50 000' }],
      result: 'Frankreich hält sich, aber die Regierung ist schwach und unbeliebt.' },
    { id: 'brumaire1799', t: D(1799, 11, 9), c: 'direktorium', k: 'politik', key: true, title: 'Der Staatsstreich des 18. Brumaire', date: '9.–10. November 1799',
      at: [2.215, 48.845], z: 50,
      text: 'Napoleon, zurück aus Ägypten und als Held gefeiert, stürzt mit Verbündeten das Direktorium. Als die Abgeordneten im Schloss Saint-Cloud protestieren, treiben Soldaten sie hinaus.',
      result: 'Napoleon wird Erster Konsul, praktisch Alleinherrscher.', folge: 'Er erklärt: „Die Revolution ist beendet.“' },
    // ===== Napoleon =====
    { id: 'marengo1800', t: D(1800, 6, 14), c: 'napoleon', k: 'land', key: true, title: 'Über die Alpen nach Marengo', date: 'Mai–Juni 1800',
      at: [8.68, 44.89], z: 5, route: 'alpen1800',
      text: 'Napoleon führt seine Armee im Mai über den verschneiten Großen Sankt Bernhard, Kanonen werden in ausgehöhlten Baumstämmen gezogen. Bei Marengo greift er die Österreicher an. Die Schlacht scheint verloren, bis am Nachmittag Verstärkung eintrifft.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Napoleon Bonaparte, Desaix', force: 'ca. 28 000' }, { f: 'AU', who: 'Österreich', lead: 'Melas', force: 'ca. 31 000' }],
      result: 'Norditalien ist wieder französisch.', folge: 'Das berühmte Gemälde von Jacques-Louis David zeigt Napoleon auf einem steigenden Pferd am Pass – tatsächlich ritt er auf einem Maultier.' },
    { id: 'hohenlinden1800', t: D(1800, 12, 3), c: 'napoleon', k: 'land', title: 'Schlacht bei Hohenlinden', date: '3. Dezember 1800',
      at: [12.0, 48.16], z: 6,
      text: 'In einem verschneiten Wald östlich von München besiegt General Moreau die Österreicher.',
      sides: [{ f: 'FR', who: 'Frankreich', lead: 'Jean-Victor Moreau', force: 'ca. 56 000' }, { f: 'AU', who: 'Österreich und Bayern', lead: 'Erzherzog Johann', force: 'ca. 60 000' }],
      result: 'Österreich schließt 1801 den Frieden von Lunéville.' },
    { id: 'amiens1802', t: T(1802, 3), c: 'napoleon', k: 'vertrag', title: 'Frieden von Amiens', date: '25. März 1802',
      at: [2.3, 49.89], z: 6,
      text: 'Auch Großbritannien schließt Frieden. Zum ersten Mal seit zehn Jahren herrscht Frieden in Europa. Mit dem Papst hat Napoleon 1801 einen Vertrag (Konkordat) geschlossen: Der katholische Glaube ist wieder frei.',
      result: 'Napoleon lässt sich zum Konsul auf Lebenszeit wählen.', folge: 'Der Frieden hält nur ein Jahr.' },
    { id: 'codecivil1804', t: D(1804, 3, 21), c: 'napoleon', k: 'politik', key: true, title: 'Der Code civil', date: '21. März 1804',
      at: [2.336, 48.86], z: 70,
      text: 'Napoleon lässt ein einheitliches Gesetzbuch für ganz Frankreich schreiben. Es sichert Errungenschaften der Revolution: Gleichheit vor dem Gesetz, Schutz des Eigentums, freie Berufswahl, Zivilehe. Ehefrauen bleiben ihren Männern aber untergeordnet.',
      result: 'Das Recht ist für alle Bürger gleich.', folge: 'Der Code civil galt bald in halb Europa, im Rheinland bis 1900. Er beeinflusste viele Gesetzbücher der Welt.' },
    { id: 'kroenung1804', t: D(1804, 12, 2), c: 'napoleon', k: 'politik', key: true, title: 'Napoleon krönt sich zum Kaiser', date: '2. Dezember 1804',
      at: [2.35, 48.853], z: 90,
      text: 'In der Kathedrale Notre-Dame krönt sich Napoleon in Anwesenheit des Papstes selbst zum Kaiser der Franzosen und setzt dann seiner Frau Joséphine die Krone auf.',
      result: '15 Jahre nach dem Sturm auf die Bastille hat Frankreich wieder einen Monarchen.', folge: 'Napoleon eroberte in den folgenden Jahren fast ganz Europa, bis er 1815 bei Waterloo endgültig besiegt wurde. Die Ideen der Revolution – Freiheit, Gleichheit, Brüderlichkeit – verbreiteten sich trotzdem in der ganzen Welt.' }
  ];

  const RULERS = [
    ['Frankreich', 'Ludwig XVI.', 1774, 1792, 'FK', 'König, 1793 hingerichtet'],
    ['Frankreich', 'Marie-Antoinette', 1774, 1793, 'FK', 'Königin, 1793 hingerichtet'],
    ['Frankreich', 'Jacques Necker', 1777, 1790, 'FK', 'Finanzminister'],
    ['Frankreich', 'Emmanuel Joseph Sieyès', 1789, 1799, 'FR', 'Abgeordneter, Schriftsteller'],
    ['Frankreich', 'Marquis de Lafayette', 1789, 1792, 'FK', 'Kommandant der Nationalgarde'],
    ['Frankreich', 'Olympe de Gouges', 1789, 1793, 'FR', 'Schriftstellerin, Frauenrechtlerin'],
    ['Frankreich', 'Georges Danton', 1792, 1794, 'FR', 'Revolutionsführer, 1794 hingerichtet'],
    ['Frankreich', 'Jean-Paul Marat', 1789, 1793, 'FR', 'radikaler Journalist, 1793 ermordet'],
    ['Frankreich', 'Maximilien Robespierre', 1789, 1794, 'FR', 'Führer der Jakobiner, 1794 hingerichtet'],
    ['Frankreich', 'Napoleon Bonaparte', 1793, 1804, 'FR', 'General, ab 1799 Erster Konsul, ab 1804 Kaiser'],
    ['Gegner Frankreichs', 'Joseph II.', 1765, 1790, 'AU', 'Kaiser, Bruder Marie-Antoinettes'],
    ['Gegner Frankreichs', 'Leopold II.', 1790, 1792, 'AU', 'Kaiser'],
    ['Gegner Frankreichs', 'Franz II.', 1792, 1804, 'AU', 'Kaiser'],
    ['Gegner Frankreichs', 'Friedrich Wilhelm II.', 1786, 1797, 'PR', 'König von Preußen'],
    ['Gegner Frankreichs', 'Friedrich Wilhelm III.', 1797, 1804, 'PR', 'König von Preußen'],
    ['Gegner Frankreichs', 'Georg III.', 1774, 1804, 'GB', 'König von Großbritannien'],
    ['Gegner Frankreichs', 'William Pitt der Jüngere', 1783, 1801, 'GB', 'britischer Premierminister'],
    ['Gegner Frankreichs', 'Horatio Nelson', 1793, 1804, 'GB', 'britischer Admiral'],
    ['Gegner Frankreichs', 'Katharina II.', 1774, 1796, 'RU', 'Zarin von Russland'],
    ['Gegner Frankreichs', 'Alexander Suworow', 1799, 1799, 'RU', 'russischer Feldherr'],
    ['Gegner Frankreichs', 'Karl IV.', 1788, 1804, 'ES', 'König von Spanien'],
    ['Gegner Frankreichs', 'Pius VI.', 1775, 1799, 'IT', 'Papst']
  ];
  const RULER_GROUPS = [['Frankreich', 'FR'], ['Gegner Frankreichs', 'AU']];

  const OVERVIEW = {
    vorabend: {
      title: 'Vorabend der Revolution (1774–1789)',
      ursachen: ['Absolutismus: Der König herrscht allein.', 'Ständegesellschaft: Adel und Klerus haben Vorrechte, der Dritte Stand trägt die Lasten.', 'Staatsschulden, auch durch den Krieg in Amerika.', 'Missernten und teures Brot.', 'Die Ideen der Aufklärung und das Vorbild der USA.'],
      verlauf: ['1774: Ludwig XVI. wird König.', '1778–1783: Frankreich unterstützt die amerikanische Revolution.', '1787: Der Staat ist zahlungsunfähig.', '1788: Hagel und Hunger.', '1789: Wahlen zu den Generalständen.'],
      folgen: ['Der König muss die Generalstände einberufen.'],
      merksatz: 'Leere Kassen, hungrige Menschen, neue Ideen – das Pulverfass vor 1789.'
    },
    revolution: {
      title: 'Die Revolution beginnt (1789–1792)',
      ursachen: ['Der Dritte Stand will mehr Mitsprache.', 'Die Pariser fürchten einen Militärschlag des Königs.'],
      verlauf: ['5. Mai 1789: Generalstände.', '20. Juni: Ballhausschwur.', '14. Juli: Sturm auf die Bastille.', '4. August: Ende der Vorrechte.', '26. August: Menschen- und Bürgerrechte.', 'Oktober: Marsch nach Versailles.', '1791: Flucht nach Varennes, Verfassung.'],
      folgen: ['Frankreich wird eine konstitutionelle Monarchie.', 'Der König verliert das Vertrauen des Volkes.'],
      merksatz: '14. Juli 1789 – Sturm auf die Bastille.'
    },
    republik: {
      title: 'Krieg, Republik und Terror (1792–1794)',
      ursachen: ['Krieg gegen Österreich und Preußen.', 'Misstrauen gegen den König, Angst vor Verrat.'],
      verlauf: ['April 1792: Kriegserklärung.', '10. August: Sturm auf die Tuilerien.', '20. September: Valmy; 21. September: Republik.', '21. Januar 1793: Hinrichtung des Königs.', '1793: Vendée-Aufstand, Massenaushebung.', '1793–1794: Schreckensherrschaft unter Robespierre.', 'Juli 1794: Sturz Robespierres.'],
      folgen: ['Die Republik siegt im Krieg.', 'Zehntausende Menschen sterben im Terror und in den Bürgerkriegen.'],
      merksatz: 'Die Revolution frisst ihre Kinder.'
    },
    direktorium: {
      title: 'Direktorium und Napoleons Aufstieg (1794–1799)',
      ursachen: ['Nach dem Terror sehnen sich viele nach Ordnung.', 'Die Armee wird immer mächtiger.'],
      verlauf: ['1795: Direktorium.', '1796–1797: Napoleon siegt in Italien.', '1797: Frieden von Campo Formio.', '1798: Ägypten, Abukir, Aufstand in Irland.', '1799: Akkon, Zweite Koalition, Staatsstreich des 18. Brumaire.'],
      folgen: ['Rund um Frankreich entstehen Tochterrepubliken.', 'Napoleon übernimmt die Macht.'],
      merksatz: '18. Brumaire 1799 – Napoleon übernimmt die Macht.'
    },
    napoleon: {
      title: 'Napoleon an der Macht (1799–1804)',
      ursachen: ['Napoleon verspricht Ordnung, Frieden und Sicherheit der Errungenschaften der Revolution.'],
      verlauf: ['1800: Marengo und Hohenlinden.', '1801/1802: Frieden mit Österreich, Großbritannien und dem Papst.', '1804: Code civil.', '2. Dezember 1804: Kaiserkrönung.'],
      folgen: ['Gleichheit vor dem Gesetz bleibt, politische Freiheit nicht.', 'Napoleon beherrscht bald fast ganz Europa (bis 1815).'],
      merksatz: 'Freiheit, Gleichheit, Brüderlichkeit – die Ideen bleiben, auch als Napoleon Kaiser wird.'
    }
  };

  const QUIZ = [
    { c: 'vorabend', type: 'mc', q: 'Wie viele Stände gab es in Frankreich vor der Revolution?', a: ['Drei', 'Zwei', 'Vier', 'Fünf'], ok: 0, ev: 'ludwig1774', why: 'Geistliche, Adlige und der Dritte Stand – alle anderen.' },
    { c: 'vorabend', type: 'mc', q: 'Welcher Stand musste fast alle Steuern zahlen?', a: ['Der Dritte Stand', 'Der Adel', 'Die Geistlichen', 'Der König'], ok: 0, ev: 'ludwig1774', why: 'Bauern, Handwerker und Bürger trugen die Lasten.' },
    { c: 'vorabend', type: 'mc', q: 'Was machte das Brot 1788/89 so teuer?', a: ['Hagel und ein harter Winter zerstörten die Ernte.', 'Ein Krieg mit England.', 'Eine neue Brotsteuer.', 'Die Bäcker streikten.'], ok: 0, ev: 'hunger1788', why: 'Viele Familien gaben fast ihren ganzen Lohn für Brot aus.' },
    { c: 'revolution', type: 'when', q: 'Wann wurde die Bastille gestürmt?', a: ['14. Juli 1789', '4. August 1789', '21. Januar 1793', '2. Dezember 1804'], ok: 0, ev: 'bastille1789', why: 'Der 14. Juli ist heute Nationalfeiertag in Frankreich.' },
    { c: 'revolution', type: 'where', q: 'Tippe auf die Bastille.', a: ['bastille', 'versailles', 'tuilerien', 'notredame'], ok: 0, ev: 'bastille1789', why: 'Die Festung lag im Osten von Paris.' },
    { c: 'revolution', type: 'mc', q: 'Was schworen die Abgeordneten im Ballhaus?', a: ['Nicht auseinanderzugehen, bis Frankreich eine Verfassung hat', 'Dem König treu zu bleiben', 'Krieg gegen Österreich zu führen', 'Die Kirche abzuschaffen'], ok: 0, ev: 'ballhaus1789', why: 'Das war am 20. Juni 1789.' },
    { c: 'revolution', type: 'mc', q: 'Was steht am Anfang der Menschen- und Bürgerrechte von 1789?', a: ['Die Menschen sind frei und gleich an Rechten geboren.', 'Der König herrscht von Gottes Gnaden.', 'Nur Adlige dürfen wählen.', 'Alle müssen Soldat werden.'], ok: 0, ev: 'menschenrechte1789', why: 'Dieser Gedanke prägt bis heute alle Menschenrechtserklärungen.' },
    { c: 'revolution', type: 'where', q: 'Wo wurde die fliehende Königsfamilie 1791 erkannt?', a: ['varennes', 'valmy', 'versailles', 'strassburg'], ok: 0, ev: 'varennes1791', why: 'In Varennes kurz vor der Grenze wurde die Flucht gestoppt.' },
    { c: 'republik', type: 'mc', q: 'Woher hat die französische Nationalhymne ihren Namen?', a: ['Von Freiwilligen aus Marseille', 'Von der Königin Marie', 'Von einem Fluss', 'Vom Marsfeld'], ok: 0, ev: 'krieg1792', why: 'Die Freiwilligen aus Marseille sangen das Lied auf dem Weg nach Paris.' },
    { c: 'republik', type: 'mc', q: 'Was geschah am 21. September 1792?', a: ['Frankreich wurde Republik.', 'Der König floh.', 'Napoleon wurde Kaiser.', 'Die Bastille fiel.'], ok: 0, ev: 'republik1792', why: 'Der Nationalkonvent schaffte das Königtum ab.' },
    { c: 'republik', type: 'mc', q: 'Wie wurde König Ludwig XVI. hingerichtet?', a: ['Mit der Guillotine', 'Durch Erschießen', 'Er wurde gehängt', 'Er wurde verbannt'], ok: 0, ev: 'hinrichtung1793', why: 'Am 21. Januar 1793 auf dem Revolutionsplatz.' },
    { c: 'republik', type: 'mc', q: 'Wer führte den Wohlfahrtsausschuss während der Schreckensherrschaft?', a: ['Maximilien Robespierre', 'Napoleon Bonaparte', 'Lafayette', 'Ludwig XVI.'], ok: 0, ev: 'terror1793', why: 'Robespierre wurde im Juli 1794 selbst gestürzt und hingerichtet.' },
    { c: 'republik', type: 'where', q: 'Tippe auf die Region, in der sich 1793 katholische Bauern gegen die Republik erhoben.', a: ['vendee', 'lyon', 'valmy', 'toulon'], ok: 0, ev: 'vendee1793', why: 'Der Aufstand in der Vendée wurde grausam niedergeschlagen.' },
    { c: 'republik', type: 'mc', q: 'Wo wurde Napoleon 1793 zum ersten Mal bekannt?', a: ['Bei der Belagerung von Toulon', 'In Ägypten', 'Bei Marengo', 'In Moskau'], ok: 0, ev: 'toulon1793', why: 'Mit 24 Jahren wurde er danach General.' },
    { c: 'direktorium', type: 'where', q: 'In welches Land führte Napoleon 1798 einen Feldzug?', a: ['pyramiden', 'london', 'madrid', 'wien'], ok: 0, ev: 'pyramiden1798', why: 'In Ägypten siegte er bei den Pyramiden.' },
    { c: 'direktorium', type: 'mc', q: 'Wer vernichtete die französische Flotte bei Abukir?', a: ['Admiral Horatio Nelson', 'Napoleon', 'Suworow', 'George Washington'], ok: 0, ev: 'abukir1798', why: 'Danach saß Napoleons Armee in Ägypten fest.' },
    { c: 'direktorium', type: 'mc', q: 'Was fanden Napoleons Wissenschaftler 1799 in Ägypten?', a: ['Den Stein von Rosette', 'Das Grab Tutanchamuns', 'Die Sphinx', 'Den Suezkanal'], ok: 0, ev: 'pyramiden1798', why: 'Mit seiner Hilfe wurden die Hieroglyphen entschlüsselt.' },
    { c: 'napoleon', type: 'mc', q: 'Was regelte der Code civil von 1804?', a: ['Gleiche Gesetze für alle Bürger', 'Die Wahl des Kaisers', 'Den Frieden mit England', 'Die Rückkehr der Stände'], ok: 0, ev: 'codecivil1804', why: 'Gleichheit vor dem Gesetz, Eigentum, freie Berufswahl.' },
    { c: 'napoleon', type: 'when', q: 'Wann krönte sich Napoleon zum Kaiser?', a: ['1804', '1789', '1799', '1815'], ok: 0, ev: 'kroenung1804', why: 'Am 2. Dezember 1804 in Notre-Dame.' }
  ];

  window.HISTORY = {
    ID: 'revolution', TITLE: 'Die Französische Revolution', ICON: '🇫🇷',
    SUBTITLE: '1774–1804 · Bastille, Menschenrechte, Republik, Terror, Napoleon', ALL_LABEL: '1774–1804',
    VIEW: [8, 46, 1.25], VIEW_MOBILE: [4, 47], YEARS: 'ad', HOLD: 0.6, MAXZOOM: 140, RULER_GROUPS,
    KINDS: { hunger: ['🍞', 'Hunger'], kultur: ['📜', 'Schriften und Ideen'] },
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, OVERVIEW, QUIZ,
    START: T(1774, 5), END: T(1805)
  };
})();
