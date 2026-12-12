// Liste der Epochen für das Menü und die Karte.
// start/end: Jahreszahlen (negativ = v. Chr., positiv = n. Chr.), nur für die Zeitleiste im Menü.
window.EPOCHEN = [
  {
    id: 'at', title: 'Das Alte Testament', icon: '📜', color: '#a8742a', v: 4,
    range: 'ca. 1850–400 v. Chr.', start: -1850, end: -400, events: 36,
    text: 'Von Abraham über Mose, David und Salomo bis zum Exil in Babylon und der Rückkehr nach Jerusalem.',
    phases: [['erzvaeter', 'Erzväter'], ['aegypten', 'Ägypten und Auszug'], ['richter', 'Richterzeit'], ['koenigreich', 'Königreich'], ['getrennt', 'Israel und Juda'], ['exil', 'Exil und Rückkehr']]
  },
  {
    id: 'griechen', title: 'Hellas im Krieg', icon: '🏛️', color: '#1d5fae', v: 4,
    range: '560–404 v. Chr.', start: -560, end: -404, events: 83,
    text: 'Der Aufstieg Persiens, der Ionische Aufstand, die Perserkriege und der Peloponnesische Krieg zwischen Athen und Sparta.',
    phases: [['perserreich', 'Aufstieg Persiens'], ['ionisch', 'Ionischer Aufstand'], ['perser', 'Perserkriege'], ['zwischen', 'Zwischen den Kriegen'], ['pelop', 'Peloponnesischer Krieg']]
  },
  {
    id: 'alexander', title: 'Alexander der Große', icon: '⚔️', color: '#c0392b', v: 4,
    range: '359–301 v. Chr.', start: -359, end: -301, events: 37,
    text: 'Makedoniens Aufstieg, Alexanders Feldzug vom Hellespont bis nach Indien und der Zerfall seines Reiches.',
    phases: [['aufstieg', 'Aufstieg Makedoniens'], ['persien', 'Sieg über Persien'], ['osten', 'Zug nach Osten'], ['ende', 'Rückkehr und Tod'], ['diadochen', 'Diadochen']]
  },
  {
    id: 'rom', title: 'Das Römische Reich', icon: '🦅', color: '#8e1b1b', v: 4,
    range: '753 v. Chr.–476 n. Chr.', start: -753, end: 476, events: 56,
    text: 'Von der sagenhaften Gründung über die Republik bis zum Weltreich der Kaiser und seinem Ende im Westen.',
    phases: [['koenigszeit', 'Königszeit'], ['republik', 'Republik'], ['kaiserzeit', 'Kaiserzeit']]
  },
  {
    id: 'nt', title: 'Das Neue Testament', icon: '✝️', color: '#2a7f62', v: 4,
    range: 'ca. 7 v. Chr.–100 n. Chr.', start: -7, end: 100, events: 37,
    text: 'Das Leben Jesu in Galiläa und Jerusalem, die ersten Christen und die Reisen des Apostels Paulus.',
    phases: [['geburt', 'Geburt und Kindheit'], ['wirken', 'Wirken Jesu'], ['urgemeinde', 'Die ersten Christen'], ['paulus', 'Reisen des Paulus'], ['spaet', 'Rom und Ausblick']]
  }
];
