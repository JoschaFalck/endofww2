// js/content/chapter3.js
// Kapitel 3: Das Ende des Krieges — Berlin 1945

export const chapter3Content = {
  title: 'Kapitel 3: Das Ende des Krieges',
  chapterNum: 3,

  boards: {
    ch3_board1: {
      title: 'Der Volkssturm',
      text: 'Im September 1944 befahl Hitler die Aufstellung des „Volkssturms": Männer von 16 bis 60 Jahren sollten zwangsweise kämpfen — darunter viele Jugendliche und alte Männer ohne ausreichende Ausbildung oder Ausrüstung. Sie wurden oft mit veralteten Waffen oder gar nichts an die Front geschickt. Der Volkssturm war ein Zeichen der Verzweiflung: Das NS-Regime opferte die letzten Reserven in einem Krieg, der längst verloren war.',
      image: null,
      imageAlt: ''
    },
    ch3_board2: {
      title: 'Die Sowjets vor Berlin (April 1945)',
      text: 'Ab dem 16. April 1945 begann die Rote Armee mit der Berliner Offensive. Über eine Million sowjetische Soldaten rückten auf die Hauptstadt des Deutschen Reiches vor. Berlin wurde zur Festung erklärt. Hunderttausende Zivilisten flohen oder versteckten sich in Kellern, während die Stadt unter Artilleriebeschuss und Bombardements zu versinken drohte. Hitler befand sich in seinem Führerbunker unter der Reichskanzlei.',
      image: './assets/images/ch3/berlin_1.jpg',
      imageAlt: 'Zerstörte Berliner Innenstadt mit sowjetischen Panzern und Artillerie, April/Mai 1945'
    },
    ch3_board3: {
      title: 'Hitlers Tod (30. April 1945)',
      text: 'Als die Sowjets in das Stadtzentrum eindrangen, erschoss sich Hitler am 30. April 1945 in seinem Bunker. Eva Braun, die er wenige Stunden zuvor geheiratet hatte, nahm Gift. Ihre Leichen wurden auf Hitlers Anweisung verbrannt. Hitler hatte als letzten Befehl gegeben, Deutschland solle zerstört werden, wenn das Reich falle — diesen sogenannten „Nero-Befehl" führten viele Befehlshaber nicht aus.',
      image: null,
      imageAlt: ''
    },
    ch3_board4: {
      title: 'Die rote Flagge über dem Reichstag',
      text: 'Am 30. April 1945 hissten sowjetische Soldaten die rote Flagge auf dem Reichstag in Berlin. Das Foto, das dabei entstand, wurde eines der ikonischsten Bilder des Zweiten Weltkriegs. Es symbolisierte den militärischen Zusammenbruch des Dritten Reiches. Am 2. Mai 1945 kapitulierte die Berliner Garnison. Über 300.000 deutsche Soldaten gerieten in Kriegsgefangenschaft.',
      image: './assets/images/ch3/berlin_2.jpg',
      imageAlt: 'Sowjetischer Soldat mit roter Flagge vor dem zerstörten Reichstag in Berlin, Mai 1945'
    },
    ch3_board5: {
      title: 'Berlin in Trümmern',
      text: 'Nach dem Ende der Kämpfe lag Berlin nahezu vollständig in Trümmern. Fast jedes Gebäude war beschädigt oder zerstört. Hunderttausende Zivilisten hatten ihr Leben verloren. Die Überlebenden litten unter extremem Hunger und fehlenden Grundversorgungen. Eine ganze Generation junger Männer war im Krieg gefallen. Nun musste die Bevölkerung mit den Folgen des Krieges und der NS-Herrschaft leben.',
      image: null,
      imageAlt: ''
    }
  },

  quiz: {
    title: 'Quiz — Kapitel 3: Berlin 1945',
    passingScore: 3,
    questions: [
      {
        id: 'q3_1',
        text: 'Was war der „Volkssturm"?',
        options: [
          'Eine Eliteeinheit der Wehrmacht',
          'Eine Zwangsrekrutierung von Männern zwischen 16 und 60 Jahren als letzte Kriegsreserve',
          'Eine Partisanengruppe des Widerstands',
          'Eine Propaganda-Kampagne der NSDAP'
        ],
        correct: 1,
        explanation: 'Richtig: Der Volkssturm bestand aus schlecht ausgerüsteten Männern und Jugendlichen, die im Verzweiflungskampf eingesetzt wurden.'
      },
      {
        id: 'q3_2',
        text: 'Wann begann die sowjetische Offensive auf Berlin?',
        options: ['Januar 1945', 'März 1945', '16. April 1945', '2. Mai 1945'],
        correct: 2,
        explanation: 'Richtig: Die Berliner Offensive der Roten Armee begann am 16. April 1945.'
      },
      {
        id: 'q3_3',
        text: 'Wann und wie starb Adolf Hitler?',
        options: [
          'Er wurde am 8. Mai 1945 von den Alliierten gefangengenommen',
          'Er starb am 30. April 1945 durch Selbstmord im Führerbunker',
          'Er entkam nach Argentinien',
          'Er fiel am 2. Mai 1945 im Straßenkampf'
        ],
        correct: 1,
        explanation: 'Richtig: Hitler erschoss sich am 30. April 1945 in seinem Bunker. Eva Braun nahm Gift.'
      },
      {
        id: 'q3_4',
        text: 'Was symbolisierte die rote Flagge auf dem Reichstag?',
        options: [
          'Den Beginn der DDR',
          'Den militärischen Zusammenbruch des Dritten Reiches und den Sieg der Sowjetunion',
          'Den Waffenstillstand zwischen Deutschland und der Sowjetunion',
          'Die Gründung der Sowjetunion'
        ],
        correct: 1,
        explanation: 'Richtig: Das Foto der Flagge wurde weltweit als Symbol für das Ende des NS-Regimes bekannt.'
      },
      {
        id: 'q3_5',
        text: 'Was war die Folge der Berliner Kämpfe für die Zivilbevölkerung?',
        options: [
          'Die Bevölkerung wurde sicher evakuiert',
          'Es gab kaum Schäden',
          'Hunderttausende Tote, zerstörte Stadt, Hunger und Obdachlosigkeit für die Überlebenden',
          'Die Stadt blieb durch einen Sonderfrieden verschont'
        ],
        correct: 2,
        explanation: 'Richtig: Berlin lag in Trümmern, die Bevölkerung litt unter den katastrophalen Folgen des Krieges.'
      }
    ]
  }
};
