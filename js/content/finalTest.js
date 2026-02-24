// js/content/finalTest.js
// Abschlussprüfung — 15 Fragen über alle vier Kapitel

export const finalTestData = {
  title: 'Abschlussprüfung: Der Zweite Weltkrieg 1943–1945',
  passingScore: 10,  // von 15 (67 %)
  questions: [
    // ── Kapitel 1: Stalingrad ──────────────────────────────
    {
      id: 'ft_01', chapter: 1,
      text: 'Wann endete die Schlacht von Stalingrad mit der deutschen Kapitulation?',
      options: ['Februar 1942', 'November 1942', 'Februar 1943', 'Juni 1944'],
      correct: 2,
      explanation: 'Die 6. Armee kapitulierte am 2. Februar 1943.'
    },
    {
      id: 'ft_02', chapter: 1,
      text: 'Wie hieß die sowjetische Einkesselungsoperation bei Stalingrad?',
      options: ['Operation Barbarossa', 'Operation Uranus', 'Operation Overlord', 'Operation Bagration'],
      correct: 1,
      explanation: 'Operation Uranus schloss am 23. November 1942 über 300.000 deutsche Soldaten ein.'
    },
    {
      id: 'ft_03', chapter: 1,
      text: 'Wer war der Oberbefehlshaber der eingekesselten deutschen 6. Armee?',
      options: ['Erwin Rommel', 'Wilhelm Keitel', 'Friedrich Paulus', 'Heinz Guderian'],
      correct: 2,
      explanation: 'Generalfeldmarschall Friedrich Paulus war Oberbefehlshaber der 6. Armee und kapitulierte am 31. Januar 1943.'
    },
    {
      id: 'ft_04', chapter: 1,
      text: 'Wie viele der eingekesselten Soldaten überlebten und gerieten in Gefangenschaft?',
      options: ['Ca. 10.000', 'Ca. 91.000', 'Ca. 200.000', 'Ca. 300.000'],
      correct: 1,
      explanation: 'Rund 91.000 geschwächte Soldaten überlebten die Kapitulation — von denen kehrten bis 1955 weniger als 6.000 zurück.'
    },
    {
      id: 'ft_05', chapter: 1,
      text: 'Was bedeutet „Wendepunkt" im Zusammenhang mit Stalingrad?',
      options: [
        'Deutschland begann danach eine neue Offensive',
        'Die strategische Initiative wechselte dauerhaft zur Sowjetunion',
        'Die USA traten erst nach Stalingrad in den Krieg ein',
        'Stalingrad war eine bedeutungslose Niederlage'
      ],
      correct: 1,
      explanation: 'Nach Stalingrad konnte Deutschland im Osten keine strategischen Offensiven mehr führen — die Initiative lag bei der Sowjetunion.'
    },

    // ── Kapitel 2: D-Day ───────────────────────────────────
    {
      id: 'ft_06', chapter: 2,
      text: 'Wann fand der D-Day statt?',
      options: ['6. Juni 1943', '6. Juni 1944', '8. Mai 1945', '16. April 1945'],
      correct: 1,
      explanation: 'Der D-Day war der 6. Juni 1944 — die alliierte Landung in der Normandie.'
    },
    {
      id: 'ft_07', chapter: 2,
      text: 'An welchem Strandabschnitt hatten die Alliierten die schwersten Verluste?',
      options: ['Utah Beach', 'Juno Beach', 'Gold Beach', 'Omaha Beach'],
      correct: 3,
      explanation: 'An Omaha Beach fielen über 2.000 amerikanische Soldaten allein am 6. Juni 1944.'
    },
    {
      id: 'ft_08', chapter: 2,
      text: 'Warum täuschten die Alliierten die Deutschen über den geplanten Landungsort?',
      options: [
        'Um die Normandie überraschend angreifen zu können',
        'Um mehr Zeit für die Planung zu gewinnen',
        'Weil sie selbst unsicher über den Landungsort waren',
        'Um Hitler in Sicherheit zu wiegen'
      ],
      correct: 0,
      explanation: 'Die Täuschungsaktion „Operation Fortitude" ließ Hitler glauben, der Angriff käme bei Calais — so war die Normandie weniger gesichert.'
    },
    {
      id: 'ft_09', chapter: 2,
      text: 'Was war der Atlantikwall?',
      options: [
        'Eine Grenzlinie zwischen Frankreich und Belgien',
        'Ein Küstenbefestigungssystem aus Bunkern, Minen und Geschützen',
        'Ein militärisches Bündnis der Atlantik-Anrainerstaaten',
        'Eine U-Boot-Abwehrlinie im Atlantik'
      ],
      correct: 1,
      explanation: 'Der Atlantikwall war ein ausgedehntes Befestigungssystem an der europäischen Atlantikküste.'
    },

    // ── Kapitel 3: Berlin 1945 ─────────────────────────────
    {
      id: 'ft_10', chapter: 3,
      text: 'Wann begann die sowjetische Offensive auf Berlin?',
      options: ['Januar 1945', 'März 1945', '16. April 1945', '30. April 1945'],
      correct: 2,
      explanation: 'Die Berliner Offensive der Roten Armee begann am 16. April 1945.'
    },
    {
      id: 'ft_11', chapter: 3,
      text: 'Was war der Volkssturm?',
      options: [
        'Eine neue Panzertruppe der Wehrmacht',
        'Eine Zwangsrekrutierung von Männern zwischen 16 und 60 Jahren',
        'Eine Partisanengruppe des deutschen Widerstands',
        'Eine SS-Elite-Einheit'
      ],
      correct: 1,
      explanation: 'Der Volkssturm bestand aus zwangsrekrutierten Männern jeglichen Alters — ein Zeichen totaler Kriegsverzweiflung.'
    },
    {
      id: 'ft_12', chapter: 3,
      text: 'Wann und wie starb Adolf Hitler?',
      options: [
        'Er wurde am 8. Mai 1945 festgenommen',
        'Er starb am 30. April 1945 durch Selbstmord',
        'Er entkam nach Südamerika',
        'Er fiel im April 1945 im Straßenkampf'
      ],
      correct: 1,
      explanation: 'Hitler erschoss sich am 30. April 1945 in seinem Führerbunker. Eva Braun nahm Gift.'
    },

    // ── Kapitel 4: Kapitulation ────────────────────────────
    {
      id: 'ft_13', chapter: 4,
      text: 'Wann unterzeichnete Deutschland die bedingungslose Kapitulation?',
      options: ['30. April 1945', '2. Mai 1945', '8. Mai 1945', '2. September 1945'],
      correct: 2,
      explanation: 'Die bedingungslose Kapitulation wurde am 8. Mai 1945 in Berlin-Karlshorst unterzeichnet.'
    },
    {
      id: 'ft_14', chapter: 4,
      text: 'In wie viele Besatzungszonen wurde Deutschland aufgeteilt?',
      options: ['Zwei', 'Drei', 'Vier', 'Fünf'],
      correct: 2,
      explanation: 'Deutschland wurde in vier Besatzungszonen aufgeteilt: amerikanisch, britisch, französisch und sowjetisch.'
    },
    {
      id: 'ft_15', chapter: 4,
      text: 'Welche internationale Organisation wurde 1945 nach dem Krieg gegründet?',
      options: ['NATO', 'Europäische Union', 'Vereinte Nationen', 'Warschauer Pakt'],
      correct: 2,
      explanation: 'Die Vereinten Nationen (UN) wurden 1945 gegründet, um Frieden und internationale Zusammenarbeit zu sichern.'
    }
  ]
};
