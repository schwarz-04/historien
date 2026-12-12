// Geschichtsdaten: Aufstieg Persiens, Ionischer Aufstand, Perserkriege, Peloponnesischer Krieg (560–404 v. Chr.)
// Zeitachse: t = -Jahr v. Chr. + (Monat-1)/12   (z. B. September 480 v. Chr. -> T(480, 9))
(function () {
  const T = (y, m = 1) => -y + (m - 1) / 12;

  // ---------- Konfliktparteien (Farben) ----------
  const FACTIONS = {
    A:  { color: '#1d5fae', name: 'Athen', bloc: 'ath' },
    AL: { color: '#7fb2e5', bloc: 'ath', name: 'Verbündete Athens', short: 'Verb. Athens' },
    S:  { color: '#b52a22', name: 'Sparta', bloc: 'spa' },
    SL: { color: '#ea9a8c', bloc: 'spa', name: 'Verbündete Spartas', short: 'Verb. Spartas' },
    H:  { color: '#d9a521', name: 'Hellenenbund', bloc: 'hel' },
    P:  { color: '#6b3fa0', bloc: 'per', name: 'Perserreich', short: 'Perser' },
    PV: { color: '#bba3db', bloc: 'per', name: 'Unter persischer Herrschaft', short: 'persisch beherrscht' },
    I:  { color: '#16a085', name: 'Aufständische', short: 'Aufständische', hatch: true },
    N:  { color: '#cfc4a6', name: 'Neutrale Griechen', short: 'Neutral' },
    ME: { color: '#7a5c3e', name: 'Meder', short: 'Meder' },
    LY: { color: '#e59c3a', name: 'Lyder', short: 'Lyder' },
    BA: { color: '#a3477f', name: 'Babylonier', short: 'Babylonier' },
    AE: { color: '#4f8f3a', name: 'Ägypten', short: 'Ägypten' },
    SK: { color: '#9b8f78', name: 'Skythen', short: 'Skythen' }
  };

  // ---------- Abschnitte (bestimmen Legende und Zeitstrahl-Farben) ----------
  const PHASES = [
    { id: 'perserreich', name: 'Aufstieg Persiens', short: 'Persien', from: T(560), to: T(500), color: '#6b3fa0',
      view: [40, 35.5, 0.62],
      legend: {
        P: 'Perserreich der Achaimeniden (Kyros, Kambyses, Dareios)',
        PV: 'Von Persien unterworfen',
        ME: 'Reich der Meder (bis 550)',
        LY: 'Reich der Lyder unter Kroisos (bis 546)',
        BA: 'Neubabylonisches Reich (bis 539)',
        AE: 'Ägypten der Pharaonen (bis 525)',
        SK: 'Skythen (Reitervölker im Norden)',
        I: 'Widerstand und Aufstände gegen Persien',
        A: 'Athen', S: 'Sparta', SL: 'Peloponnesischer Bund (Spartas Verbündete)',
        N: 'Unabhängige Griechen und andere Staaten'
      } },
    { id: 'ionisch', name: 'Ionischer Aufstand', short: 'Ion. Aufstand', from: T(500), to: T(493, 13), color: '#16a085',
      view: [27.5, 38.6, 2.6],
      legend: {
        P: 'Perserreich (Großkönig Dareios I.)',
        PV: 'Von Persien beherrscht',
        I: 'Aufständische Ionier und ihre Mitstreiter',
        A: 'Athen (schickt 20 Schiffe)',
        AL: 'Eretria (schickt 5 Schiffe)',
        S: 'Sparta (hilft nicht)',
        SL: 'Peloponnesischer Bund (Spartas Verbündete)',
        N: 'Andere Griechen (unbeteiligt)'
      } },
    { id: 'perser', name: 'Perserkriege', short: 'Perserkriege', from: T(492), to: T(478, 7), color: '#d9a521', merge: ['hel', 'ath', 'spa'],
      view: [25.5, 38.6, 2.4],
      legend: {
        P: 'Perserreich',
        PV: 'Von Persien unterworfen oder mit Persien verbündet',
        A: 'Athen',
        S: 'Sparta (führt den Hellenenbund)',
        H: 'Hellenenbund: Griechen, die gegen Persien kämpfen',
        AL: 'Verbündete Athens',
        SL: 'Verbündete Spartas',
        N: 'Neutrale Griechen'
      } },
    { id: 'zwischen', name: 'Zwischen den Kriegen', short: 'Zwischenzeit', from: T(478, 7), to: T(435), color: '#8aa1b8',
      view: [24.5, 38.2, 2.2],
      legend: {
        A: 'Athen',
        AL: 'Attischer Seebund (Athens Bündner)',
        S: 'Sparta',
        SL: 'Peloponnesischer Bund (Spartas Bündner)',
        P: 'Perserreich',
        I: 'Aufstand (gegen Athen oder Persien)',
        N: 'Neutrale Griechen'
      } },
    { id: 'pelop', name: 'Peloponnesischer Krieg', short: 'Pelop. Krieg', from: T(435), to: T(403, 1), color: '#b52a22',
      view: [22.8, 38.3, 2.3],
      legend: {
        A: 'Athen',
        AL: 'Athens Verbündete (Attischer Seebund)',
        S: 'Sparta',
        SL: 'Spartas Verbündete (Peloponnesischer Bund)',
        P: 'Perserreich (ab 412 auf Spartas Seite)',
        I: 'Aufstand',
        N: 'Neutral'
      } }
  ];

  // ---------- Wem gehört welche Region wann? [Beginn, Partei] ----------
  // '-' bedeutet: keine Konfliktpartei (Land bleibt ungefärbt)
  const R = {};
  const set = (ids, list) => ids.split(' ').forEach(id => { R[id] = list; });

  // Persisches Kernland
  set('lydien phrygien anatolien kilikien levante mesopotamien karien lykien', [[T(500), 'P']]);
  set('aegypten', [[T(500), 'P'], [T(486, 9), 'I'], [T(484, 6), 'P'], [T(460, 3), 'I'], [T(454, 6), 'P'], [T(404, 6), 'I']]);
  set('kypros', [[T(500), 'P'], [T(498, 6), 'I'], [T(497, 9), 'P']]);

  // Ionien und Aiolis
  set('ionien', [[T(500), 'PV'], [T(499, 9), 'I'], [T(494, 9), 'PV'], [T(479, 9), 'H'], [T(477), 'AL'], [T(412, 5), 'SL']]);
  set('aiolis', [[T(500), 'PV'], [T(498, 6), 'I'], [T(496), 'PV'], [T(479, 9), 'H'], [T(477), 'AL'], [T(411, 7), 'SL']]);
  set('karien_kueste', [[T(500), 'PV'], [T(498, 6), 'I'], [T(494, 9), 'PV'], [T(468), 'AL'], [T(412, 6), 'SL']]);
  set('karien', [[T(500), 'P'], [T(498, 6), 'I'], [T(494, 9), 'P']]);
  set('troas', [[T(500), 'PV'], [T(498, 6), 'I'], [T(497, 3), 'PV'], [T(478), 'AL'], [T(411, 6), 'SL']]);
  set('propontis_as', [[T(500), 'PV'], [T(498, 6), 'I'], [T(496), 'PV'], [T(478), 'AL'], [T(411, 6), 'SL'], [T(410, 4), 'AL'], [T(405, 10), 'SL']]);
  set('propontis_eu', [[T(500), 'PV'], [T(498, 6), 'I'], [T(493, 6), 'PV'], [T(478, 6), 'H'], [T(477), 'AL'], [T(440, 6), 'I'], [T(439, 6), 'AL'], [T(411, 6), 'SL'], [T(408, 9), 'AL'], [T(405, 10), 'SL']]);

  // Inseln der Ägäis
  set('samos', [[T(500), 'PV'], [T(499, 9), 'I'], [T(494, 8), 'PV'], [T(479, 8), 'H'], [T(477), 'AL'], [T(440, 5), 'I'], [T(439, 5), 'AL'], [T(404, 9), 'SL']]);
  set('chios', [[T(500), 'PV'], [T(499, 9), 'I'], [T(494, 9), 'PV'], [T(479, 9), 'H'], [T(477), 'AL'], [T(412, 5), 'SL']]);
  set('lesbos', [[T(500), 'PV'], [T(499, 9), 'I'], [T(494, 9), 'PV'], [T(479, 9), 'H'], [T(477), 'AL'], [T(428, 6), 'I'], [T(427, 7), 'AL'], [T(405, 10), 'SL']]);
  set('rhodos', [[T(500), 'PV'], [T(477), 'AL'], [T(411, 1), 'SL']]);
  set('dodekanes', [[T(500), 'PV'], [T(477), 'AL'], [T(405, 10), 'SL']]);
  set('kykladen', [[T(500), 'N'], [T(490, 6), 'PV'], [T(479, 9), 'H'], [T(477), 'AL'], [T(470, 6), 'I'], [T(469, 6), 'AL'], [T(405, 10), 'SL']]);
  set('sporaden', [[T(500), 'N'], [T(480, 9), 'PV'], [T(479, 9), 'N'], [T(476), 'A'], [T(405, 10), 'SL']]);
  set('nordaegaeis', [[T(500), 'PV'], [T(479, 9), 'H'], [T(477), 'A'], [T(405, 10), 'SL']]);
  set('thasos', [[T(500), 'N'], [T(491, 6), 'PV'], [T(479, 9), 'N'], [T(477), 'AL'], [T(465, 6), 'I'], [T(463, 6), 'AL'], [T(411, 7), 'SL'], [T(407, 6), 'AL'], [T(405, 10), 'SL']]);
  set('melos', [[T(500), 'N'], [T(416, 12), 'A'], [T(405, 10), 'SL']]);
  set('thera', [[T(500), 'N']]);
  set('kreta', [[T(500), 'N']]);
  set('aigina', [[T(500), 'N'], [T(491, 6), 'PV'], [T(481, 10), 'H'], [T(478, 7), 'N'], [T(457, 6), 'AL'], [T(431, 6), 'A'], [T(405, 10), 'SL']]);
  set('euboia', [[T(500), 'N'], [T(498, 3), 'AL'], [T(490, 9), 'N'], [T(481, 10), 'H'], [T(477), 'AL'], [T(446, 7), 'I'], [T(446, 10), 'AL'], [T(411, 9), 'SL']]);

  // Thrakien, Makedonien, Chalkidike
  set('makedonien', [[T(500), 'PV'], [T(479, 9), '-']]);
  set('thrakien_kueste', [[T(500), 'PV'], [T(476, 6), 'AL'], [T(405, 10), 'SL']]);
  set('chalkidike', [[T(500), 'N'], [T(492, 6), 'PV'], [T(479, 9), 'N'], [T(477), 'AL'], [T(432, 5), 'SL']]);
  set('amphipolis', [[T(500), '-'], [T(437), 'A'], [T(424, 12), 'SL']]);
  set('chersones', [[T(500), 'A'], [T(493, 6), 'PV'], [T(478, 3), 'A'], [T(405, 10), 'SL']]);
  set('thrakien', [[T(500), '-']]);

  // Griechisches Festland
  set('attika', [[T(500), 'A'], [T(480, 9), 'P'], [T(480, 11), 'A'], [T(479, 6), 'P'], [T(479, 8), 'A']]);
  set('dekeleia', [[T(500), 'A'], [T(480, 9), 'P'], [T(480, 11), 'A'], [T(479, 6), 'P'], [T(479, 8), 'A'], [T(413, 3), 'S'], [T(404, 5), 'A']]);
  set('plataiai', [[T(500), 'AL'], [T(481, 10), 'H'], [T(478, 7), 'AL'], [T(427, 8), 'SL']]);
  set('lakonien', [[T(500), 'S']]);
  set('messenien', [[T(500), 'S'], [T(464, 6), 'I'], [T(455, 6), 'S']]);
  set('pylos', [[T(500), 'S'], [T(425, 5), 'A'], [T(409, 6), 'S']]);
  set('korinth akte', [[T(500), 'SL'], [T(481, 10), 'H'], [T(478, 7), 'SL']]);
  set('megaris', [[T(500), 'SL'], [T(481, 10), 'H'], [T(478, 7), 'SL'], [T(460, 6), 'AL'], [T(446, 7), 'SL']]);
  set('arkadien', [[T(500), 'SL'], [T(481, 10), 'H'], [T(478, 7), 'SL']]);
  set('mantineia', [[T(500), 'SL'], [T(481, 10), 'H'], [T(478, 7), 'SL'], [T(420, 7), 'AL'], [T(418, 9), 'SL']]);
  set('elis', [[T(500), 'SL'], [T(481, 10), 'H'], [T(478, 7), 'SL'], [T(420, 7), 'AL'], [T(418, 9), 'SL']]);
  set('achaia', [[T(500), 'N'], [T(455), 'AL'], [T(446, 7), 'N'], [T(417), 'SL']]);
  set('argos', [[T(500), 'N'], [T(461, 6), 'AL'], [T(451), 'N'], [T(420, 7), 'AL'], [T(418, 9), 'SL'], [T(417, 6), 'AL']]);
  set('boiotien', [[T(500), 'N'], [T(480, 8.6), 'PV'], [T(479, 9), 'N'], [T(457, 6), 'SL'], [T(457, 9), 'AL'], [T(447, 6), 'SL']]);
  set('phokis', [[T(500), 'N'], [T(481, 10), 'H'], [T(480, 8.6), 'PV'], [T(479, 9), 'N'], [T(457, 9), 'AL'], [T(447, 6), 'N'], [T(431, 3), 'SL']]);
  set('lokris', [[T(500), 'N'], [T(481, 10), 'H'], [T(480, 8.6), 'PV'], [T(479, 9), 'N'], [T(457, 9), 'AL'], [T(447, 6), 'N'], [T(431, 3), 'SL']]);
  set('thessalien', [[T(500), 'N'], [T(480, 6), 'PV'], [T(479, 9), 'N'], [T(461, 6), 'AL'], [T(457, 6), 'N']]);
  set('aitolien', [[T(500), 'N']]);
  set('naupaktos', [[T(500), 'N'], [T(456), 'A']]);
  set('akarnanien', [[T(500), 'N'], [T(432), 'AL']]);
  set('kerkyra', [[T(500), 'N'], [T(433, 8), 'AL']]);
  set('leukas ambrakia', [[T(500), 'N'], [T(481, 10), 'H'], [T(478, 7), 'N'], [T(435, 6), 'SL']]);
  set('kephallenia', [[T(500), 'N'], [T(431, 6), 'AL']]);
  set('epirus illyrer inner_balkan skythen kaukasus arabien libyen karthago italien punisch_sizilien', [[T(500), '-']]);
  set('kyrene', [[T(500), 'N']]);

  // Sizilien und Unteritalien
  set('syrakus', [[T(500), 'N'], [T(415, 7), 'SL']]);
  set('sizilien_sued selinous sizilien_mitte', [[T(500), 'N'], [T(414, 8), 'SL']]);
  set('sizilien_chalkid', [[T(500), 'N'], [T(427, 7), 'AL'], [T(424, 7), 'N'], [T(415, 8), 'AL'], [T(413, 10), 'N']]);
  set('segesta', [[T(500), '-'], [T(416, 6), 'AL'], [T(413, 10), '-']]);
  set('rhegion', [[T(500), 'N'], [T(427, 7), 'AL'], [T(415, 7), 'N']]);
  set('grossgriechenland', [[T(500), 'N']]);

  // ---------- Vorgeschichte 560–500 v. Chr.: frühere Einträge vor den Stand von 500 setzen ----------
  const pre = (ids, list) => ids.split(' ').forEach(id => { R[id] = list.concat(R[id] || []); });
  pre('lydien phrygien', [[T(560), 'LY'], [T(547, 11), 'P']]);
  pre('ionien aiolis troas propontis_as', [[T(560), 'LY'], [T(547, 11), 'I'], [T(545), 'PV']]);
  pre('karien_kueste', [[T(560), 'LY'], [T(545), 'PV']]);
  pre('karien', [[T(560), 'LY'], [T(545), 'P']]);
  pre('lykien', [[T(560), 'N'], [T(545), 'P']]);
  pre('anatolien', [[T(560), 'ME'], [T(550, 6), 'P']]);
  pre('kilikien', [[T(560), 'N'], [T(539), 'PV']]);
  pre('levante', [[T(560), 'BA'], [T(539, 10), 'P']]);
  pre('mesopotamien', [[T(560), 'BA'], [T(539, 10), 'P'], [T(522, 10), 'I'], [T(521, 11), 'P']]);
  pre('aegypten', [[T(560), 'AE'], [T(525, 5), 'P']]);
  pre('kypros', [[T(560), 'AE'], [T(526), 'P']]);
  pre('samos', [[T(560), 'N'], [T(517), 'PV']]);
  pre('chios lesbos', [[T(560), 'N'], [T(545), 'PV']]);
  pre('rhodos dodekanes', [[T(560), 'N'], [T(510), 'PV']]);
  pre('propontis_eu', [[T(560), 'N'], [T(513, 4), 'PV']]);
  pre('thrakien_kueste', [[T(560), '-'], [T(512), 'PV']]);
  pre('makedonien', [[T(560), '-'], [T(510), 'PV']]);
  pre('nordaegaeis', [[T(560), 'N'], [T(511), 'PV']]);
  // neue Gebiete im Osten und Süden
  set('medien armenien', [[T(560), 'ME'], [T(550, 6), 'P'], [T(522, 10), 'I'], [T(521, 6), 'P']]);
  set('hyrkanien', [[T(560), 'ME'], [T(550, 6), 'P'], [T(522, 10), 'I'], [T(521, 4), 'P']]);
  set('persis', [[T(560), 'P'], [T(522, 10), 'I'], [T(521, 7), 'P']]);
  set('elam', [[T(560), 'N'], [T(539, 10), 'P'], [T(522, 10), 'I'], [T(521, 2), 'P']]);
  set('aegypten_ober', [[T(560), 'AE'], [T(525, 5), 'P'], [T(486, 9), 'I'], [T(484, 6), 'P'], [T(460, 3), 'I'], [T(454, 6), 'P'], [T(404, 6), 'I']]);
  set('kyrene', [[T(560), 'N'], [T(525, 6), 'PV'], [T(480), 'N']]);
  set('libyen', [[T(560), '-'], [T(525, 6), 'PV'], [T(480), '-']]);
  set('skythen skythen_nord', [[T(560), 'SK']]);
  set('wueste_iran nubien ostwueste libysche_wueste arabien_sued kaspi_west', [[T(560), '-']]);

  // ---------- Beschriftungen ----------
  // [lon, lat, Text, Art, ab Zoom]   Art: power | people | region | sea | small
  const LABELS = [
    [36.5, 38.2, 'PERSERREICH', 'power', 0],
    [48.6, 35.4, 'MEDIEN', 'people', 0.6],
    [52.6, 29.2, 'PERSIS', 'people', 0.6],
    [48.8, 31.4, 'Elam', 'region', 1],
    [54.4, 37.2, 'Hyrkanien', 'region', 1.1],
    [54.2, 41.6, 'Massageten', 'people', 0.7],
    [44.0, 39.9, 'Armenien', 'region', 1.1],
    [31.9, 26.4, 'Oberägypten', 'region', 1.1],
    [31.2, 23.9, 'Kusch (Nubien)', 'region', 0.9],
    [34.5, 47.4, 'Skythen', 'region', 0.8],
    [50.6, 27.4, 'Persischer Golf', 'sea', 0.7],
    [51.0, 41.0, 'Kaspisches Meer', 'sea', 0.6],
    [37.6, 24.0, 'Rotes Meer', 'sea', 0.8],
    [33.8, 39.6, 'Kappadokien', 'region', 1.6],
    [30.4, 39.2, 'Phrygien', 'region', 1.6],
    [28.6, 38.75, 'Lydien', 'region', 2.2],
    [28.6, 37.45, 'Karien', 'region', 2.6],
    [29.9, 36.65, 'Lykien', 'region', 2.6],
    [34.4, 37.15, 'Kilikien', 'region', 1.6],
    [36.4, 34.1, 'Phönikien', 'region', 1.6],
    [43.0, 33.5, 'Babylonien', 'region', 1.2],
    [42.6, 36.6, 'Assyrien', 'region', 1.4],
    [33.5, 41.2, 'Paphlagonien', 'region', 1.6],
    [30.2, 40.45, 'Bithynien', 'region', 2],
    [31.0, 30.35, 'ÄGYPTEN', 'people', 0.8],
    [40.5, 30.8, 'Araber', 'people', 1],
    [26.5, 30.6, 'Libyer', 'people', 1],
    [21.7, 32.35, 'Kyrene', 'region', 1.4],
    [11.4, 34.7, 'Karthager', 'people', 1],
    [32.5, 46.0, 'SKYTHEN', 'people', 0.8],
    [42.8, 42.6, 'Kolcher', 'people', 1.2],
    [25.8, 42.3, 'THRAKER', 'people', 0.9],
    [22.0, 40.85, 'MAKEDONIEN', 'people', 1.2],
    [19.2, 42.3, 'ILLYRER', 'people', 1],
    [20.45, 39.95, 'Epirus', 'region', 2.2],
    [15.2, 41.4, 'ITALIKER', 'people', 1],
    [12.4, 43.2, 'Etrusker', 'people', 1.2],
    [16.4, 39.4, 'Großgriechenland', 'region', 2.2],
    [14.2, 37.55, 'Sizilien', 'region', 2.2],
    [27.05, 38.15, 'Ionien', 'region', 2.4],
    [27.15, 39.1, 'Aiolis', 'region', 3],
    [26.85, 39.95, 'Troas', 'region', 3],
    [22.2, 39.45, 'Thessalien', 'region', 2.6],
    [21.55, 38.72, 'Aitolien', 'region', 4],
    [21.05, 38.82, 'Akarnanien', 'region', 4.5],
    [22.45, 38.58, 'Phokis', 'region', 5],
    [23.1, 38.42, 'Boiotien', 'region', 4.5],
    [23.85, 38.05, 'Attika', 'region', 4],
    [24.05, 38.6, 'Euboia', 'region', 4],
    [22.0, 37.65, 'Arkadien', 'region', 5],
    [22.65, 36.85, 'Lakonien', 'region', 4.5],
    [21.85, 37.18, 'Messenien', 'region', 5],
    [21.92, 38.17, 'Achaia', 'region', 5.5],
    [21.45, 37.75, 'Elis', 'region', 5.5],
    [22.68, 37.55, 'Argolis', 'region', 5.5],
    [22.0, 37.0, 'PELOPONNES', 'big', 2.6],
    [23.6, 40.25, 'Chalkidike', 'region', 4],
    [25.15, 37.2, 'Kykladen', 'region', 3],
    [24.9, 35.05, 'Kreta', 'region', 2.4],
    [33.2, 35.25, 'Zypern', 'region', 1.6],
    [25.0, 38.5, 'Ägäisches Meer', 'sea', 1.8],
    [19.6, 37.9, 'Ionisches Meer', 'sea', 1.6],
    [24.5, 34.2, 'Mittelmeer', 'sea', 0],
    [33.5, 43.4, 'Schwarzes Meer', 'sea', 0],
    [15.8, 43.0, 'Adria', 'sea', 1.2],
    [28.0, 40.72, 'Propontis', 'sea', 3.2],
    [26.45, 40.2, 'Hellespont', 'sea', 4.5],
    [24.6, 36.2, 'Kretisches Meer', 'sea', 2.6]
  ];

  // ---------- Städte und Orte ----------
  // [id, lon, lat, Name, Rang(1 wichtig..3 klein), Hinweis]
  const PLACES = [
    ['athen', 23.727, 37.972, 'Athen', 1, 'Größte Stadt Griechenlands, Demokratie seit 508 v. Chr.'],
    ['sparta', 22.43, 37.075, 'Sparta', 1, 'Kriegerstaat auf der Peloponnes mit zwei Königen'],
    ['theben', 23.32, 38.32, 'Theben', 2, 'Führende Stadt Boiotiens'],
    ['korinth', 22.88, 37.905, 'Korinth', 2, 'Reiche Handelsstadt am Isthmos, Verbündete Spartas'],
    ['argos', 22.72, 37.63, 'Argos', 2, 'Alte Rivalin Spartas'],
    ['megara', 23.345, 37.996, 'Megara', 3, ''],
    ['plataiai', 23.27, 38.215, 'Plataiai', 2, 'Kleine Stadt, treue Verbündete Athens'],
    ['delphi', 22.5, 38.48, 'Delphi', 2, 'Heiligtum mit dem berühmten Orakel des Apollon'],
    ['olympia', 21.63, 37.64, 'Olympia', 3, 'Heiligtum des Zeus, Olympische Spiele'],
    ['marathon', 23.97, 38.15, 'Marathon', 2, ''],
    ['thermopylai', 22.54, 38.8, 'Thermopylen', 2, 'Enger Pass zwischen Gebirge und Meer'],
    ['salamis', 23.5, 37.95, 'Salamis', 2, 'Insel vor Athen'],
    ['artemision', 23.25, 39.0, 'Artemision', 3, 'Kap im Norden Euboias'],
    ['eretria', 23.79, 38.39, 'Eretria', 2, ''],
    ['chalkis', 23.6, 38.46, 'Chalkis', 3, ''],
    ['aigina_s', 23.48, 37.75, 'Aigina', 3, 'Insel und Handelsstadt, Rivalin Athens'],
    ['milet', 27.28, 37.53, 'Milet', 1, 'Reichste Stadt Ioniens'],
    ['ephesos', 27.34, 37.94, 'Ephesos', 2, ''],
    ['sardes', 28.04, 38.48, 'Sardes', 1, 'Sitz des persischen Statthalters (Satrap)'],
    ['phokaia', 26.75, 38.67, 'Phokaia', 3, ''],
    ['smyrna', 27.14, 38.42, 'Smyrna', 3, ''],
    ['lade', 27.22, 37.5, 'Lade', 3, 'Kleine Insel vor Milet'],
    ['mykale', 27.18, 37.66, 'Mykale', 2, 'Gebirge gegenüber von Samos'],
    ['samos_s', 26.95, 37.69, 'Samos', 2, ''],
    ['chios_s', 26.14, 38.37, 'Chios', 3, ''],
    ['mytilene', 26.56, 39.1, 'Mytilene', 2, 'Hauptstadt von Lesbos'],
    ['halikarnassos', 27.42, 37.04, 'Halikarnassos', 3, 'Heimat des Geschichtsschreibers Herodot'],
    ['byzantion', 28.98, 41.01, 'Byzantion', 2, 'Heute Istanbul'],
    ['sestos', 26.4, 40.23, 'Sestos', 3, ''],
    ['abydos', 26.41, 40.19, 'Abydos', 3, ''],
    ['lampsakos', 26.69, 40.35, 'Lampsakos', 3, ''],
    ['aigospotamoi', 26.58, 40.33, 'Aigospotamoi', 3, '„Ziegenflüsse“'],
    ['kyzikos', 27.88, 40.39, 'Kyzikos', 3, ''],
    ['amphipolis', 23.85, 40.82, 'Amphipolis', 2, 'Athenische Kolonie am Strymon'],
    ['potidaia', 23.32, 40.19, 'Poteidaia', 3, ''],
    ['abdera', 24.98, 40.95, 'Abdera', 3, ''],
    ['doriskos', 26.0, 40.9, 'Doriskos', 3, ''],
    ['athos', 24.33, 40.16, 'Athos', 3, 'Gefährliches Kap mit hohem Berg'],
    ['naxos', 25.38, 37.1, 'Naxos', 2, 'Größte Insel der Kykladen'],
    ['delos', 25.27, 37.4, 'Delos', 2, 'Heilige Insel des Apollon'],
    ['melos_s', 24.42, 36.72, 'Melos', 3, ''],
    ['pylos_s', 21.67, 36.92, 'Pylos', 3, ''],
    ['mantineia_s', 22.39, 37.62, 'Mantineia', 3, ''],
    ['tegea', 22.42, 37.46, 'Tegea', 3, ''],
    ['naupaktos_s', 21.83, 38.39, 'Naupaktos', 3, ''],
    ['kerkyra_s', 19.92, 39.62, 'Kerkyra', 2, 'Heute Korfu, große Seemacht'],
    ['epidamnos', 19.45, 41.31, 'Epidamnos', 3, ''],
    ['delion', 23.6, 38.36, 'Delion', 3, ''],
    ['tanagra', 23.53, 38.32, 'Tanagra', 3, ''],
    ['dekeleia_s', 23.78, 38.17, 'Dekeleia', 3, ''],
    ['syrakus', 15.29, 37.07, 'Syrakus', 1, 'Mächtigste Stadt Siziliens'],
    ['katane', 15.09, 37.5, 'Katane', 3, ''],
    ['segesta_s', 12.84, 37.94, 'Segesta', 3, ''],
    ['himera', 13.82, 37.97, 'Himera', 3, ''],
    ['rhegion_s', 15.65, 38.11, 'Rhegion', 3, ''],
    ['taras', 17.24, 40.47, 'Taras', 3, 'Heute Tarent'],
    ['rom', 12.49, 41.89, 'Rom', 3, 'Damals eine junge Republik'],
    ['karthago', 10.32, 36.85, 'Karthago', 3, ''],
    ['memphis', 31.25, 29.85, 'Memphis', 2, ''],
    ['salamis_z', 33.9, 35.18, 'Salamis (Zypern)', 3, ''],
    ['kition', 33.63, 34.92, 'Kition', 3, ''],
    ['eurymedon', 31.18, 36.84, 'Eurymedon', 3, 'Fluss in Pamphylien'],
    ['tyros', 35.2, 33.27, 'Tyros', 3, 'Phönikische Hafenstadt'],
    ['sidon', 35.37, 33.56, 'Sidon', 3, 'Phönikische Hafenstadt'],
    ['babylon', 44.42, 32.54, 'Babylon', 2, 'Eine der Hauptstädte des Perserreichs'],
    ['larisa', 22.42, 39.64, 'Larisa', 3, ''],
    ['susa', 48.25, 32.19, 'Susa', 1, 'Residenz der persischen Großkönige'],
    ['pasargadai', 53.18, 30.20, 'Pasargadai', 2, 'Hauptstadt des Kyros, hier liegt sein Grab'],
    ['persepolis', 52.89, 29.93, 'Persepolis', 2, 'Prachtstadt, ab 518 v. Chr. von Dareios erbaut'],
    ['ekbatana', 48.52, 34.80, 'Ekbatana', 2, 'Hauptstadt der Meder'],
    ['behistun', 47.44, 34.39, 'Behistun', 3, 'Felsinschrift des Dareios'],
    ['pteria', 34.84, 39.75, 'Pteria', 3, ''],
    ['opis', 44.50, 33.36, 'Opis', 3, ''],
    ['jerusalem', 35.21, 31.78, 'Jerusalem', 3, '538 v. Chr. dürfen die Juden zurückkehren'],
    ['pelusion', 32.55, 31.04, 'Pelusion', 3, 'Grenzfestung Ägyptens'],
    ['theben_ae', 32.65, 25.70, 'Theben (Ägypten)', 3, ''],
    ['siwa', 25.52, 29.20, 'Siwa', 3, 'Oase mit dem Orakel des Ammon'],
    ['kyrene_s', 21.86, 32.82, 'Kyrene', 2, 'Griechische Stadt in Libyen'],
    ['barka', 20.90, 32.50, 'Barka', 3, ''],
    ['chalkedon', 29.03, 40.99, 'Chalkedon', 3, ''],
    ['donau', 28.30, 45.30, 'Donaubrücke', 3, 'Hier ließ Dareios eine Schiffsbrücke bauen']
  ];

  // ---------- Feldzüge und Seewege ----------
  // f = Partei (Farbe), sea = gestrichelt
  const ROUTES = {
    kyros547: { f: 'P', pts: [[48.52, 34.8], [46.5, 35.6], [44.0, 36.2], [41.0, 37.2], [38.5, 38.5], [36.5, 39.3], [34.84, 39.75], [32.5, 39.5], [30.0, 38.8], [28.04, 38.48]] },
    kyros539: { f: 'P', pts: [[48.52, 34.8], [46.5, 34.2], [44.5, 33.36], [44.3, 33.0], [44.42, 32.54]] },
    kambyses525: { f: 'P', pts: [[44.42, 32.54], [41.5, 34.8], [38.5, 35.6], [36.3, 34.2], [35.2, 32.5], [34.45, 31.5], [32.55, 31.04], [31.25, 29.95]] },
    kambyses524: { f: 'P', pts: [[31.25, 29.85], [31.0, 28.0], [31.6, 26.8], [32.65, 25.7], [32.9, 24.5], [32.6, 23.6]] },
    siwa524: { f: 'P', pts: [[32.65, 25.7], [30.5, 25.5], [28.5, 27.0], [26.8, 28.3]] },
    koenigsstrasse: { f: 'P', pts: [[28.04, 38.48], [30.0, 38.8], [32.5, 39.5], [34.84, 39.75], [36.5, 39.0], [38.5, 38.4], [40.5, 37.4], [42.5, 36.8], [44.0, 36.19], [45.5, 35.0], [46.5, 34.0], [47.5, 33.0], [48.25, 32.19]] },
    skythen513: { f: 'P', pts: [[28.04, 38.48], [29.0, 40.2], [29.03, 40.99], [28.7, 41.3], [27.7, 42.2], [27.8, 43.3], [28.3, 44.4], [28.3, 45.3], [29.8, 46.3], [32.0, 46.8], [35.0, 47.4], [37.5, 47.6], [35.5, 46.7], [32.5, 46.3], [29.8, 45.8], [28.3, 45.3], [27.5, 44.0], [26.8, 42.5], [26.5, 41.2], [26.4, 40.25]] },
    skythenflotte513: { f: 'PV', sea: true, pts: [[26.95, 37.6], [26.0, 38.8], [26.1, 40.0], [27.5, 40.6], [29.0, 41.1], [29.6, 42.5], [29.4, 44.0], [29.6, 45.0], [28.5, 45.3]] },
    barka513: { f: 'P', pts: [[31.25, 29.95], [29.92, 31.0], [27.2, 31.3], [25.1, 31.6], [23.6, 32.1], [21.86, 32.82], [20.9, 32.5]] },
    megabazos512: { f: 'P', pts: [[26.4, 40.25], [26.0, 40.9], [25.0, 40.98], [24.0, 41.0], [23.6, 41.4], [22.8, 41.2]] },
    naxos499: { f: 'PV', sea: true, pts: [[27.28, 37.53], [26.6, 37.35], [25.9, 37.15], [25.5, 37.1]] },
    sardes498: { f: 'A', sea: true, pts: [[23.65, 37.93], [24.2, 37.62], [25.2, 37.75], [26.5, 37.95], [27.25, 37.95], [27.7, 38.25], [28.0, 38.46]] },
    lade494: { f: 'P', sea: true, pts: [[35.0, 36.5], [32.0, 36.0], [29.0, 36.2], [27.8, 36.8], [27.3, 37.4]] },
    mardonios492: { f: 'P', pts: [[26.42, 40.17], [26.55, 40.5], [26.0, 40.88], [25.0, 40.98], [23.9, 40.85], [22.95, 40.64]] },
    athos492: { f: 'P', sea: true, pts: [[26.2, 40.05], [25.4, 40.55], [24.8, 40.55], [24.45, 40.2]] },
    datis490: { f: 'P', sea: true, pts: [[34.6, 36.55], [31.8, 35.95], [29.0, 36.05], [27.6, 36.7], [26.85, 37.6], [25.55, 37.1], [25.28, 37.38], [24.6, 37.75], [24.42, 38.0], [23.98, 38.3], [23.82, 38.37]] },
    marathon490: { f: 'P', sea: true, pts: [[23.82, 38.36], [23.95, 38.25], [24.02, 38.14]] },
    lauf490: { f: 'A', pts: [[23.73, 37.98], [23.35, 38.0], [22.88, 37.9], [22.6, 37.72], [22.42, 37.48], [22.43, 37.08]] },
    xerxes480: { f: 'P', pts: [[28.04, 38.48], [27.4, 39.4], [26.6, 40.0], [26.42, 40.2], [26.5, 40.42], [26.3, 40.75], [26.0, 40.9], [25.0, 40.98], [23.9, 40.82], [22.95, 40.64], [22.45, 40.15], [22.42, 39.64], [22.35, 39.1], [22.54, 38.8]] },
    xerxesflotte480: { f: 'P', sea: true, pts: [[26.3, 40.05], [25.9, 40.45], [25.0, 40.75], [24.3, 40.55], [23.95, 40.42], [23.7, 40.1], [23.2, 40.05], [22.9, 40.5], [23.05, 40.0], [23.3, 39.35], [23.15, 39.12]] },
    athen480: { f: 'P', pts: [[22.54, 38.8], [22.85, 38.55], [23.32, 38.32], [23.6, 38.15], [23.73, 37.98]] },
    flucht480: { f: 'A', sea: true, pts: [[23.65, 37.93], [23.5, 37.92]] },
    rueckzug480: { f: 'P', pts: [[23.73, 37.98], [23.3, 38.33], [22.6, 38.8], [22.42, 39.64], [22.9, 40.64], [24.9, 40.97], [26.2, 40.85], [26.42, 40.2]] },
    mardonios479: { f: 'P', pts: [[22.42, 39.64], [22.6, 38.9], [23.2, 38.4], [23.7, 38.0], [23.45, 38.18], [23.3, 38.24]] },
    mykale479: { f: 'H', sea: true, pts: [[23.5, 37.73], [24.5, 37.5], [25.27, 37.42], [26.3, 37.55], [26.95, 37.66], [27.15, 37.68]] },
    sestos479: { f: 'A', sea: true, pts: [[27.15, 37.7], [26.4, 38.4], [26.1, 39.4], [26.2, 40.0], [26.38, 40.2]] },
    eurymedon466: { f: 'A', sea: true, pts: [[27.4, 36.68], [28.5, 36.55], [29.8, 36.2], [30.6, 36.5], [31.15, 36.8]] },
    aegypten460: { f: 'A', sea: true, pts: [[33.2, 34.9], [32.3, 32.6], [31.5, 31.55], [31.2, 30.6], [31.25, 29.95]] },
    sybota433: { f: 'SL', sea: true, pts: [[22.85, 38.2], [21.8, 38.33], [21.05, 38.3], [20.6, 38.5], [20.35, 39.0], [20.2, 39.38]] },
    archidamos431: { f: 'S', pts: [[22.43, 37.07], [22.42, 37.45], [22.62, 37.75], [22.95, 37.93], [23.35, 38.0], [23.54, 38.04], [23.73, 38.08]] },
    brasidas424: { f: 'S', pts: [[22.9, 37.9], [23.3, 38.05], [23.1, 38.4], [22.55, 38.85], [22.42, 39.64], [22.55, 40.4], [23.0, 40.6], [23.85, 40.42], [23.85, 40.8]] },
    sizilien415: { f: 'A', sea: true, pts: [[23.62, 37.92], [23.35, 37.5], [23.2, 36.42], [22.35, 36.35], [21.6, 36.75], [21.15, 37.6], [20.8, 38.25], [20.5, 38.95], [20.0, 39.5], [19.2, 39.9], [18.4, 39.85], [17.2, 39.05], [16.4, 38.4], [15.72, 38.05], [15.3, 37.82], [15.15, 37.48], [15.32, 37.08]] },
    gylippos414: { f: 'S', sea: true, pts: [[20.65, 38.75], [19.3, 39.6], [18.3, 40.1], [17.25, 40.4], [16.7, 39.4], [16.15, 38.6], [15.6, 38.25], [14.8, 38.15], [13.85, 38.0]] },
    gylippos414b: { f: 'S', pts: [[13.85, 37.97], [14.4, 37.6], [14.9, 37.25], [15.22, 37.1]] },
    lysander405: { f: 'S', sea: true, pts: [[27.3, 37.95], [26.6, 38.5], [26.2, 39.3], [26.15, 39.95], [26.45, 40.22], [26.69, 40.34]] },
    lysander404: { f: 'S', sea: true, pts: [[26.4, 40.1], [25.4, 39.4], [24.65, 38.3], [24.15, 37.62], [23.6, 37.88]] }
  };

  // ---------- Ereignisse ----------
  // c: Abschnitt, k: Art (land, see, belagerung, aufstand, vertrag, politik, brand, feldzug, seuche, kultur)
  // z: Zoom (1 = ganze Karte), at: Ort [lon, lat], key: Teil der geführten Tour
  const EVENTS = [
    // ===== Aufstieg Persiens =====
    { id: 'kyros550', t: T(550, 6), c: 'perserreich', k: 'land', key: true, title: 'Kyros stürzt die Meder', date: 'um 550 v. Chr.',
      at: [48.52, 34.8], z: 1.3,
      text: 'Die Perser leben im Süden des heutigen Iran und müssen dem mächtigen Reich der Meder gehorchen. Ihr König Kyros II. erhebt sich gegen den Mederkönig Astyages, seinen eigenen Großvater. Das Heer der Meder läuft zu Kyros über. Er erobert die Hauptstadt Ekbatana und übernimmt das ganze Mederreich.',
      sides: [{ f: 'P', who: 'Perser', lead: 'Kyros II.', force: 'unbekannt' }, { f: 'ME', who: 'Meder', lead: 'Astyages', force: 'unbekannt' }],
      result: 'Das Perserreich der Achaimeniden entsteht.', folge: 'In nur 30 Jahren wird daraus das größte Reich, das die Welt bis dahin gesehen hat.' },
    { id: 'kroisos547', t: T(547, 11), c: 'perserreich', k: 'feldzug', key: true, title: 'Kroisos verliert sein Reich', date: '547/546 v. Chr.',
      at: [28.04, 38.48], z: 1.5, route: 'kyros547',
      text: 'Kroisos, der König der Lyder, ist so reich, dass man noch heute „reich wie Krösus“ sagt. Er fragt das Orakel von Delphi, ob er Persien angreifen soll. Die Antwort: Wenn er den Grenzfluss Halys überschreite, werde er ein großes Reich zerstören. Kroisos greift an, doch nach einer unentschiedenen Schlacht bei Pteria verfolgt ihn Kyros bis Sardes und erobert die Stadt.',
      sides: [{ f: 'P', who: 'Perser', lead: 'Kyros II.', force: 'unbekannt' }, { f: 'LY', who: 'Lyder', lead: 'Kroisos', force: 'unbekannt' }],
      result: 'Das große Reich, das Kroisos zerstörte, war sein eigenes.', folge: 'Persien grenzt nun direkt an die griechischen Städte an der Küste.' },
    { id: 'ionien545', t: T(545), c: 'perserreich', k: 'belagerung', key: true, title: 'Die Perser erobern Ionien', date: '546–545 v. Chr.',
      at: [27.0, 38.3], z: 3.2,
      text: 'Die Ionier hatten Kyros ihre Hilfe verweigert. Sie bitten Sparta um Unterstützung, doch Sparta schickt nur einen Boten mit einer Warnung, über die Kyros lacht. Sein Feldherr Harpagos erobert eine griechische Stadt nach der anderen mit hohen Erdwällen. Die Bewohner von Phokaia fliehen lieber übers Meer nach Westen, die von Teos gründen Abdera in Thrakien.',
      result: 'Ionien, Karien und Lykien werden persisch.', folge: 'Die Ionier müssen nun dem Großkönig Abgaben zahlen. Das ist die Wurzel des späteren Ionischen Aufstands.' },
    { id: 'babylon539', t: T(539, 10), c: 'perserreich', k: 'politik', key: true, title: 'Kyros erobert Babylon', date: 'Oktober 539 v. Chr.',
      at: [44.42, 32.54], z: 2.4, route: 'kyros539',
      text: 'Nach einem Sieg bei Opis zieht Kyros fast kampflos in Babylon ein, die größte Stadt der Welt. Der letzte König Nabonid ist bei seinem Volk unbeliebt. Kyros lässt die Tempel bestehen und gibt verschleppten Völkern die Erlaubnis zur Heimkehr. Auch die Juden dürfen ab 538 nach Jerusalem zurückkehren und ihren Tempel wieder aufbauen.',
      result: 'Mesopotamien, Syrien und Palästina gehören zum Perserreich.', folge: 'Die Bibel nennt Kyros deshalb einen „Gesalbten“ Gottes.' },
    { id: 'kyros530', t: T(530, 8), c: 'perserreich', k: 'land', title: 'Kyros fällt gegen die Massageten', date: '530 v. Chr.',
      at: [54.6, 40.3], z: 1.3,
      text: 'Kyros zieht gegen die Massageten, ein Reitervolk östlich des Kaspischen Meeres, das von Königin Tomyris geführt wird. Nach Herodot fällt Kyros in der Schlacht. Er wird in Pasargadai begraben; sein schlichtes Grabmal steht noch heute.',
      result: 'Kyros stirbt. Sein Sohn Kambyses II. wird Großkönig.' },
    { id: 'kambyses525', t: T(525, 5), c: 'perserreich', k: 'land', key: true, title: 'Kambyses erobert Ägypten', date: '525 v. Chr.',
      at: [32.55, 31.04], z: 2.4, route: 'kambyses525',
      text: 'Kambyses zieht mit Heer und Flotte nach Ägypten. Arabische Stämme versorgen sein Heer auf dem Weg durch die Wüste mit Wasser. Bei der Grenzfestung Pelusion besiegt er den Pharao Psammetich III. und erobert Memphis. Daraufhin unterwerfen sich freiwillig auch die Libyer und die griechischen Städte Kyrene und Barka.',
      sides: [{ f: 'P', who: 'Perser', lead: 'Kambyses II.', force: 'unbekannt' }, { f: 'AE', who: 'Ägypter und griechische Söldner', lead: 'Psammetich III.', force: 'unbekannt' }],
      result: 'Ägypten wird eine persische Provinz (Satrapie).' },
    { id: 'kambyses524', t: T(524, 3), c: 'perserreich', k: 'feldzug', title: 'Gescheiterte Feldzüge in der Wüste', date: '524 v. Chr.',
      at: [30.5, 26.5], z: 1.6, route: ['kambyses524', 'siwa524'],
      text: 'Kambyses will noch weiter: nach Kusch (Nubien) im Süden und zur Oase Siwa im Westen. Der Zug nach Süden muss wegen Hungers abgebrochen werden. Das Heer, das nach Siwa geschickt wird, verschwindet nach Herodot spurlos in einem Sandsturm.',
      result: 'Ägypten bleibt die Südgrenze des Reiches.' },
    { id: 'dareios522', t: T(522, 9), c: 'perserreich', k: 'aufstand', key: true, title: 'Dareios wird Großkönig', date: '522–521 v. Chr.',
      at: [47.44, 34.39], z: 1.5,
      text: 'Kambyses stirbt 522 auf dem Rückweg. Ein Mann namens Gaumata, der sich als Bruder des Kambyses ausgibt, übernimmt die Macht. Dareios und sechs andere persische Adlige töten ihn. Dareios wird König, doch fast überall erheben sich die Völker: in Babylon, Medien, Elam, Armenien, Parthien und sogar in Persis. In einem Jahr gewinnt Dareios 19 Schlachten. Seinen Sieg lässt er in einer riesigen Felsinschrift bei Behistun verkünden.',
      result: 'Dareios I. sichert sich das Reich.', folge: 'Die dreisprachige Inschrift von Behistun half Forschern im 19. Jahrhundert, die Keilschrift zu entziffern.' },
    { id: 'samos522', t: T(522, 6), c: 'perserreich', k: 'politik', title: 'Polykrates von Samos', date: '522 und 517 v. Chr.',
      at: [26.95, 37.69], z: 4.5,
      text: 'Polykrates, der Tyrann von Samos, beherrscht mit 100 Kriegsschiffen die Ägäis. Er hat so viel Glück, dass er, so erzählt Herodot, einen kostbaren Ring ins Meer wirft. Doch ein Fisch bringt ihn zurück. 522 lockt ihn der persische Satrap von Sardes in eine Falle und lässt ihn töten. Um 517 erobern die Perser Samos.',
      result: 'Die Perser kommen in der Ägäis voran.' },
    { id: 'reich518', t: T(518), c: 'perserreich', k: 'reform', key: true, title: 'Dareios ordnet das Weltreich', date: 'ab 518 v. Chr.',
      at: [44.0, 36.2], z: 0.9, route: 'koenigsstrasse',
      text: 'Dareios teilt das Reich in etwa 20 Provinzen (Satrapien) mit Statthaltern (Satrapen), die feste Abgaben zahlen. Die Königsstraße verbindet Sardes mit Susa: etwa 2500 Kilometer mit 111 Stationen. Reitende Boten schaffen die Strecke in rund einer Woche. Dareios lässt Goldmünzen prägen, die Dareiken, einen Kanal vom Nil zum Roten Meer graben und beginnt den Bau von Persepolis.',
      result: 'Das Perserreich wird zu einem gut verwalteten Staat.', folge: 'Viele dieser Ideen übernahmen später Alexander der Große und die Römer.' },
    { id: 'skythen513', t: T(513, 4), c: 'perserreich', k: 'feldzug', key: true, title: 'Dareios zieht gegen die Skythen', date: 'um 513 v. Chr.',
      at: [32.0, 46.8], z: 1.5, route: ['skythen513', 'skythenflotte513'],
      text: 'Mit einem großen Heer überquert Dareios den Bosporus auf einer Brücke aus Schiffen. Die ionische Flotte baut eine zweite Brücke über die Donau und bewacht sie. Die Skythen, ein Reitervolk, weichen immer weiter zurück, verbrennen das Gras und vergiften die Brunnen. Sie schicken Dareios rätselhafte Geschenke: einen Vogel, eine Maus, einen Frosch und fünf Pfeile. Die Perser finden keinen Gegner und kehren um.',
      sides: [{ f: 'P', who: 'Perser und Untertanen', lead: 'Dareios I.', force: 'Herodot: 700 000 (stark übertrieben)' }, { f: 'SK', who: 'Skythen', lead: 'Idanthyrsos', force: 'unbekannt' }],
      result: 'Der Feldzug bringt keinen Sieg, aber Thrakien wird persisch.', folge: 'An der Donaubrücke schlug der Athener Miltiades vor, die Brücke abzubrechen. Histiaios von Milet verhinderte das. Beide Namen begegnen uns später wieder.' },
    { id: 'barka513', t: T(513, 9), c: 'perserreich', k: 'belagerung', title: 'Strafzug gegen Barka', date: 'um 513 v. Chr.',
      at: [20.9, 32.5], z: 3, route: 'barka513',
      text: 'In Kyrene und Barka wird König Arkesilaos III., ein Freund der Perser, ermordet. Seine Mutter Pheretime bittet den persischen Statthalter in Ägypten um Hilfe. Ein Heer belagert Barka neun Monate lang und erobert es mit einer List. Viele Bewohner werden bis nach Baktrien verschleppt.',
      result: 'Die Griechen in Libyen bleiben unter persischer Herrschaft.' },
    { id: 'thrakien512', t: T(512), c: 'perserreich', k: 'feldzug', title: 'Thrakien und Makedonien werden persisch', date: '512–510 v. Chr.',
      at: [24.5, 41.0], z: 2.6, route: 'megabazos512',
      text: 'Der Feldherr Megabazos bleibt mit einem Heer in Europa und unterwirft die Thraker an der Küste. Ein anderer Feldherr, Otanes, erobert Byzantion und die Inseln Lemnos und Imbros. Auch König Amyntas von Makedonien gibt „Erde und Wasser“ als Zeichen der Unterwerfung.',
      result: 'Persien steht an der Grenze zu Griechenland.' },
    { id: 'athen508', t: T(508), c: 'perserreich', k: 'reform', key: true, title: 'Athen wird eine Demokratie', date: '510–507 v. Chr.',
      at: [23.727, 37.972], z: 4,
      text: 'In Athen wird 510 der Tyrann Hippias vertrieben. Er flieht zu den Persern. 508/507 gibt Kleisthenes allen männlichen Bürgern das gleiche Stimmrecht in der Volksversammlung: Die Demokratie entsteht. Aus Angst vor Sparta schicken die Athener 507 Gesandte nach Sardes und geben dem Großkönig Erde und Wasser, doch zu Hause will davon bald niemand mehr etwas wissen.',
      result: 'Athen ist frei und selbstbewusst.', folge: 'Der vertriebene Hippias begleitet die Perser 490 nach Marathon.' },
    // ===== Ionischer Aufstand =====
    { id: 'naxos499', t: T(499, 5), c: 'ionisch', k: 'belagerung', key: true, title: 'Angriff auf Naxos scheitert', date: '499 v. Chr.',
      at: [25.4, 37.08], z: 4, route: 'naxos499',
      text: 'Aristagoras, der Tyrann von Milet, will mit persischer Hilfe die reiche Insel Naxos erobern. Nach vier Monaten Belagerung gibt die Flotte auf. Aristagoras hat viel Geld verloren und fürchtet die Strafe der Perser.',
      sides: [{ f: 'PV', who: 'Milet und Perser', lead: 'Aristagoras, Megabates', force: 'ca. 200 Schiffe (Herodot)' }, { f: 'N', who: 'Naxier', lead: '', force: 'unbekannt' }],
      result: 'Die Belagerung scheitert.', folge: 'Um seiner Strafe zu entgehen, ruft Aristagoras zum Aufstand gegen Persien auf.' },
    { id: 'aufstand499', t: T(499, 9), c: 'ionisch', k: 'aufstand', key: true, title: 'Die Ionier erheben sich', date: 'Herbst 499 v. Chr.',
      at: [27.28, 37.53], z: 3.2,
      text: 'Aristagoras legt seine Herrschaft nieder und ruft die griechischen Städte Ioniens zum Aufstand auf. Überall werden die Tyrannen vertrieben, die für die Perser regiert hatten. Die Ionier wollen frei sein und keine Abgaben mehr an den Großkönig zahlen.',
      result: 'Ganz Ionien ist im Aufstand.', folge: 'Die Ionier suchen Hilfe im griechischen Mutterland.' },
    { id: 'hilfe498', t: T(499, 11), c: 'ionisch', k: 'politik', title: 'Sparta sagt nein, Athen sagt ja', date: 'Winter 499/498 v. Chr.',
      at: [23.0, 37.6], z: 3.4,
      text: 'Aristagoras reist nach Griechenland. König Kleomenes von Sparta lehnt ab: Der Weg zum Großkönig dauere drei Monate, das sei viel zu weit. Athen dagegen schickt 20 Schiffe, Eretria auf Euboia schickt 5.',
      result: 'Nur Athen und Eretria helfen.', folge: 'Darum will sich Dareios später an Athen und Eretria rächen.' },
    { id: 'sardes498', t: T(498, 4), c: 'ionisch', k: 'brand', key: true, title: 'Sardes geht in Flammen auf', date: '498 v. Chr.',
      at: [28.04, 38.48], z: 3.6, route: 'sardes498',
      text: 'Ionier, Athener und Eretrier ziehen überraschend nach Sardes, dem Sitz des persischen Statthalters. Die Stadt brennt nieder, auch ein großer Tempel. Die Burg können sie aber nicht erobern. Auf dem Rückweg werden sie bei Ephesos geschlagen, die Athener segeln heim.',
      sides: [{ f: 'I', who: 'Ionier, Athener, Eretrier', lead: 'Aristagoras', force: 'mehrere Tausend' }, { f: 'P', who: 'Perser', lead: 'Artaphernes (Satrap)', force: 'Besatzung der Burg' }],
      result: 'Sardes brennt, aber die Burg hält.', folge: 'Dareios schwört Rache. Herodot erzählt, ein Diener habe ihn jeden Tag beim Essen an die Athener erinnern müssen.' },
    { id: 'ausbreitung498', t: T(498, 7), c: 'ionisch', k: 'aufstand', title: 'Der Aufstand breitet sich aus', date: '498 v. Chr.',
      at: [29.5, 38.3], z: 2.2,
      text: 'Nach dem Brand von Sardes schließen sich viele weitere an: die Städte am Hellespont und Byzantion, die Karer im Süden und fast ganz Zypern. Das Perserreich ist an seiner Westgrenze in Gefahr.',
      result: 'Der Aufstand reicht vom Bosporus bis Zypern.' },
    { id: 'zypern497', t: T(497, 7), c: 'ionisch', k: 'land', title: 'Zypern wird zurückerobert', date: '497 v. Chr.',
      at: [33.9, 35.18], z: 3.5,
      text: 'Ein persisches Heer landet auf Zypern. Bei Salamis auf Zypern siegen die Ionier zwar auf See, doch an Land verlieren die Zyprer. Ihr Anführer Onesilos fällt. Bald ist die ganze Insel wieder persisch.',
      sides: [{ f: 'I', who: 'Zyprer und Ionier', lead: 'Onesilos', force: 'unbekannt' }, { f: 'P', who: 'Perser und Phöniker', lead: 'Artybios', force: 'unbekannt' }],
      result: 'Sieg der Perser an Land.' },
    { id: 'karien496', t: T(496, 6), c: 'ionisch', k: 'land', title: 'Kämpfe in Karien', date: '497–496 v. Chr.',
      at: [28.0, 37.35], z: 3.5,
      text: 'Die Perser erobern die Städte am Hellespont zurück und ziehen nach Karien. Die Karer verlieren zwei große Schlachten, besiegen dann aber die Perser in einem Hinterhalt. Aristagoras flieht nach Thrakien und wird dort getötet.',
      result: 'Der Aufstand verliert an Kraft.' },
    { id: 'lade494', t: T(494, 7), c: 'ionisch', k: 'see', key: true, title: 'Seeschlacht bei Lade', date: 'Sommer 494 v. Chr.',
      at: [27.22, 37.5], z: 5, route: 'lade494',
      text: 'Vor Milet, bei der kleinen Insel Lade, treffen die Flotten aufeinander. Die Ionier sind uneinig. Die Samier und andere fliehen gleich zu Beginn. Die phönikische Flotte der Perser siegt deutlich.',
      sides: [{ f: 'I', who: 'Ionier', lead: 'Dionysios von Phokaia', force: '353 Trieren (Herodot)' }, { f: 'P', who: 'Perser und Phöniker', lead: '', force: 'ca. 600 Schiffe (Herodot)' }],
      result: 'Entscheidender Sieg der Perser.', folge: 'Milet ist jetzt ohne Schutz von der See her.' },
    { id: 'milet494', t: T(494, 9), c: 'ionisch', k: 'brand', key: true, title: 'Milet wird zerstört', date: 'Herbst 494 v. Chr.',
      at: [27.28, 37.53], z: 4.5,
      text: 'Die Perser erobern Milet. Die Männer werden getötet, Frauen und Kinder verschleppt, der Tempel wird verbrannt. In Athen führt der Dichter Phrynichos ein Theaterstück über den Fall von Milet auf. Die Zuschauer weinen, und der Dichter muss eine Strafe zahlen, weil er an das Unglück erinnert hat.',
      result: 'Ende des Ionischen Aufstands.', folge: 'Ionien ist wieder persisch. Jetzt richtet sich der Blick des Großkönigs auf Athen und Eretria.' },
    { id: 'neuordnung493', t: T(493, 6), c: 'ionisch', k: 'politik', title: 'Persien ordnet Ionien neu', date: '493 v. Chr.',
      at: [26.4, 39.4], z: 2.8,
      text: 'Die persische Flotte erobert die Inseln und die Städte am Hellespont zurück. Miltiades, der Athener, der auf der Chersones herrschte, flieht nach Athen. Der Satrap Artaphernes legt die Abgaben neu fest und verpflichtet die Städte, Streit vor Gericht statt mit Waffen zu lösen.',
      result: 'Ruhe in Ionien.' },

    // ===== Perserkriege =====
    { id: 'mardonios492', t: T(492, 6), c: 'perser', k: 'feldzug', key: true, title: 'Mardonios zieht nach Westen', date: '492 v. Chr.',
      at: [24.4, 40.4], z: 3.2, route: ['mardonios492', 'athos492'],
      text: 'Dareios schickt seinen Schwiegersohn Mardonios mit Heer und Flotte nach Europa. Thrakien und Makedonien werden wieder unterworfen. Doch am Berg Athos zerschellt die Flotte in einem Sturm. Mardonios kehrt um.',
      sides: [{ f: 'P', who: 'Perser', lead: 'Mardonios', force: 'Herodot: 300 Schiffe sinken, 20 000 Tote' }],
      result: 'Thrakien und Makedonien sind persisch, der Angriff auf Griechenland fällt aus.' },
    { id: 'erde491', t: T(491, 5), c: 'perser', k: 'politik', title: 'Erde und Wasser', date: '491 v. Chr.',
      at: [23.4, 37.6], z: 3.2,
      text: 'Dareios schickt Boten zu allen Griechen. Sie fordern „Erde und Wasser“, das Zeichen der Unterwerfung. Viele Inseln, darunter Aigina, gehorchen. Athen und Sparta töten die Boten: In Athen wirft man sie in eine Schlucht, in Sparta in einen Brunnen.',
      result: 'Athen und Sparta stellen sich gegen Persien.' },
    { id: 'eretria490', t: T(490, 8), c: 'perser', k: 'brand', key: true, title: 'Datis und Artaphernes: Eretria fällt', date: 'Sommer 490 v. Chr.',
      at: [23.79, 38.39], z: 3, route: 'datis490',
      text: 'Eine persische Flotte segelt quer durch die Ägäis. Naxos wird niedergebrannt, die Kykladen unterwerfen sich, nur die heilige Insel Delos bleibt verschont. Eretria wird nach sechs Tagen Belagerung verraten, geplündert und verbrannt. Die Bewohner werden nach Persien verschleppt.',
      sides: [{ f: 'P', who: 'Perser', lead: 'Datis, Artaphernes (der Jüngere)', force: 'ca. 600 Schiffe (Herodot)' }, { f: 'AL', who: 'Eretrier', lead: '', force: 'unbekannt' }],
      result: 'Eretria ist bestraft. Nun ist Athen an der Reihe.' },
    { id: 'lauf490', t: T(490, 9), c: 'perser', k: 'politik', title: 'Ein Läufer bittet Sparta um Hilfe', date: 'September 490 v. Chr.',
      at: [22.9, 37.55], z: 4, route: 'lauf490',
      text: 'Die Athener schicken den Läufer Pheidippides nach Sparta, etwa 240 Kilometer weit. Er kommt schon am nächsten Tag an. Die Spartaner wollen helfen, aber erst nach einem Fest, wenn der Vollmond da ist. Sie kommen zu spät für die Schlacht.',
      result: 'Athen muss allein kämpfen, nur Plataiai hilft.' },
    { id: 'marathon490', t: T(490, 9.4), c: 'perser', k: 'land', key: true, title: 'Schlacht bei Marathon', date: 'September 490 v. Chr.',
      at: [23.97, 38.15], z: 7, route: 'marathon490',
      text: 'Die Perser landen in der Ebene von Marathon. Die Athener und etwa 1000 Plataier stürmen im Laufschritt auf sie zu. Ihre Flügel siegen und schließen die Perser von beiden Seiten ein. Die Perser fliehen zu den Schiffen. Später entsteht die Sage vom Läufer, der die Siegesnachricht nach Athen bringt und tot zusammenbricht. Daher hat der Marathonlauf seinen Namen.',
      sides: [{ f: 'A', who: 'Athener und Plataier', lead: 'Miltiades (mit Kallimachos)', force: 'ca. 10 000 Hopliten' }, { f: 'P', who: 'Perser', lead: 'Datis, Artaphernes', force: 'geschätzt 20 000–25 000' }],
      result: 'Sieg Athens. Herodot nennt 192 tote Athener und 6400 tote Perser.', folge: 'Athen hat die Weltmacht Persien geschlagen und wird selbstbewusst.' },
    { id: 'xerxes486', t: T(486, 11), c: 'perser', k: 'politik', title: 'Dareios stirbt, Xerxes wird König', date: '486 v. Chr.',
      at: [31.25, 30.2], z: 2,
      text: 'Dareios stirbt, bevor er einen neuen Feldzug beginnen kann. Sein Sohn Xerxes muss zuerst einen Aufstand in Ägypten niederschlagen. Danach bereitet er den größten Feldzug vor, den die Griechen je gesehen haben.',
      result: 'Xerxes I. ist neuer Großkönig.' },
    { id: 'flotte483', t: T(483, 6), c: 'perser', k: 'politik', key: true, title: 'Themistokles baut eine Flotte', date: '483/482 v. Chr.',
      at: [24.0, 37.72], z: 5,
      text: 'In den Silberminen von Laurion in Attika wird eine reiche Silberader gefunden. Themistokles überzeugt die Athener, das Geld nicht zu verteilen, sondern 200 Kriegsschiffe zu bauen, sogenannte Trieren. Gleichzeitig lässt Xerxes einen Kanal durch die Halbinsel Athos graben, damit seine Flotte nicht wieder im Sturm sinkt.',
      result: 'Athen wird zur größten Seemacht Griechenlands.', folge: 'Ohne diese Flotte hätte es keinen Sieg bei Salamis gegeben.' },
    { id: 'hellenenbund481', t: T(481, 10), c: 'perser', k: 'vertrag', key: true, title: 'Der Hellenenbund entsteht', date: 'Herbst 481 v. Chr.',
      at: [22.95, 37.92], z: 4,
      text: 'Am Isthmos von Korinth treffen sich Gesandte vieler griechischer Städte. Sie schwören, gemeinsam gegen Persien zu kämpfen, und beenden ihre Streitigkeiten. Sparta übernimmt die Führung. Viele Griechen, etwa Argos, bleiben neutral.',
      result: 'Etwa 30 Städte kämpfen gemeinsam. Sparta führt.' },
    { id: 'hellespont480', t: T(480, 4), c: 'perser', k: 'feldzug', key: true, title: 'Xerxes überquert den Hellespont', date: 'Frühjahr 480 v. Chr.',
      at: [26.42, 40.2], z: 3, route: ['xerxes480', 'xerxesflotte480'],
      text: 'Das Heer des Xerxes zieht von Sardes los. Am Hellespont lässt er zwei Brücken aus Schiffen bauen. Als ein Sturm die ersten Brücken zerstört, lässt er das Meer zur Strafe auspeitschen, so erzählt Herodot. Heer und Flotte ziehen dann gemeinsam an der Küste entlang nach Griechenland.',
      sides: [{ f: 'P', who: 'Perser und Völker des Reichs', lead: 'Xerxes I.', force: 'heute geschätzt 100 000–200 000 Mann, ca. 600–1200 Schiffe (Herodot: über 2 Millionen)' }],
      result: 'Thessalien und Makedonien schließen sich den Persern an.' },
    { id: 'thermopylen480', t: T(480, 8), c: 'perser', k: 'land', key: true, title: 'Schlacht an den Thermopylen', date: 'August 480 v. Chr.',
      at: [22.54, 38.8], z: 7,
      text: 'Am engen Pass der Thermopylen halten etwa 7000 Griechen unter dem spartanischen König Leonidas das Riesenheer drei Tage lang auf. Dann zeigt ein Verräter namens Ephialtes den Persern einen Bergpfad. Leonidas schickt die meisten nach Hause und kämpft mit 300 Spartanern und einigen Hundert Thespiern und Thebanern bis zum Tod.',
      sides: [{ f: 'S', who: 'Spartaner und Verbündete', lead: 'Leonidas I.', force: 'ca. 7000, darunter 300 Spartiaten' }, { f: 'P', who: 'Perser', lead: 'Xerxes I.', force: 'geschätzt 100 000 und mehr' }],
      result: 'Sieg der Perser, Leonidas fällt.', folge: 'Der Weg nach Mittelgriechenland ist offen. Leonidas wird zum Vorbild für Tapferkeit.' },
    { id: 'artemision480', t: T(480, 8.3), c: 'perser', k: 'see', title: 'Seeschlacht bei Artemision', date: 'August 480 v. Chr.',
      at: [23.25, 39.0], z: 6,
      text: 'Gleichzeitig kämpft die griechische Flotte am Kap Artemision im Norden Euboias. Drei Tage lang wird gekämpft, ohne klaren Sieger. Ein Sturm vernichtet viele persische Schiffe. Als die Nachricht von den Thermopylen kommt, segeln die Griechen nach Süden.',
      sides: [{ f: 'H', who: 'Griechische Flotte', lead: 'Eurybiades (Sparta), Themistokles (Athen)', force: 'ca. 270 Trieren' }, { f: 'P', who: 'Persische Flotte', lead: 'Brüder des Xerxes', force: 'mehrere Hundert Schiffe' }],
      result: 'Unentschieden, die Griechen ziehen sich zurück.' },
    { id: 'athenbrennt480', t: T(480, 9), c: 'perser', k: 'brand', key: true, title: 'Die Perser verbrennen Athen', date: 'September 480 v. Chr.',
      at: [23.727, 37.972], z: 6.5, route: ['athen480', 'flucht480'],
      text: 'Das Orakel von Delphi hatte gesagt, eine „hölzerne Mauer“ werde die Athener retten. Themistokles deutet das als die Schiffe. Fast alle Athener verlassen ihre Stadt und fliehen nach Salamis und Troizen. Die Perser erobern die Akropolis und verbrennen die Tempel.',
      result: 'Athen ist leer und zerstört.', folge: 'Die Athener können ihre Heimat nur noch auf dem Meer retten.' },
    { id: 'salamis480', t: T(480, 9.6), c: 'perser', k: 'see', key: true, title: 'Seeschlacht bei Salamis', date: 'September 480 v. Chr.',
      at: [23.52, 37.95], z: 8,
      text: 'Themistokles lockt die persische Flotte mit einer List in die enge Meerenge zwischen Salamis und dem Festland. Dort können die vielen persischen Schiffe nicht richtig kämpfen und stoßen zusammen. Die wendigen griechischen Trieren rammen sie. Xerxes sieht von einem Berg aus zu, wie seine Flotte untergeht.',
      sides: [{ f: 'H', who: 'Griechen, mehr als die Hälfte der Schiffe aus Athen', lead: 'Eurybiades (Sparta), Themistokles (Athen)', force: 'ca. 370 Trieren' }, { f: 'P', who: 'Persische Flotte', lead: 'Xerxes I.', force: 'geschätzt 600–800 Schiffe (Herodot: 1207)' }],
      result: 'Großer Sieg der Griechen. Die Perser verlieren rund 200 Schiffe.', folge: 'Xerxes kehrt mit einem Teil des Heeres nach Asien zurück. Mardonios bleibt mit einem großen Heer in Thessalien.' },
    { id: 'himera480', t: T(480, 9.7), c: 'perser', k: 'land', title: 'Schlacht bei Himera auf Sizilien', date: '480 v. Chr.',
      at: [13.82, 37.97], z: 5,
      text: 'Auch im Westen kämpfen Griechen gegen eine Großmacht. Gelon, der Herrscher von Syrakus, besiegt bei Himera ein Heer der Karthager. Der Sage nach geschah das am selben Tag wie die Schlacht bei Salamis.',
      sides: [{ f: 'N', who: 'Syrakus und Akragas', lead: 'Gelon, Theron', force: 'unbekannt' }, { f: 'P', who: 'Karthager (nicht mit Persien verbündet)', lead: 'Hamilkar', force: 'unbekannt' }],
      result: 'Sieg der Griechen auf Sizilien.' },
    { id: 'rueckzug480', t: T(480, 10.5), c: 'perser', k: 'feldzug', title: 'Xerxes kehrt heim', date: 'Herbst 480 v. Chr.',
      at: [24.5, 40.6], z: 2.6, route: 'rueckzug480',
      text: 'Nach der Niederlage bei Salamis fürchtet Xerxes, die Griechen könnten seine Brücken am Hellespont zerstören. Er zieht mit einem Teil des Heeres zurück nach Asien. Mardonios überwintert mit den besten Truppen in Thessalien. Die Athener kehren in ihre zerstörte Stadt zurück.',
      result: 'Der Krieg ist noch nicht entschieden.' },
    { id: 'plataiai479', t: T(479, 8), c: 'perser', k: 'land', key: true, title: 'Schlacht bei Plataiai', date: 'August 479 v. Chr.',
      at: [23.27, 38.22], z: 7, route: 'mardonios479',
      text: 'Im Frühsommer besetzt Mardonios Athen ein zweites Mal und zieht sich dann nach Boiotien zurück. Bei Plataiai steht ihm das größte griechische Heer gegenüber, das es je gab. Nach tagelangem Warten greift Mardonios an. Die spartanischen Hopliten halten stand, Mardonios fällt, und sein Heer flieht.',
      sides: [{ f: 'H', who: 'Hellenenbund', lead: 'Pausanias (Sparta), Aristeides (Athen)', force: 'Herodot: 38 700 Hopliten, mit Leichtbewaffneten ca. 110 000 Mann' }, { f: 'P', who: 'Perser und verbündete Griechen (Theben)', lead: 'Mardonios', force: 'heute geschätzt 70 000–120 000 (Herodot: 300 000)' }],
      result: 'Entscheidender Sieg der Griechen.', folge: 'Nie wieder greift ein persisches Heer das griechische Festland an.' },
    { id: 'mykale479', t: T(479, 8.2), c: 'perser', k: 'land', key: true, title: 'Schlacht bei Mykale', date: 'August 479 v. Chr.',
      at: [27.18, 37.66], z: 5, route: 'mykale479',
      text: 'Die griechische Flotte segelt nach Samos. Die Perser ziehen ihre Schiffe am Gebirge Mykale an Land. Die Griechen landen, stürmen das Lager und verbrennen die persische Flotte. Die Ionier im persischen Heer laufen zu den Griechen über. Der Sage nach war es der gleiche Tag wie Plataiai.',
      sides: [{ f: 'H', who: 'Hellenenbund', lead: 'Leotychidas II. (Sparta), Xanthippos (Athen)', force: 'ca. 110 Trieren' }, { f: 'P', who: 'Perser', lead: 'Tigranes', force: 'unbekannt' }],
      result: 'Sieg der Griechen. Die persische Flotte in der Ägäis ist vernichtet.', folge: 'Samos, Chios, Lesbos und die Ionier werden frei.' },
    { id: 'sestos479', t: T(479, 12), c: 'perser', k: 'belagerung', title: 'Sestos wird erobert', date: 'Winter 479/478 v. Chr.',
      at: [26.4, 40.23], z: 5, route: 'sestos479',
      text: 'Die Spartaner kehren heim, doch die Athener unter Xanthippos segeln weiter zum Hellespont. Nach langer Belagerung erobern sie Sestos. Der Weg der Perser nach Europa ist jetzt versperrt.',
      result: 'Athen übernimmt die Führung im Krieg gegen Persien.' },
    { id: 'byzantion478', t: T(478, 5), c: 'perser', k: 'politik', title: 'Pausanias in Byzantion', date: '478 v. Chr.',
      at: [28.98, 41.01], z: 4.5,
      text: 'Der Spartaner Pausanias, Sieger von Plataiai, erobert Byzantion. Doch er benimmt sich wie ein persischer Fürst und behandelt die Verbündeten hochmütig. Die Ionier bitten deshalb Athen, die Führung zu übernehmen. Sparta ruft Pausanias zurück.',
      result: 'Sparta zieht sich aus dem Seekrieg zurück.' },

    // ===== Zwischen den Kriegen (Pentekontaetie) =====
    { id: 'seebund478', t: T(478, 9), c: 'zwischen', k: 'vertrag', key: true, title: 'Der Attische Seebund wird gegründet', date: '478/477 v. Chr.',
      at: [25.27, 37.4], z: 3,
      text: 'Auf der heiligen Insel Delos gründen Athen und viele Inselstädte ein Bündnis gegen Persien. Jedes Mitglied gibt Schiffe oder zahlt Geld (Phoros). Die gemeinsame Kasse liegt im Tempel von Delos. Aristeides legt die Beiträge gerecht fest: zusammen 460 Talente im Jahr.',
      result: 'Athen führt den Seebund, Sparta den Peloponnesischen Bund.', folge: 'Griechenland hat nun zwei Machtblöcke.' },
    { id: 'naxos470', t: T(470, 6), c: 'zwischen', k: 'aufstand', title: 'Naxos will austreten', date: 'um 470 v. Chr.',
      at: [25.38, 37.1], z: 4.5,
      text: 'Naxos will den Seebund verlassen. Athen belagert die Insel und zwingt sie zurück. Naxos darf keine eigenen Schiffe mehr haben und muss Geld zahlen. Zum ersten Mal wird ein Mitglied unterworfen.',
      result: 'Aus dem Bündnis wird langsam ein athenisches Reich.' },
    { id: 'eurymedon466', t: T(466, 6), c: 'zwischen', k: 'see', key: true, title: 'Doppelschlacht am Eurymedon', date: 'um 466 v. Chr.',
      at: [31.18, 36.84], z: 4, route: 'eurymedon466',
      text: 'Kimon, der Sohn des Miltiades, segelt mit 200 Trieren an die Südküste Kleinasiens. An der Mündung des Flusses Eurymedon besiegt er an einem Tag die persische Flotte und danach das persische Heer an Land.',
      sides: [{ f: 'A', who: 'Attischer Seebund', lead: 'Kimon', force: '200 Trieren' }, { f: 'P', who: 'Perser', lead: '', force: 'mehrere Hundert Schiffe' }],
      result: 'Großer Sieg des Seebunds.', folge: 'Die Perser sind aus der Ägäis vertrieben.' },
    { id: 'thasos465', t: T(465, 6), c: 'zwischen', k: 'aufstand', title: 'Aufstand auf Thasos', date: '465–463 v. Chr.',
      at: [24.7, 40.68], z: 5,
      text: 'Thasos streitet mit Athen um Goldminen in Thrakien und tritt aus dem Seebund aus. Nach über zwei Jahren Belagerung muss Thasos aufgeben, seine Mauern einreißen und seine Schiffe ausliefern.',
      result: 'Athen setzt seine Macht mit Gewalt durch.' },
    { id: 'erdbeben464', t: T(464, 6), c: 'zwischen', k: 'aufstand', key: true, title: 'Erdbeben und Helotenaufstand', date: '464 v. Chr.',
      at: [22.0, 37.1], z: 5,
      text: 'Ein schweres Erdbeben zerstört Sparta. Die Heloten, die unfreien Bauern Messeniens, nutzen die Gelegenheit zum Aufstand. Sparta bittet Athen um Hilfe. Kimon kommt mit 4000 Hopliten, doch die Spartaner misstrauen den Athenern und schicken sie wieder heim.',
      result: 'Athen fühlt sich beleidigt.', folge: 'Athen beendet das Bündnis mit Sparta und verbündet sich mit Argos, Spartas Feind.' },
    { id: 'perikles461', t: T(461, 6), c: 'zwischen', k: 'politik', title: 'Perikles kommt an die Macht', date: '462/461 v. Chr.',
      at: [23.727, 37.972], z: 5,
      text: 'In Athen nimmt Ephialtes dem Adelsrat Areopag die Macht. Kimon wird durch das Scherbengericht verbannt. Bald wird Perikles der führende Politiker. Unter ihm wird die Demokratie weiter ausgebaut: Auch arme Bürger erhalten Geld, wenn sie ein Amt übernehmen.',
      result: 'Athen wird demokratischer und wendet sich gegen Sparta.' },
    { id: 'aegypten460', t: T(460, 3), c: 'zwischen', k: 'feldzug', title: 'Feldzug nach Ägypten', date: '460–454 v. Chr.',
      at: [31.0, 30.6], z: 3.5, route: 'aegypten460',
      text: 'Der Ägypter Inaros erhebt sich gegen Persien und bittet Athen um Hilfe. Eine große Flotte des Seebunds segelt den Nil hinauf. Nach sechs Jahren schlagen die Perser zurück. Fast die ganze Flotte geht verloren.',
      sides: [{ f: 'A', who: 'Attischer Seebund und Ägypter', lead: 'Inaros', force: 'ca. 200 Schiffe (Thukydides)' }, { f: 'P', who: 'Perser', lead: 'Megabyzos', force: 'unbekannt' }],
      result: 'Schwere Niederlage Athens.' },
    { id: 'tanagra457', t: T(457, 7), c: 'zwischen', k: 'land', title: 'Tanagra und Oinophyta', date: '457 v. Chr.',
      at: [23.4, 38.33], z: 6,
      text: 'Athen und Sparta kämpfen zum ersten Mal direkt gegeneinander (Erster Peloponnesischer Krieg). Bei Tanagra siegt Sparta. Zwei Monate später besiegen die Athener die Boioter bei Oinophyta und beherrschen danach ganz Boiotien. Athen baut die Langen Mauern zum Hafen Piräus.',
      result: 'Athen ist auf dem Höhepunkt seiner Macht an Land.' },
    { id: 'kasse454', t: T(454, 6), c: 'zwischen', k: 'politik', key: true, title: 'Die Bundeskasse kommt nach Athen', date: '454 v. Chr.',
      at: [24.4, 37.7], z: 4,
      text: 'Nach der Niederlage in Ägypten wird die Kasse des Seebunds von Delos nach Athen gebracht, angeblich zum Schutz vor den Persern. Athen bestimmt jetzt allein über das Geld der Verbündeten und baut damit unter anderem den Parthenon-Tempel auf der Akropolis.',
      result: 'Der Seebund ist jetzt ein Reich unter Athens Herrschaft.' },
    { id: 'kallias449', t: T(449, 6), c: 'zwischen', k: 'vertrag', title: 'Frieden mit Persien?', date: '449 v. Chr.',
      at: [33.63, 34.92], z: 3,
      text: 'Kimon stirbt 450 bei der Belagerung von Kition auf Zypern. Danach sollen Athen und Persien Frieden geschlossen haben, den sogenannten Kalliasfrieden. Ob es diesen Vertrag wirklich gab, ist unter Historikern umstritten. Sicher ist: Die Kämpfe zwischen Athen und Persien hören auf.',
      result: 'Ende der Kämpfe mit Persien.' },
    { id: 'frieden446', t: T(446, 10), c: 'zwischen', k: 'vertrag', key: true, title: 'Der Dreißigjährige Frieden', date: '446/445 v. Chr.',
      at: [22.9, 37.7], z: 4,
      text: 'Athen verliert 447 bei Koroneia ganz Boiotien. Euboia und Megara fallen ab, ein spartanisches Heer steht in Attika. Perikles erobert Euboia zurück. Danach schließen Athen und Sparta Frieden für 30 Jahre: Jede Seite behält ihr Bündnis.',
      result: 'Griechenland ist zwischen Athen und Sparta aufgeteilt.' },
    { id: 'samos440', t: T(440, 5), c: 'zwischen', k: 'aufstand', title: 'Aufstand von Samos', date: '440–439 v. Chr.',
      at: [26.95, 37.69], z: 4.5,
      text: 'Samos, eines der stärksten Mitglieder des Seebunds, erhebt sich gegen Athen, auch Byzantion schließt sich an. Perikles belagert Samos neun Monate lang, bis die Stadt aufgibt.',
      result: 'Athen behält seine Macht.' },
    { id: 'amphipolis437', t: T(437), c: 'zwischen', k: 'politik', title: 'Athen gründet Amphipolis', date: '437 v. Chr.',
      at: [23.85, 40.82], z: 4.5,
      text: 'Am Fluss Strymon gründet Athen die Kolonie Amphipolis. Dort gibt es Holz für den Schiffbau und Gold- und Silberminen. Die Stadt wird für Athen sehr wichtig.',
      result: 'Athen sichert sich Rohstoffe in Thrakien.' },

    // ===== Peloponnesischer Krieg =====
    { id: 'epidamnos435', t: T(435, 6), c: 'pelop', k: 'see', title: 'Streit um Epidamnos', date: '435 v. Chr.',
      at: [19.9, 40.5], z: 3.6,
      text: 'In der kleinen Stadt Epidamnos an der Adria bricht Streit aus. Korinth und Kerkyra (Korfu) mischen sich ein. Kerkyra, die Tochterstadt Korinths, besiegt die Korinther in einer Seeschlacht. Korinth rüstet zur Rache.',
      result: 'Korinth und Kerkyra sind verfeindet.' },
    { id: 'sybota433', t: T(433, 8), c: 'pelop', k: 'see', key: true, title: 'Seeschlacht bei Sybota', date: '433 v. Chr.',
      at: [20.2, 39.38], z: 5, route: 'sybota433',
      text: 'Kerkyra verbündet sich mit Athen. Bei den Sybota-Inseln greifen 150 korinthische Schiffe an. Athenische Schiffe greifen ein und verhindern eine Niederlage Kerkyras. Korinth fühlt sich von Athen angegriffen.',
      sides: [{ f: 'AL', who: 'Kerkyra und Athen', lead: '', force: '110 Trieren aus Kerkyra, 10 aus Athen (später 20 mehr)' }, { f: 'SL', who: 'Korinth und Verbündete', lead: '', force: '150 Trieren' }],
      result: 'Unentschieden, aber Athen und Korinth sind jetzt Feinde.' },
    { id: 'potidaia432', t: T(432, 5), c: 'pelop', k: 'belagerung', title: 'Poteidaia und das Megarische Psephisma', date: '432 v. Chr.',
      at: [23.32, 40.19], z: 3.5,
      text: 'Poteidaia, eine Stadt im Seebund, aber eine Kolonie Korinths, fällt von Athen ab. Athen belagert sie. Außerdem verbietet Athen den Händlern aus Megara alle Häfen des Seebunds. Korinth und Megara fordern Sparta zum Krieg auf. Die Spartaner stimmen ab: Athen habe den Frieden gebrochen.',
      result: 'Sparta beschließt den Krieg.', folge: 'Thukydides schreibt: Der wahre Grund war Spartas Angst vor Athens wachsender Macht.' },
    { id: 'plataiai431', t: T(431, 3), c: 'pelop', k: 'land', key: true, title: 'Der Krieg beginnt in Plataiai', date: 'März 431 v. Chr.',
      at: [23.27, 38.22], z: 6.5,
      text: 'In einer regnerischen Nacht dringen 300 Thebaner in das mit Athen verbündete Plataiai ein. Die Plataier wehren sich und töten die Gefangenen. Damit ist der Frieden gebrochen: Der Peloponnesische Krieg beginnt. Er wird 27 Jahre dauern.',
      result: 'Beginn des Krieges.' },
    { id: 'archidamos431', t: T(431, 5), c: 'pelop', k: 'feldzug', key: true, title: 'Sparta fällt in Attika ein', date: 'Mai 431 v. Chr.',
      at: [23.55, 38.05], z: 5, route: 'archidamos431',
      text: 'König Archidamos führt das Heer der Peloponnesier nach Attika und verwüstet Felder und Dörfer. Perikles hat einen Plan: Die Landbevölkerung zieht hinter die Langen Mauern von Athen. Die Flotte versorgt die Stadt und greift die Küsten der Peloponnes an. Eine Landschlacht soll es nicht geben.',
      sides: [{ f: 'S', who: 'Peloponnesier und Boioter', lead: 'Archidamos II.', force: 'geschätzt 30 000–40 000 (Plutarch: 60 000)' }, { f: 'A', who: 'Athen', lead: 'Perikles', force: '13 000 Hopliten, 300 Trieren (Thukydides)' }],
      result: 'Attika wird verwüstet, Athen bleibt unbesiegt.' },
    { id: 'pest430', t: T(430, 6), c: 'pelop', k: 'seuche', key: true, title: 'Die Seuche in Athen', date: '430–426 v. Chr.',
      at: [23.727, 37.972], z: 6,
      text: 'In der überfüllten Stadt bricht eine schreckliche Seuche aus. Thukydides, der selbst erkrankt, beschreibt sie genau. Etwa ein Viertel bis ein Drittel der Menschen stirbt. 429 stirbt auch Perikles.',
      result: 'Athen verliert seinen wichtigsten Anführer.', folge: 'Neue Politiker wie Kleon und Nikias streiten um den richtigen Weg.' },
    { id: 'mytilene428', t: T(428, 6), c: 'pelop', k: 'aufstand', title: 'Aufstand von Mytilene', date: '428–427 v. Chr.',
      at: [26.56, 39.1], z: 4.5,
      text: 'Mytilene auf Lesbos fällt von Athen ab. Nach der Eroberung beschließt die Volksversammlung, alle Männer zu töten. Am nächsten Tag bereuen die Athener den Beschluss und stimmen neu ab. Ein zweites Schiff erreicht Lesbos gerade noch rechtzeitig.',
      result: 'Mytilene wird bestraft, aber nicht ausgelöscht.' },
    { id: 'plataiai427', t: T(427, 8), c: 'pelop', k: 'belagerung', title: 'Plataiai fällt', date: 'Sommer 427 v. Chr.',
      at: [23.27, 38.22], z: 6.5,
      text: 'Seit 429 wird Plataiai belagert. Ein Teil der Bewohner entkommt in einer Winternacht über die Mauern. Die übrigen müssen aufgeben. Die Spartaner töten die Verteidiger, die Thebaner zerstören die Stadt.',
      result: 'Athen konnte seiner treuen Verbündeten nicht helfen.' },
    { id: 'pylos425', t: T(425, 5), c: 'pelop', k: 'land', key: true, title: 'Pylos und Sphakteria', date: '425 v. Chr.',
      at: [21.67, 36.92], z: 7,
      text: 'Der Athener Demosthenes befestigt Pylos in Messenien. Spartanische Soldaten werden auf der Insel Sphakteria eingeschlossen. Kleon und Demosthenes greifen an, und 292 Mann ergeben sich, darunter etwa 120 Spartiaten. Ganz Griechenland staunt: Spartaner kapitulieren!',
      sides: [{ f: 'A', who: 'Athener', lead: 'Demosthenes, Kleon', force: 'mehrere Tausend, viele davon Leichtbewaffnete' }, { f: 'S', who: 'Spartaner auf Sphakteria', lead: 'Epitadas', force: '420 Hopliten' }],
      result: 'Großer Erfolg Athens.', folge: 'Mit den Gefangenen als Geiseln hört Sparta auf, Attika zu verwüsten.' },
    { id: 'delion424', t: T(424, 11), c: 'pelop', k: 'land', title: 'Schlacht bei Delion', date: 'November 424 v. Chr.',
      at: [23.6, 38.36], z: 6.5,
      text: 'Athen will Boiotien zurückerobern. Bei Delion werden die Athener von den Boiotern geschlagen. Unter den athenischen Kämpfern ist der Philosoph Sokrates, der sich beim Rückzug tapfer verhält.',
      sides: [{ f: 'A', who: 'Athener', lead: 'Hippokrates', force: 'ca. 7000 Hopliten' }, { f: 'SL', who: 'Boioter', lead: 'Pagondas', force: 'ca. 7000 Hopliten und Reiter' }],
      result: 'Niederlage Athens.' },
    { id: 'amphipolis424', t: T(424, 12), c: 'pelop', k: 'feldzug', key: true, title: 'Brasidas erobert Amphipolis', date: 'Winter 424/423 v. Chr.',
      at: [23.85, 40.82], z: 4.5, route: 'brasidas424',
      text: 'Der Spartaner Brasidas marschiert quer durch Griechenland bis nach Thrakien. Mit milden Bedingungen gewinnt er Amphipolis. Der athenische Feldherr kommt zu spät und wird verbannt. Es ist der Geschichtsschreiber Thukydides. In der Verbannung schreibt er die Geschichte dieses Krieges.',
      result: 'Athen verliert seine wichtige Kolonie.' },
    { id: 'amphipolis422', t: T(422, 9), c: 'pelop', k: 'land', title: 'Schlacht bei Amphipolis', date: '422 v. Chr.',
      at: [23.85, 40.82], z: 6,
      text: 'Kleon will Amphipolis zurückerobern. Brasidas überrascht die Athener mit einem Ausfall. Athen verliert, doch beide Anführer fallen: Kleon und Brasidas. Damit sind die größten Befürworter des Krieges tot.',
      sides: [{ f: 'A', who: 'Athener', lead: 'Kleon', force: 'ca. 1200 Hopliten und Verbündete' }, { f: 'SL', who: 'Spartaner und Verbündete', lead: 'Brasidas', force: 'ca. 2000 Hopliten' }],
      result: 'Sieg Spartas, beide Feldherren fallen.' },
    { id: 'nikias421', t: T(421, 4), c: 'pelop', k: 'vertrag', key: true, title: 'Der Nikiasfrieden', date: 'Frühjahr 421 v. Chr.',
      at: [23.0, 37.8], z: 3.6,
      text: 'Nach zehn Jahren Krieg schließen Athen und Sparta Frieden, benannt nach dem Athener Nikias. Er soll 50 Jahre halten. Doch Amphipolis wird nicht zurückgegeben, und Korinth und Theben machen nicht mit. Der Frieden ist unsicher.',
      result: 'Ende des „Archidamischen Krieges“ (431–421).' },
    { id: 'mantineia418', t: T(418, 8), c: 'pelop', k: 'land', title: 'Schlacht bei Mantineia', date: 'August 418 v. Chr.',
      at: [22.39, 37.62], z: 6.5,
      text: 'Alkibiades bringt Argos, Mantineia und Elis in ein Bündnis mit Athen gegen Sparta. Bei Mantineia kommt es zur größten Landschlacht des Krieges. König Agis siegt, und Spartas Ruf als beste Armee Griechenlands ist wiederhergestellt.',
      sides: [{ f: 'AL', who: 'Argos, Mantineia, Athen', lead: '', force: 'ca. 8000 Hopliten' }, { f: 'S', who: 'Sparta und Tegea', lead: 'Agis II.', force: 'ca. 9000 Hopliten' }],
      result: 'Sieg Spartas.' },
    { id: 'melos416', t: T(416, 12), c: 'pelop', k: 'belagerung', title: 'Die Eroberung von Melos', date: '416 v. Chr.',
      at: [24.42, 36.72], z: 5.5,
      text: 'Die kleine Insel Melos will neutral bleiben. Athen verlangt, dass sie sich unterwirft, denn die Starken täten, was sie können. Die Melier weigern sich. Nach der Eroberung töten die Athener die Männer und versklaven Frauen und Kinder.',
      result: 'Ein grausames Beispiel für Athens Machtpolitik.' },
    { id: 'sizilien415', t: T(415, 7), c: 'pelop', k: 'feldzug', key: true, title: 'Die Sizilische Expedition', date: 'Sommer 415 v. Chr.',
      at: [17.5, 38.6], z: 2.4, route: 'sizilien415',
      text: 'Segesta auf Sizilien bittet Athen um Hilfe. Alkibiades begeistert die Athener für einen Feldzug gegen Syrakus. Eine riesige Flotte bricht auf. Kurz vor der Abfahrt werden in Athen Götterstatuen (Hermen) zerschlagen. Alkibiades wird verdächtigt und zurückgerufen. Er flieht und läuft zu Sparta über.',
      sides: [{ f: 'A', who: 'Athen und Verbündete', lead: 'Nikias, Alkibiades, Lamachos', force: '134 Trieren, 5100 Hopliten (Thukydides)' }],
      result: 'Athen greift Syrakus an.' },
    { id: 'gylippos414', t: T(414, 8), c: 'pelop', k: 'feldzug', title: 'Gylippos rettet Syrakus', date: '414 v. Chr.',
      at: [15.25, 37.08], z: 4, route: ['gylippos414', 'gylippos414b'],
      text: 'Die Athener belagern Syrakus und bauen eine Mauer um die Stadt. Auf Rat des Alkibiades schickt Sparta den Feldherrn Gylippos. Er sammelt Truppen in Sizilien und baut eine Gegenmauer. Die Belagerung bleibt stecken.',
      result: 'Die Athener sind nun selbst eingeschlossen.' },
    { id: 'dekeleia413', t: T(413, 3), c: 'pelop', k: 'feldzug', key: true, title: 'Sparta besetzt Dekeleia', date: 'Frühjahr 413 v. Chr.',
      at: [23.78, 38.17], z: 7,
      text: 'Wieder auf Rat des Alkibiades bauen die Spartaner in Dekeleia eine Festung, mitten in Attika. Jetzt sind sie das ganze Jahr da. Mehr als 20 000 Sklaven laufen zu den Spartanern über, viele davon Handwerker.',
      result: 'Athen ist ständig bedroht und verliert Einnahmen.' },
    { id: 'syrakus413', t: T(413, 9), c: 'pelop', k: 'see', key: true, title: 'Untergang vor Syrakus', date: 'September 413 v. Chr.',
      at: [15.29, 37.07], z: 6,
      text: 'Athen schickt Verstärkung unter Demosthenes. Doch die athenische Flotte wird im Großen Hafen von Syrakus besiegt. Beim Rückzug über Land werden die Athener am Fluss Assinaros niedergemacht. Nikias und Demosthenes werden hingerichtet, die Gefangenen müssen in Steinbrüchen arbeiten.',
      sides: [{ f: 'A', who: 'Athener und Verbündete', lead: 'Nikias, Demosthenes', force: 'über 200 Schiffe; beim Rückzug ca. 40 000 Menschen (Thukydides)' }, { f: 'SL', who: 'Syrakus und Verbündete', lead: 'Gylippos, Hermokrates', force: 'unbekannt' }],
      result: 'Vernichtende Niederlage. Fast nichts kehrt nach Athen zurück.', folge: 'Viele Verbündete fallen von Athen ab, und Persien mischt sich ein.' },
    { id: 'persien412', t: T(412, 5), c: 'pelop', k: 'vertrag', key: true, title: 'Persisches Gold für Sparta', date: '412/411 v. Chr.',
      at: [27.4, 38.2], z: 3.2,
      text: 'Chios, Milet und andere Städte Ioniens fallen von Athen ab. Sparta schließt Verträge mit dem persischen Satrapen Tissaphernes: Persien bezahlt Spartas Flotte, dafür sollen die Griechen in Kleinasien wieder dem Großkönig gehören.',
      result: 'Sparta kann jetzt eine große Flotte bauen.', folge: 'Ausgerechnet Persien, der alte Feind, entscheidet nun mit über den Krieg.' },
    { id: 'oligarchie411', t: T(411, 6), c: 'pelop', k: 'politik', title: 'Umsturz in Athen', date: '411 v. Chr.',
      at: [23.727, 37.972], z: 5,
      text: 'Reiche Athener stürzen die Demokratie, ein „Rat der 400“ übernimmt die Macht. Die Flotte auf Samos bleibt demokratisch und holt Alkibiades zurück. Schon nach wenigen Monaten ist die Herrschaft der 400 vorbei, 410 gibt es wieder die volle Demokratie.',
      result: 'Athen ist in sich zerstritten.' },
    { id: 'kyzikos410', t: T(410, 4), c: 'pelop', k: 'see', key: true, title: 'Alkibiades siegt bei Kyzikos', date: 'Frühjahr 410 v. Chr.',
      at: [27.88, 40.39], z: 5,
      text: 'Alkibiades lockt die spartanische Flotte bei Kyzikos aufs offene Meer und vernichtet sie. Der spartanische Admiral Mindaros fällt. Die Spartaner melden nach Hause: Die Schiffe sind verloren, der Admiral tot, die Männer hungern. Sparta bietet Frieden an, Athen lehnt ab.',
      sides: [{ f: 'A', who: 'Athener', lead: 'Alkibiades, Thrasybulos, Theramenes', force: 'ca. 86 Trieren' }, { f: 'S', who: 'Spartaner', lead: 'Mindaros', force: 'ca. 60 Trieren' }],
      result: 'Großer Sieg Athens.' },
    { id: 'kyros407', t: T(407, 6), c: 'pelop', k: 'politik', title: 'Lysander und Kyros', date: '407 v. Chr.',
      at: [27.6, 38.2], z: 3.8,
      text: 'Alkibiades kehrt als Held nach Athen zurück. Doch in Sardes kommt Kyros der Jüngere an, ein Sohn des Großkönigs. Er versteht sich gut mit dem neuen spartanischen Admiral Lysander und gibt ihm viel Geld. Damit kann Lysander die Ruderer besser bezahlen als Athen.',
      result: 'Spartas Flotte wird immer stärker.' },
    { id: 'notion406', t: T(406, 3), c: 'pelop', k: 'see', title: 'Seeschlacht bei Notion', date: 'Frühjahr 406 v. Chr.',
      at: [27.2, 38.0], z: 6,
      text: 'Alkibiades ist kurz nicht bei der Flotte. Sein Steuermann Antiochos greift gegen den Befehl an und wird von Lysander geschlagen. Alkibiades bekommt die Schuld und geht für immer ins Exil.',
      result: 'Sieg Spartas, Alkibiades verliert sein Amt.' },
    { id: 'arginusen406', t: T(406, 8), c: 'pelop', k: 'see', key: true, title: 'Seeschlacht bei den Arginusen', date: 'August 406 v. Chr.',
      at: [26.86, 39.04], z: 5.5,
      text: 'Athen baut in kurzer Zeit eine neue Flotte, sogar Sklaven rudern mit. Bei den Arginusen-Inseln siegen die Athener. Doch ein Sturm verhindert die Rettung der Schiffbrüchigen. In Athen werden dafür sechs siegreiche Feldherren zum Tod verurteilt.',
      sides: [{ f: 'A', who: 'Athener', lead: 'acht Strategen', force: 'ca. 150 Trieren' }, { f: 'S', who: 'Spartaner', lead: 'Kallikratidas', force: 'ca. 120 Trieren' }],
      result: 'Sieg Athens, doch die besten Feldherren sterben.' },
    { id: 'aigospotamoi405', t: T(405, 9), c: 'pelop', k: 'see', key: true, title: 'Aigospotamoi: das Ende der Flotte', date: 'Spätsommer 405 v. Chr.',
      at: [26.58, 40.33], z: 6, route: 'lysander405',
      text: 'Lysander erobert Lampsakos am Hellespont, durch den das Getreide nach Athen fährt. Die Athener liegen gegenüber am offenen Strand von Aigospotamoi. Als die Mannschaften an Land Essen holen, greift Lysander überraschend an. Fast die ganze athenische Flotte wird erbeutet.',
      sides: [{ f: 'A', who: 'Athener', lead: 'Konon, Philokles u. a.', force: '180 Trieren' }, { f: 'S', who: 'Spartaner', lead: 'Lysander', force: 'ca. 200 Trieren' }],
      result: 'Nur etwa 10 athenische Schiffe entkommen. Rund 3000 Gefangene werden getötet.', folge: 'Athen hat keine Flotte mehr und kann kein Getreide mehr einführen.' },
    { id: 'kapitulation404', t: T(404, 4), c: 'pelop', k: 'vertrag', key: true, title: 'Athen kapituliert', date: 'April 404 v. Chr.',
      at: [23.7, 37.95], z: 6, route: 'lysander404',
      text: 'Lysander blockiert den Piräus, spartanische Heere belagern Athen. Nach Monaten des Hungers gibt Athen auf. Korinth und Theben wollen die Stadt zerstören, Sparta verhindert das. Die Langen Mauern werden zu Flötenmusik eingerissen. Athen darf nur 12 Schiffe behalten und muss Spartas Verbündete werden.',
      result: 'Sparta hat den Krieg gewonnen.', folge: 'In Athen herrschen kurz die „Dreißig Tyrannen“. Doch Sparta wird bald selbst in neue Kriege verwickelt, und Persien profitiert am meisten.' }
  ];

  // ---------- Herrscher und Anführer ----------
  // [Gruppe, Name, von (Jahr v. Chr.), bis (Jahr v. Chr.), Partei, Zusatz]
  const RULERS = [
    ['Perserreich', 'Kyros II. der Große', 559, 530, 'P', 'Großkönig, Gründer des Reiches'],
    ['Perserreich', 'Harpagos', 550, 540, 'P', 'Feldherr des Kyros'],
    ['Perserreich', 'Kambyses II.', 530, 522, 'P', 'Großkönig'],
    ['Perserreich', 'Gaumata', 522, 522, 'P', 'gab sich als Bruder des Kambyses aus'],
    ['Perserreich', 'Oroites', 530, 522, 'P', 'Satrap in Sardes'],
    ['Perserreich', 'Megabazos', 513, 511, 'P', 'Feldherr in Thrakien'],
    ['Andere Reiche', 'Astyages', 585, 550, 'ME', 'König der Meder'],
    ['Andere Reiche', 'Kroisos', 560, 546, 'LY', 'König der Lyder'],
    ['Andere Reiche', 'Nabonid', 556, 539, 'BA', 'König von Babylon'],
    ['Andere Reiche', 'Amasis', 570, 526, 'AE', 'Pharao'],
    ['Andere Reiche', 'Psammetich III.', 526, 525, 'AE', 'letzter Pharao vor den Persern'],
    ['Andere Reiche', 'Polykrates', 538, 522, 'N', 'Tyrann von Samos'],
    ['Andere Reiche', 'Arkesilaos III.', 530, 515, 'N', 'König von Kyrene'],
    ['Andere Reiche', 'Idanthyrsos', 513, 513, 'SK', 'König der Skythen'],
    ['Athen', 'Peisistratos', 561, 527, 'A', 'Tyrann'],
    ['Athen', 'Hippias', 527, 510, 'A', 'Tyrann, flieht zu den Persern'],
    ['Athen', 'Kleisthenes', 508, 500, 'A', 'Begründer der Demokratie'],
    ['Athen', 'Miltiades', 516, 494, 'A', 'Herrscher auf der Chersones'],
    ['Sparta', 'Anaxandridas II.', 560, 520, 'S', 'König'],
    ['Perserreich', 'Dareios I.', 522, 486, 'P', 'Großkönig'],
    ['Perserreich', 'Xerxes I.', 486, 465, 'P', 'Großkönig'],
    ['Perserreich', 'Artaxerxes I.', 465, 424, 'P', 'Großkönig'],
    ['Perserreich', 'Dareios II.', 424, 404, 'P', 'Großkönig'],
    ['Perserreich', 'Artaxerxes II.', 404, 358, 'P', 'Großkönig'],
    ['Perserreich', 'Artaphernes', 513, 492, 'P', 'Satrap in Sardes'],
    ['Perserreich', 'Mardonios', 492, 479, 'P', 'Feldherr, Schwiegersohn des Dareios'],
    ['Perserreich', 'Tissaphernes', 413, 407, 'P', 'Satrap in Sardes'],
    ['Perserreich', 'Pharnabazos', 413, 404, 'P', 'Satrap am Hellespont'],
    ['Perserreich', 'Kyros der Jüngere', 407, 404, 'P', 'Prinz, Statthalter in Kleinasien'],
    ['Ionier', 'Histiaios', 515, 493, 'I', 'Tyrann von Milet, Anstifter des Aufstands'],
    ['Ionier', 'Aristagoras', 500, 496, 'I', 'Anführer des Aufstands'],
    ['Sparta', 'Kleomenes I.', 520, 490, 'S', 'König (Agiaden)'],
    ['Sparta', 'Demaratos', 515, 491, 'S', 'König (Eurypontiden)'],
    ['Sparta', 'Leotychidas II.', 491, 476, 'S', 'König, Sieger von Mykale'],
    ['Sparta', 'Leonidas I.', 490, 480, 'S', 'König, fällt an den Thermopylen'],
    ['Sparta', 'Pleistarchos', 480, 459, 'S', 'König (noch ein Kind)'],
    ['Sparta', 'Pausanias', 480, 470, 'S', 'Vormund des Königs, Sieger von Plataiai'],
    ['Sparta', 'Archidamos II.', 476, 427, 'S', 'König'],
    ['Sparta', 'Pleistoanax', 459, 409, 'S', 'König (445–427 verbannt)'],
    ['Sparta', 'Agis II.', 427, 400, 'S', 'König'],
    ['Sparta', 'Brasidas', 431, 422, 'S', 'Feldherr'],
    ['Sparta', 'Gylippos', 414, 413, 'S', 'Feldherr auf Sizilien'],
    ['Sparta', 'Lysander', 407, 404, 'S', 'Admiral (Nauarch)'],
    ['Sparta', 'Pausanias', 409, 395, 'S', 'König (Agiaden)'],
    ['Athen', 'Miltiades', 493, 489, 'A', 'Stratege, Sieger von Marathon'],
    ['Athen', 'Themistokles', 493, 471, 'A', 'Politiker, Flottenbauer'],
    ['Athen', 'Aristeides', 490, 467, 'A', 'Stratege, gründet den Seebund mit'],
    ['Athen', 'Xanthippos', 480, 478, 'A', 'Stratege, Vater des Perikles'],
    ['Athen', 'Kimon', 478, 461, 'A', 'Stratege, Sohn des Miltiades'],
    ['Athen', 'Kimon', 451, 450, 'A', 'Stratege, nach der Verbannung zurück'],
    ['Athen', 'Ephialtes', 462, 461, 'A', 'Politiker, Demokrat'],
    ['Athen', 'Perikles', 461, 429, 'A', 'führender Politiker und Stratege'],
    ['Athen', 'Kleon', 429, 422, 'A', 'Volksredner, für den Krieg'],
    ['Athen', 'Nikias', 427, 413, 'A', 'Stratege, für den Frieden'],
    ['Athen', 'Alkibiades', 420, 415, 'A', 'Stratege'],
    ['Athen', 'Alkibiades', 415, 412, 'S', 'läuft zu Sparta über'],
    ['Athen', 'Alkibiades', 411, 406, 'A', 'wieder Feldherr Athens'],
    ['Athen', 'Thrasybulos', 411, 404, 'A', 'Stratege, Demokrat'],
    ['Athen', 'Kritias', 404, 403, 'S', 'Anführer der „Dreißig Tyrannen“'],
    ['Makedonien', 'Amyntas I.', 540, 498, '-', 'König, persischer Vasall'],
    ['Makedonien', 'Alexander I.', 498, 454, '-', 'König'],
    ['Makedonien', 'Perdikkas II.', 454, 413, '-', 'König, wechselt oft die Seite'],
    ['Makedonien', 'Archelaos', 413, 399, '-', 'König'],
    ['Syrakus', 'Gelon', 485, 478, 'N', 'Tyrann, Sieger von Himera'],
    ['Syrakus', 'Hieron I.', 478, 466, 'N', 'Tyrann'],
    ['Syrakus', 'Hermokrates', 424, 409, 'SL', 'Stratege'],
    ['Syrakus', 'Dionysios I.', 405, 367, 'SL', 'Tyrann'],
    ['Ägypten', 'Inaros', 460, 454, 'I', 'Anführer des Aufstands']
  ];
  const RULER_NOTES = {
    'Athen': 'Athen ist eine Demokratie und hat keinen König. Hier stehen die wichtigsten Politiker und Feldherren.',
    'Sparta': 'Sparta hat immer zwei Könige gleichzeitig, aus zwei Familien.'
  };

  // ---------- Überblick zu den Konflikten ----------
  const OVERVIEW = {
    perserreich: {
      title: 'Aufstieg Persiens (560–500 v. Chr.)',
      ursachen: ['Um 560 v. Chr. teilen sich vier Großreiche den Orient: Meder, Lyder, Babylonier und Ägypter.', 'Die Perser unter Kyros sind tapfere Reiter und Bogenschützen und nutzen die Schwäche ihrer Nachbarn.'],
      verlauf: ['550: Kyros besiegt die Meder.', '547/546: Kyros erobert Lydien (Kroisos), 545 Ionien.', '539: Babylon fällt.', '525: Kambyses erobert Ägypten, Kyrene unterwirft sich.', '522–521: Dareios wird König und schlägt die Aufstände nieder.', '513: Feldzug gegen die Skythen, danach werden Thrakien und Makedonien persisch.'],
      folgen: ['Das Perserreich reicht von Ägypten und Thrakien bis nach Indien.', 'Die Griechen in Ionien leben unter persischer Herrschaft.', 'Persien und das freie Griechenland sind jetzt direkte Nachbarn.'],
      merksatz: 'Kyros, Kambyses, Dareios: In drei Herrschern wird Persien zum Weltreich.'
    },
    ionisch: {
      title: 'Ionischer Aufstand (499–494 v. Chr.)',
      ursachen: ['Die Griechen in Ionien (Westküste Kleinasiens) stehen seit 546 v. Chr. unter persischer Herrschaft.', 'Sie müssen Abgaben zahlen und werden von Tyrannen regiert, die für Persien arbeiten.', 'Aristagoras von Milet scheitert vor Naxos und fürchtet die Strafe des Großkönigs.'],
      verlauf: ['499: Aufstand in Ionien, die Tyrannen werden vertrieben.', '498: Mit Hilfe Athens und Eretrias wird Sardes verbrannt.', '497–496: Persien erobert Zypern und den Hellespont zurück.', '494: Niederlage in der Seeschlacht bei Lade, Milet wird zerstört.'],
      folgen: ['Ionien ist wieder persisch.', 'Dareios will Athen und Eretria für ihre Hilfe bestrafen. Das führt zu den Perserkriegen.'],
      merksatz: 'Der Ionische Aufstand ist der Funke, der die Perserkriege auslöst.'
    },
    perser: {
      title: 'Perserkriege (492–479 v. Chr.)',
      ursachen: ['Rache des Dareios für die Hilfe Athens im Ionischen Aufstand.', 'Das Perserreich will seine Westgrenze sichern und weiter wachsen.'],
      verlauf: ['492: Feldzug des Mardonios, die Flotte sinkt am Athos.', '490: Eretria wird zerstört, Athen siegt bei Marathon.', '480: Xerxes kommt mit einem Riesenheer. Thermopylen, Athen brennt, Sieg bei Salamis.', '479: Siege bei Plataiai und Mykale.'],
      folgen: ['Die Griechen bleiben frei.', 'Athen wird durch seine Flotte zur führenden Seemacht.', 'Es entstehen zwei Bündnisse: der Attische Seebund und der Peloponnesische Bund.'],
      merksatz: 'Marathon (490), Salamis (480), Plataiai (479): Die kleinen griechischen Stadtstaaten besiegen gemeinsam die Weltmacht Persien.'
    },
    zwischen: {
      title: 'Zwischen den Kriegen (478–435 v. Chr.)',
      ursachen: ['Nach dem Sieg über Persien will Athen die Ägäis weiter schützen.', 'Sparta zieht sich auf die Peloponnes zurück.'],
      verlauf: ['478/477: Gründung des Attischen Seebunds auf Delos.', 'Naxos und Thasos wollen austreten und werden mit Gewalt zurückgeholt.', '454: Die Bundeskasse kommt nach Athen.', '446/445: Dreißigjähriger Frieden zwischen Athen und Sparta.'],
      folgen: ['Athen wird reich und mächtig: Perikles, Parthenon, Theater, Demokratie.', 'Aus dem Bündnis wird ein Reich. Sparta und seine Verbündeten fürchten Athen.'],
      merksatz: 'In diesen rund 50 Jahren (Pentekontaëtie) wird aus dem Verteidigungsbündnis ein athenisches Reich.'
    },
    pelop: {
      title: 'Peloponnesischer Krieg (431–404 v. Chr.)',
      ursachen: ['Spartas Angst vor der wachsenden Macht Athens (so sieht es Thukydides).', 'Streit um Kerkyra (433) und Poteidaia (432).', 'Das Megarische Psephisma: Athen sperrt Megara von seinen Märkten aus.'],
      verlauf: ['431–421: Archidamischer Krieg. Sparta verwüstet Attika, Athen kämpft zur See. Seuche in Athen, Pylos, Amphipolis, Nikiasfrieden.', '415–413: Sizilische Expedition endet in einer Katastrophe.', '413–404: Dekeleischer (Ionischer) Krieg. Persien bezahlt Spartas Flotte. 405 Aigospotamoi, 404 Kapitulation Athens.'],
      folgen: ['Sparta ist die Vormacht in Griechenland.', 'Athen verliert Flotte, Mauern und Seebund.', 'Ganz Griechenland ist geschwächt. Persien gewinnt Einfluss, später erobert Makedonien Griechenland.'],
      merksatz: 'Landmacht Sparta gegen Seemacht Athen: 27 Jahre Krieg, am Ende verliert Athen seine Flotte und damit den Krieg.'
    }
  };

  // ---------- Quiz ----------
  // type: mc (Auswahl), when (Jahr), where (Ort auf der Karte antippen)
  const QUIZ = [
    { c: 'perserreich', type: 'mc', q: 'Welcher König gründete das Perserreich?', a: ['Kyros II.', 'Xerxes I.', 'Kroisos', 'Leonidas'], ok: 0, ev: 'kyros550', why: 'Kyros stürzte um 550 v. Chr. die Meder und eroberte danach Lydien und Babylon.' },
    { c: 'perserreich', type: 'mc', q: 'Welches Reich zerstörte Kroisos, als er den Halys überschritt?', a: ['Sein eigenes', 'Das Perserreich', 'Babylon', 'Ägypten'], ok: 0, ev: 'kroisos547', why: 'Das Orakel hatte ein „großes Reich“ angekündigt, aber nicht gesagt, welches.' },
    { c: 'perserreich', type: 'where', q: 'Tippe auf Babylon, das Kyros 539 v. Chr. eroberte.', a: ['babylon', 'susa', 'sardes', 'memphis'], ok: 0, ev: 'babylon539', why: 'Babylon lag am Euphrat im heutigen Irak.' },
    { c: 'perserreich', type: 'mc', q: 'Welches Land eroberte Kambyses 525 v. Chr.?', a: ['Ägypten', 'Griechenland', 'Indien', 'Skythien'], ok: 0, ev: 'kambyses525', why: 'Bei Pelusion besiegte Kambyses den Pharao Psammetich III.' },
    { c: 'perserreich', type: 'mc', q: 'Was verband die Königsstraße des Dareios?', a: ['Sardes und Susa', 'Athen und Sparta', 'Babylon und Memphis', 'Byzantion und Rom'], ok: 0, ev: 'reich518', why: 'Die rund 2500 km lange Straße hatte 111 Stationen für Boten.' },
    { c: 'perserreich', type: 'mc', q: 'Warum fand Dareios bei den Skythen keinen Gegner für eine Schlacht?', a: ['Die Skythen wichen zurück und verbrannten das Land.', 'Die Skythen ergaben sich sofort.', 'Ein Sturm vernichtete sein Heer.', 'Die Donau war zugefroren.'], ok: 0, ev: 'skythen513', why: 'Die Reiterkrieger zogen sich immer weiter in die Steppe zurück.' },
    { c: 'ionisch', type: 'mc', q: 'Welche Stadt war der Mittelpunkt des Ionischen Aufstands?', a: ['Milet', 'Sparta', 'Athen', 'Korinth'], ok: 0, ev: 'aufstand499', why: 'Aristagoras, der Tyrann von Milet, rief 499 v. Chr. zum Aufstand auf.' },
    { c: 'ionisch', type: 'mc', q: 'Welche griechischen Städte halfen den Ioniern mit Schiffen?', a: ['Athen und Eretria', 'Sparta und Korinth', 'Theben und Argos', 'Niemand'], ok: 0, ev: 'hilfe498', why: 'Athen schickte 20 und Eretria 5 Schiffe. Sparta lehnte ab.' },
    { c: 'ionisch', type: 'where', q: 'Wo liegt Sardes, die Stadt, die 498 v. Chr. verbrannt wurde?', a: ['sardes', 'milet', 'byzantion', 'naxos'], ok: 0, ev: 'sardes498', why: 'Sardes liegt im Landesinneren Kleinasiens und war Sitz des persischen Satrapen.' },
    { c: 'ionisch', type: 'when', q: 'In welchem Jahr endete der Aufstand mit der Seeschlacht bei Lade?', a: ['494 v. Chr.', '480 v. Chr.', '510 v. Chr.', '431 v. Chr.'], ok: 0, ev: 'lade494', why: 'Nach der Niederlage bei Lade 494 v. Chr. fiel auch Milet.' },
    { c: 'ionisch', type: 'mc', q: 'Warum verloren die Ionier bei Lade?', a: ['Viele Schiffe, etwa die der Samier, flohen zu Beginn.', 'Sie hatten keine Schiffe.', 'Ein Erdbeben zerstörte ihre Flotte.', 'Sparta griff sie an.'], ok: 0, ev: 'lade494', why: 'Die Ionier waren uneinig. Die Samier verließen die Schlacht.' },
    { c: 'perser', type: 'mc', q: 'Was bedeutete die Forderung nach „Erde und Wasser“?', a: ['Unterwerfung unter den Großkönig', 'Ein Handelsvertrag', 'Ein Opfer für die Götter', 'Hilfe bei der Ernte'], ok: 0, ev: 'erde491', why: 'Wer Erde und Wasser gab, erkannte den Großkönig als Herrn an.' },
    { c: 'perser', type: 'where', q: 'Tippe auf Marathon, den Ort des athenischen Siegs 490 v. Chr.', a: ['marathon', 'thermopylai', 'plataiai', 'salamis'], ok: 0, ev: 'marathon490', why: 'Marathon liegt an der Nordostküste Attikas, etwa 40 km von Athen.' },
    { c: 'perser', type: 'mc', q: 'Wer führte die Athener bei Marathon?', a: ['Miltiades', 'Perikles', 'Leonidas', 'Lysander'], ok: 0, ev: 'marathon490', why: 'Miltiades hatte den Plan, die Perser im Laufschritt anzugreifen.' },
    { c: 'perser', type: 'mc', q: 'Wie wurden die Griechen an den Thermopylen besiegt?', a: ['Ein Verräter zeigte den Persern einen Bergpfad.', 'Sie hatten kein Wasser mehr.', 'Die Spartaner liefen davon.', 'Ein Sturm zerstörte ihre Schiffe.'], ok: 0, ev: 'thermopylen480', why: 'Ephialtes führte die Perser über einen Pfad in den Rücken der Griechen.' },
    { c: 'perser', type: 'mc', q: 'Was meinte Themistokles mit der „hölzernen Mauer“ aus dem Orakelspruch?', a: ['Die Schiffe der Flotte', 'Eine Mauer aus Holz um Athen', 'Die Wälder Attikas', 'Die Schilde der Hopliten'], ok: 0, ev: 'athenbrennt480', why: 'Er deutete den Spruch so, dass die Flotte Athen retten werde. Daraus wurde der Sieg bei Salamis.' },
    { c: 'perser', type: 'where', q: 'Wo fand die Seeschlacht von 480 v. Chr. statt, die Xerxes von einem Berg aus beobachtete?', a: ['salamis', 'artemision', 'lade', 'mykale'], ok: 0, ev: 'salamis480', why: 'In der engen Meerenge vor Salamis konnten die vielen persischen Schiffe nicht richtig kämpfen.' },
    { c: 'perser', type: 'when', q: 'Wann wurden die Perser bei Plataiai endgültig an Land geschlagen?', a: ['479 v. Chr.', '490 v. Chr.', '480 v. Chr.', '466 v. Chr.'], ok: 0, ev: 'plataiai479', why: 'Im August 479 v. Chr. siegte das Heer des Hellenenbunds unter Pausanias.' },
    { c: 'perser', type: 'mc', q: 'Woher hatte Athen das Geld für seine 200 neuen Trieren?', a: ['Aus den Silberminen von Laurion', 'Von den Persern', 'Aus Sparta', 'Aus dem Seebund'], ok: 0, ev: 'flotte483', why: 'Themistokles überzeugte die Athener, das Silber für Schiffe zu verwenden.' },
    { c: 'zwischen', type: 'where', q: 'Auf welcher Insel lag die erste Kasse des Attischen Seebunds?', a: ['delos', 'naxos', 'samos_s', 'melos_s'], ok: 0, ev: 'seebund478', why: 'Delos war eine heilige Insel des Apollon. 454 v. Chr. kam die Kasse nach Athen.' },
    { c: 'zwischen', type: 'mc', q: 'Was geschah mit Mitgliedern, die den Seebund verlassen wollten, wie Naxos oder Thasos?', a: ['Athen zwang sie mit Gewalt zurück.', 'Sie durften frei gehen.', 'Sie wurden persisch.', 'Sparta nahm sie auf.'], ok: 0, ev: 'naxos470', why: 'Aus dem freiwilligen Bündnis wurde nach und nach ein Reich unter Athens Herrschaft.' },
    { c: 'zwischen', type: 'mc', q: 'Wofür verwendete Athen unter Perikles auch das Geld des Seebunds?', a: ['Für Bauten wie den Parthenon', 'Für ein Geschenk an Sparta', 'Für einen Feldzug gegen Rom', 'Für die Olympischen Spiele'], ok: 0, ev: 'kasse454', why: 'Mit dem Geld der Bündner wurden die Tempel auf der Akropolis gebaut. Die Verbündeten waren darüber nicht erfreut.' },
    { c: 'pelop', type: 'mc', q: 'Was war laut Thukydides der wahre Grund für den Peloponnesischen Krieg?', a: ['Spartas Angst vor der wachsenden Macht Athens', 'Ein Streit um die Olympischen Spiele', 'Ein Angriff der Perser', 'Die Seuche in Athen'], ok: 0, ev: 'potidaia432', why: 'Die Streitfälle um Kerkyra, Poteidaia und Megara waren nur die Anlässe.' },
    { c: 'pelop', type: 'mc', q: 'Was war der Plan des Perikles zu Beginn des Krieges?', a: ['Hinter den Mauern bleiben und mit der Flotte kämpfen', 'Sparta sofort angreifen', 'Mit Persien verhandeln', 'Nach Sizilien segeln'], ok: 0, ev: 'archidamos431', why: 'Athen war zur See überlegen, Sparta an Land. Deshalb wollte Perikles keine Landschlacht.' },
    { c: 'pelop', type: 'where', q: 'Tippe auf Pylos, wo sich 425 v. Chr. Spartaner ergeben mussten.', a: ['pylos_s', 'sparta', 'amphipolis', 'mantineia_s'], ok: 0, ev: 'pylos425', why: 'Pylos liegt an der Westküste Messeniens. Davor liegt die Insel Sphakteria.' },
    { c: 'pelop', type: 'mc', q: 'Welcher berühmte Geschichtsschreiber wurde verbannt, weil er Amphipolis nicht retten konnte?', a: ['Thukydides', 'Herodot', 'Homer', 'Sokrates'], ok: 0, ev: 'amphipolis424', why: 'In der Verbannung schrieb Thukydides seine Geschichte des Peloponnesischen Krieges.' },
    { c: 'pelop', type: 'where', q: 'Welche Stadt wollten die Athener 415–413 v. Chr. erobern?', a: ['syrakus', 'karthago', 'rom', 'taras'], ok: 0, ev: 'sizilien415', why: 'Die Sizilische Expedition gegen Syrakus endete 413 v. Chr. in einer Katastrophe.' },
    { c: 'pelop', type: 'mc', q: 'Welcher Athener lief während des Krieges zu Sparta über?', a: ['Alkibiades', 'Perikles', 'Nikias', 'Kleon'], ok: 0, ev: 'sizilien415', why: 'Alkibiades floh 415 v. Chr. und riet den Spartanern unter anderem, Dekeleia zu besetzen.' },
    { c: 'pelop', type: 'mc', q: 'Wer gab Sparta das Geld für eine große Flotte?', a: ['Das Perserreich', 'Ägypten', 'Syrakus', 'Makedonien'], ok: 0, ev: 'persien412', why: 'Persische Satrapen wie Tissaphernes und später Kyros bezahlten Spartas Ruderer.' },
    { c: 'pelop', type: 'when', q: 'Wann verlor Athen bei Aigospotamoi fast seine ganze Flotte?', a: ['405 v. Chr.', '413 v. Chr.', '431 v. Chr.', '480 v. Chr.'], ok: 0, ev: 'aigospotamoi405', why: 'Lysander überraschte die Athener am Hellespont. Ein Jahr später kapitulierte Athen.' },
    { c: 'pelop', type: 'where', q: 'Tippe auf Aigospotamoi am Hellespont.', a: ['aigospotamoi', 'byzantion', 'kyzikos', 'mytilene'], ok: 0, ev: 'aigospotamoi405', why: 'Aigospotamoi liegt auf der europäischen Seite des Hellesponts, gegenüber von Lampsakos.' }
  ];

  const RULER_GROUPS = [['Perserreich', 'P'], ['Andere Reiche', 'N'], ['Ionier', 'I'], ['Sparta', 'S'], ['Athen', 'A'], ['Makedonien', '-'], ['Syrakus', 'N'], ['Ägypten', 'I']];
  window.HISTORY = {
    ID: 'griechen', STORAGE_KEY: 'hellas-karte-v1', TITLE: 'Hellas im Krieg', ICON: '🏛️',
    SUBTITLE: '560–404 v. Chr. · Aufstieg Persiens, Perserkriege, Athen gegen Sparta', ALL_LABEL: '560–404',
    VIEW: [37, 37, 0.72], VIEW_MOBILE: [30, 38], YEARS: 'bc', HOLD: 1.5, MAXZOOM: 20, KINDS: { reform: ['⚖️', 'Reform und Verwaltung'] }, ZREF: { w: 1132.6, h: 660 }, RULER_GROUPS,
    T, FACTIONS, PHASES, REGION_TIMELINE: R, LABELS, PLACES, ROUTES, EVENTS, RULERS, RULER_NOTES, OVERVIEW, QUIZ, START: T(560), END: T(404, 13) };
})();
