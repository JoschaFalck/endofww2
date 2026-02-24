// js/content/chapter4.js
// Kapitel 4: Kapitulation & Nachkrieg (Mai 1945)

export const chapter4Content = {
  title: 'Kapitel 4: Kapitulation & Nachkrieg',
  chapterNum: 4,

  boards: {
    ch4_board1: {
      title: 'Die bedingungslose Kapitulation (8. Mai 1945)',
      text: 'Am 8. Mai 1945 unterzeichnete Generalfeldmarschall Wilhelm Keitel im Berliner Stadtteil Karlshorst die bedingungslose Kapitulation Deutschlands. Dieser Tag heißt in vielen Ländern „VE Day" (Victory in Europe Day) oder „Tag der Befreiung". Der Zweite Weltkrieg in Europa war beendet. Im Pazifik kämpfte Japan noch bis zum 2. September 1945 weiter.',
      image: null,
      imageAlt: ''
    },
    ch4_board2: {
      title: 'Das Ausmaß der Zerstörung',
      text: 'Der Zweite Weltkrieg forderte weltweit zwischen 70 und 85 Millionen Menschenleben — mehr als jeder andere Krieg in der Geschichte. Darunter waren rund 6 Millionen jüdische Menschen, die im Holocaust systematisch ermordet wurden, sowie Millionen Sinti, Roma, Menschen mit Behinderungen, Homosexuelle und politische Gegner. Deutschland hatte diesen Krieg begonnen und trug die Hauptverantwortung.',
      image: null,
      imageAlt: ''
    },
    ch4_board3: {
      title: 'Besatzungszonen und Neuordnung',
      text: 'Deutschland wurde in vier Besatzungszonen aufgeteilt: eine amerikanische, eine britische, eine französische und eine sowjetische. Berlin selbst, obwohl tief im sowjetischen Gebiet liegend, wurde ebenfalls in vier Sektoren geteilt. Millionen Deutsche wurden aus den Ostgebieten vertrieben. Städte lagen in Trümmern. Das Land stand vor dem Nichts — wirtschaftlich, politisch und moralisch.',
      image: null,
      imageAlt: ''
    },
    ch4_board4: {
      title: 'Die Nürnberger Prozesse (1945–1946)',
      text: 'Führende Nationalsozialisten wurden vor dem Internationalen Militärtribunal in Nürnberg angeklagt — wegen Verbrechen gegen den Frieden, Kriegsverbrechen und Verbrechen gegen die Menschlichkeit. 12 Angeklagte wurden zum Tode verurteilt, darunter Hermann Göring. Die Prozesse setzten einen wichtigen Meilenstein im Völkerrecht: Auch Staatsoberhäupter können für Kriegsverbrechen zur Verantwortung gezogen werden.',
      image: './assets/images/ch4/nuernberg.jpg',
      imageAlt: 'Die Angeklagten auf der Anklagebank im Nürnberger Gerichtssaal, 1945/46'
    },
    ch4_board5: {
      title: 'Lehren aus der Geschichte',
      text: 'Aus dem Zweiten Weltkrieg entstanden neue internationale Institutionen: die Vereinten Nationen (1945), die Allgemeine Erklärung der Menschenrechte (1948) und später die Europäische Gemeinschaft — alles mit dem Ziel, zukünftige Kriege und Völkermorde zu verhindern. In Deutschland wurde das Grundgesetz 1949 verabschiedet, das die Würde des Menschen als obersten Wert verankert. „Nie wieder" wurde zum Leitsatz.',
      image: './assets/images/ch4/uno.jpg',
      imageAlt: 'Unterzeichnung der UN-Charta bei der Gründungskonferenz der Vereinten Nationen, San Francisco 1945'
    }
  },

  quiz: {
    title: 'Quiz — Kapitel 4: Kapitulation',
    passingScore: 3,
    questions: [
      {
        id: 'q4_1',
        text: 'Wann unterzeichnete Deutschland die bedingungslose Kapitulation?',
        options: ['30. April 1945', '2. Mai 1945', '8. Mai 1945', '9. September 1945'],
        correct: 2,
        explanation: 'Richtig: Die Kapitulation wurde am 8. Mai 1945 in Berlin-Karlshorst unterzeichnet.'
      },
      {
        id: 'q4_2',
        text: 'Wie viele Menschenleben forderte der Zweite Weltkrieg insgesamt?',
        options: ['Ca. 10 Millionen', 'Ca. 30 Millionen', 'Ca. 50 Millionen', '70–85 Millionen'],
        correct: 3,
        explanation: 'Richtig: Zwischen 70 und 85 Millionen Menschen verloren ihr Leben — mehr als in jedem anderen Krieg.'
      },
      {
        id: 'q4_3',
        text: 'In wie viele Besatzungszonen wurde Deutschland nach dem Krieg aufgeteilt?',
        options: ['Zwei', 'Drei', 'Vier', 'Sechs'],
        correct: 2,
        explanation: 'Richtig: Deutschland wurde in vier Zonen aufgeteilt: amerikanisch, britisch, französisch und sowjetisch.'
      },
      {
        id: 'q4_4',
        text: 'Was waren die Nürnberger Prozesse?',
        options: [
          'Strafprozesse gegen Kriegsgefangene',
          'Internationale Gerichtsverfahren gegen führende NS-Verbrecher wegen Kriegsverbrechen und Verbrechen gegen die Menschlichkeit',
          'Friedensverhandlungen zwischen Deutschland und den Alliierten',
          'Verhandlungen über die Reparationszahlungen Deutschlands'
        ],
        correct: 1,
        explanation: 'Richtig: In Nürnberg wurden NS-Führer vor einem internationalen Tribunal für ihre Verbrechen zur Rechenschaft gezogen.'
      },
      {
        id: 'q4_5',
        text: 'Welche internationale Organisation wurde 1945 gegründet, um zukünftige Kriege zu verhindern?',
        options: ['NATO', 'Europäische Union', 'Vereinte Nationen', 'Warschauer Pakt'],
        correct: 2,
        explanation: 'Richtig: Die Vereinten Nationen (UN) wurden 1945 gegründet, um Frieden und internationale Zusammenarbeit zu sichern.'
      }
    ]
  }
};
