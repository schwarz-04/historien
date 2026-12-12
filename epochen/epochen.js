// Liste der Epochen für das Menü und die Karte.
// start/end: Jahreszahlen (negativ = v. Chr., positiv = n. Chr.), nur für die Zeitleiste im Menü.
window.EPOCHEN = [
  {
    id: 'at', title: 'Das Alte Testament', icon: '📜', color: '#a8742a', v: 6,
    range: 'ca. 1850–400 v. Chr.', start: -1850, end: -400, events: 36, lehren: 11,
    text: 'Von Abraham über Mose, David und Salomo bis zum Exil in Babylon und der Rückkehr nach Jerusalem.',
    phases: [['erzvaeter', 'Erzväter'], ['aegypten', 'Ägypten und Auszug'], ['richter', 'Richterzeit'], ['koenigreich', 'Königreich'], ['getrennt', 'Israel und Juda'], ['exil', 'Exil und Rückkehr']]
  },
  {
    id: 'sagen', title: 'Griechische Sagen', icon: '🏺', color: '#b5651d', v: 6,
    range: 'Sagenzeit (nach antiker Zählung) bis Homer', start: -1300, end: -700, events: 35, lehren: 11,
    text: 'Herakles, Theseus und die Argonauten, der Trojanische Krieg, die Irrfahrten des Odysseus und des Aeneas – und wie Homer die Sagen aufschrieb.',
    phases: [['helden', 'Heldensagen'], ['troja', 'Trojanischer Krieg'], ['heimkehr', 'Irrfahrten und Heimkehr'], ['homer', 'Homer']]
  },
  {
    id: 'griechen', title: 'Hellas im Krieg', icon: '🏛️', color: '#1d5fae', v: 6,
    range: '560–404 v. Chr.', start: -560, end: -404, events: 83, lehren: 13,
    text: 'Der Aufstieg Persiens, der Ionische Aufstand, die Perserkriege und der Peloponnesische Krieg zwischen Athen und Sparta.',
    phases: [['perserreich', 'Aufstieg Persiens'], ['ionisch', 'Ionischer Aufstand'], ['perser', 'Perserkriege'], ['zwischen', 'Zwischen den Kriegen'], ['pelop', 'Peloponnesischer Krieg']]
  },
  {
    id: 'alexander', title: 'Alexander der Große', icon: '⚔️', color: '#c0392b', v: 6,
    range: '359–301 v. Chr.', start: -359, end: -301, events: 37, lehren: 11,
    text: 'Makedoniens Aufstieg, Alexanders Feldzug vom Hellespont bis nach Indien und der Zerfall seines Reiches.',
    phases: [['aufstieg', 'Aufstieg Makedoniens'], ['persien', 'Sieg über Persien'], ['osten', 'Zug nach Osten'], ['ende', 'Rückkehr und Tod'], ['diadochen', 'Diadochen']]
  },
  {
    id: 'rom', title: 'Das Römische Reich', icon: '🦅', color: '#8e1b1b', v: 6,
    range: '753 v. Chr.–476 n. Chr.', start: -753, end: 476, events: 56, lehren: 15,
    text: 'Von der sagenhaften Gründung über die Republik bis zum Weltreich der Kaiser und seinem Ende im Westen.',
    phases: [['koenigszeit', 'Königszeit'], ['republik', 'Republik'], ['kaiserzeit', 'Kaiserzeit']]
  },
  {
    id: 'nt', title: 'Das Neue Testament', icon: '✝️', color: '#2a7f62', v: 6,
    range: 'ca. 7 v. Chr.–100 n. Chr.', start: -7, end: 100, events: 37, lehren: 7,
    text: 'Das Leben Jesu in Galiläa und Jerusalem, die ersten Christen und die Reisen des Apostels Paulus.',
    phases: [['geburt', 'Geburt und Kindheit'], ['wirken', 'Wirken Jesu'], ['urgemeinde', 'Die ersten Christen'], ['paulus', 'Reisen des Paulus'], ['spaet', 'Rom und Ausblick']]
  },
  {
    id: 'mittelalter', title: 'Kriege im Mittelalter', icon: '🛡️', color: '#4a5d23', v: 6,
    range: '732–1492', start: 732, end: 1492, events: 40, lehren: 20,
    text: 'Von Karl Martell und Karl dem Großen über Wikinger, Hastings und den Mongolensturm bis zum Hundertjährigen Krieg, dem Fall Konstantinopels und Granada.',
    phases: [['frueh', 'Frühmittelalter'], ['hoch', 'Hochmittelalter'], ['hundert', 'Spätmittelalter'], ['ende', 'Ende des Mittelalters']]
  },
  {
    id: 'kreuzzuege', title: 'Die Kreuzzüge', icon: '✠', color: '#9c2a2a', v: 6,
    range: '1095–1291', start: 1095, end: 1291, events: 43, lehren: 14,
    text: 'Vom Aufruf in Clermont über die Eroberung Jerusalems, Saladin und Richard Löwenherz bis zum Fall Akkons.',
    phases: [['erster', 'Erster Kreuzzug'], ['staaten', 'Kreuzfahrerstaaten'], ['dritter', 'Dritter Kreuzzug'], ['spaete', 'Späte Kreuzzüge']]
  },
  {
    id: 'entdecker', title: 'Entdecker der Welt', icon: '🧭', color: '#1f6f8b', v: 6,
    range: '1271–1804', start: 1271, end: 1804, events: 42, lehren: 14,
    text: 'Marco Polo, Ibn Battuta und Zheng He, die Seefahrer Portugals, Kolumbus, Magellan, Cook und Humboldt – auf der Weltkarte.',
    phases: [['asien', 'Wege nach Asien'], ['afrika', 'Um Afrika herum'], ['amerika', 'Neue Welten'], ['umrundung', 'Eroberer und Weltumsegler'], ['pazifik', 'Vermessung der Welt']]
  },
  {
    id: 'machiavelli', title: 'Machiavelli und die Italienischen Kriege', icon: '🦊', color: '#7a2e2e', v: 6,
    range: '1469–1532', start: 1469, end: 1532, events: 37, lehren: 27,
    text: 'Florenz der Medici, Savonarola, Cesare Borgia, Päpste und Könige im Kampf um Italien – und was Machiavelli im „Fürsten“ und in den „Discorsi“ daraus lernte.',
    phases: [['medici', 'Florenz der Medici'], ['krieg', 'Die Franzosen kommen'], ['kanzlei', 'Im Dienst der Republik'], ['exil', 'Exil und „Der Fürst“'], ['spaet', 'Letzte Jahre']]
  },
  {
    id: 'revolution', title: 'Die Französische Revolution', icon: '🇫🇷', color: '#1e3a8a', v: 6,
    range: '1774–1804', start: 1774, end: 1804, events: 44, lehren: 14,
    text: 'Vom Ständestaat über den Sturm auf die Bastille, die Menschenrechte, die Republik und den Terror bis zur Kaiserkrönung Napoleons.',
    phases: [['vorabend', 'Vorabend'], ['revolution', 'Die Revolution beginnt'], ['republik', 'Republik und Terror'], ['direktorium', 'Direktorium'], ['napoleon', 'Napoleon']]
  }
];
