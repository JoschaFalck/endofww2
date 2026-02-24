// js/content/chapter1.js
// Kapitel 1: Stalingrad & die Wende (Winter 1942/43)

export const chapter1Content = {
  title: 'Kapitel 1: Stalingrad & die Wende',
  chapterNum: 1,

  boards: {
    ch1_board1: {
      title: 'Die Lage vor Stalingrad',
      text: 'Im Sommer 1942 startete die deutsche Wehrmacht die Offensive „Fall Blau" in Richtung Kaukasus und Stalingrad. Die Stadt am Fluss Wolga war ein wichtiges Industrie- und Verkehrszentrum. Außerdem trug sie den Namen Stalins — für Hitler ein Symbol, das er um jeden Preis einnehmen wollte. Bis September 1942 hatten deutsche Truppen weite Teile der Stadt überrannt. Doch der Kampf in den Ruinen wurde zum mörderischen Häuserkampf.',
      image: './assets/images/ch1/stalingrad_1.jpg',
      imageAlt: 'Deutsche Soldaten auf einem Panzer im Winterfeldzug vor Stalingrad, 1942'
    },
    ch1_board2: {
      title: 'Operation Uranus: Die Einkesselung',
      text: 'Am 19. November 1942 startete die Rote Armee die Operation Uranus. Sowjetische Verbände griffen von Nord und Süd an und schlossen in nur vier Tagen einen Ring um die deutsche 6. Armee. Über 300.000 Soldaten unter Generalfeldmarschall Friedrich Paulus saßen im sogenannten „Kessel" fest. Hitler verbot jeden Rückzug und erklärte Stalingrad zur „Festung".',
      image: './assets/images/ch1/stalingrad_2.jpg',
      imageAlt: 'Sowjetischer Soldat hisst die rote Flagge über dem befreiten Stalingrad, Februar 1943'
    },
    ch1_board3: {
      title: 'Hitlers Befehl: Halten bis zum letzten Mann',
      text: 'Hitler versprach, die eingeschlossene Armee per Luftbrücke zu versorgen. Doch die Luftwaffe konnte maximal ein Viertel des benötigten Nachschubs liefern. Die Soldaten litten unter extremem Hunger, Kälte (bis zu −40 °C) und Munitionsmangel. Viele starben nicht durch feindliches Feuer, sondern an Erfrierungen und Krankheiten. Ein Ausbruchsversuch wurde durch Hitlers Befehl verhindert.',
      image: null,
      imageAlt: ''
    },
    ch1_board4: {
      title: 'Die Kapitulation (2. Februar 1943)',
      text: 'Am 31. Januar 1943 ergab sich Generalfeldmarschall Paulus — er war der erste deutsche Generalfeldmarschall, der je in Gefangenschaft geriet. Am 2. Februar 1943 endete der letzte organisierte Widerstand. Nur noch rund 91.000 entkräftete Soldaten überlebten die Kapitulation. Von diesen kehrten bis 1955 weniger als 6.000 aus sowjetischer Kriegsgefangenschaft nach Deutschland zurück.',
      image: null,
      imageAlt: ''
    },
    ch1_board5: {
      title: 'Die Bedeutung des Wendepunkts',
      text: 'Stalingrad war der entscheidende Wendepunkt des Zweiten Weltkriegs im Osten. Erstmals erlebte die deutsche Bevölkerung eine schwere und unumkehrbare Niederlage. Propagandaminister Goebbels rief im Februar 1943 den „Totalen Krieg" aus. Doch die strategische Initiative war dauerhaft auf die Sowjetunion übergegangen — Deutschland konnte im Osten keine großen Offensiven mehr führen.',
      image: null,
      imageAlt: ''
    }
  },

  quiz: {
    title: 'Quiz — Kapitel 1: Stalingrad',
    passingScore: 3,
    questions: [
      {
        id: 'q1_1',
        text: 'In welchem Jahr endete die Schlacht von Stalingrad mit der deutschen Kapitulation?',
        options: ['1941', '1942', '1943', '1944'],
        correct: 2,
        explanation: 'Richtig: Die 6. Armee kapitulierte am 2. Februar 1943.'
      },
      {
        id: 'q1_2',
        text: 'Wie hieß die sowjetische Operation, die die deutsche 6. Armee einkesselte?',
        options: ['Operation Barbarossa', 'Operation Uranus', 'Operation Overlord', 'Operation Bagration'],
        correct: 1,
        explanation: 'Richtig: Operation Uranus begann am 19. November 1942 und schloss die 6. Armee ein.'
      },
      {
        id: 'q1_3',
        text: 'Wie viele deutsche Soldaten saßen im Kessel von Stalingrad fest?',
        options: ['Etwa 50.000', 'Etwa 150.000', 'Über 300.000', 'Über 600.000'],
        correct: 2,
        explanation: 'Richtig: Über 300.000 Soldaten der 6. Armee waren eingeschlossen.'
      },
      {
        id: 'q1_4',
        text: 'Warum konnten die deutschen Soldaten nicht aus dem Kessel ausbrechen?',
        options: [
          'Die Soldaten wollten nicht kämpfen',
          'Hitler befahl, die Stadt als Festung zu halten und verbot jeden Rückzug',
          'Es gab keinen Ausweg mehr',
          'Die Straßen waren durch Schnee blockiert'
        ],
        correct: 1,
        explanation: 'Richtig: Hitler verbot ausdrücklich jeden Rückzug und erklärte Stalingrad zur Festung.'
      },
      {
        id: 'q1_5',
        text: 'Warum war Stalingrad ein Wendepunkt des Krieges?',
        options: [
          'Deutschland begann danach neue Angriffe',
          'Die Sowjetunion übernahm die strategische Initiative — Deutschland konnte im Osten nicht mehr siegen',
          'Die USA traten erst danach in den Krieg ein',
          'Es war nur eine kleine, unwichtige Niederlage'
        ],
        correct: 1,
        explanation: 'Richtig: Nach Stalingrad hatte Deutschland nie wieder die Stärke für eine große Offensive im Osten.'
      }
    ]
  }
};
