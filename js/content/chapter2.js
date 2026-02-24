// js/content/chapter2.js
// Kapitel 2: D-Day & die Westfront (Juni 1944)

export const chapter2Content = {
  title: 'Kapitel 2: D-Day & die Westfront',
  chapterNum: 2,

  boards: {
    ch2_board1: {
      title: 'Operation Overlord: Die Planung',
      text: 'Nach jahrelanger Vorbereitung landeten die Alliierten am 6. Juni 1944 in der Normandie (Frankreich). Fast 156.000 Soldaten aus den USA, Großbritannien, Kanada und weiteren Ländern griffen gleichzeitig an fünf Strandabschnitten an. Über 11.000 Flugzeuge und fast 7.000 Schiffe unterstützten die Aktion. Es war die größte Amphibienoperation der Geschichte.',
      image: './assets/images/ch2/normandie_1.jpg',
      imageAlt: 'Luftbild der Landungsstrände in der Normandie mit hunderten alliierten Schiffen, 6. Juni 1944'
    },
    ch2_board2: {
      title: 'Der Atlantikwall',
      text: 'Die Deutschen hatten die europäische Küste mit dem „Atlantikwall" gesichert: Tausende Bunker, Minen, Stacheldraht, Panzersperren und Geschütze sollten eine Landung verhindern. Trotz dieser Befestigungen gelang den Alliierten die Überraschung — nicht zuletzt durch eine ausgeklügelte Täuschungsaktion, die Hitler glauben ließ, der Angriff käme weiter nördlich bei Calais.',
      image: null,
      imageAlt: ''
    },
    ch2_board3: {
      title: 'Omaha Beach: Der blutigste Tag',
      text: 'Am Strandabschnitt „Omaha Beach" erlitten die amerikanischen Truppen die schwersten Verluste des D-Days: über 2.000 Tote und Verwundete an einem einzigen Tag. Deutsche Maschinengewehre und Artillerie mähten die Soldaten nieder, bevor sie den Strand überqueren konnten. Trotz dieser enormen Verluste hielten die Alliierten den Brückenkopf und drangen ins Landesinnere vor.',
      image: './assets/images/ch2/normandie_2.jpg',
      imageAlt: 'Alliierte Soldaten waten durch das Wasser auf den Normandie-Strand zu, 6. Juni 1944'
    },
    ch2_board4: {
      title: 'Die strategische Bedeutung',
      text: 'Der D-Day eröffnete eine zweite Kriegsfront in Westeuropa. Deutschland musste nun gleichzeitig kämpfen: im Osten gegen die Sowjetunion, im Westen gegen die Westalliierten und im Süden in Italien. Die bereits erschöpften deutschen Kräfte konnten diesem Druck auf Dauer nicht standhalten. Bis Ende August 1944 hatten die Alliierten Paris befreit.',
      image: null,
      imageAlt: ''
    },
    ch2_board5: {
      title: 'Der Vormarsch ins Reich',
      text: 'Im September 1944 überschritten erste alliierte Einheiten die deutsch-belgische Grenze. Im Westen rückte man auf das Rheinland vor. Der Krieg näherte sich nun auch aus dem Westen dem deutschen Kernland. Die Bevölkerung erlebte Bombenangriffe und die Schrecken des Krieges, der nun auf deutschem Boden stattfand.',
      image: null,
      imageAlt: ''
    }
  },

  quiz: {
    title: 'Quiz — Kapitel 2: D-Day',
    passingScore: 3,
    questions: [
      {
        id: 'q2_1',
        text: 'Wann fand der D-Day statt?',
        options: ['6. Juni 1943', '6. Juni 1944', '8. Mai 1945', '19. November 1942'],
        correct: 1,
        explanation: 'Richtig: Der D-Day war der 6. Juni 1944.'
      },
      {
        id: 'q2_2',
        text: 'Wie hieß die alliierte Landungsoperation am D-Day?',
        options: ['Operation Uranus', 'Operation Barbarossa', 'Operation Overlord', 'Operation Market Garden'],
        correct: 2,
        explanation: 'Richtig: Die Operation hieß „Overlord" — die größte Amphibienoperation der Geschichte.'
      },
      {
        id: 'q2_3',
        text: 'An welchem Strand erlitten die Alliierten am 6. Juni 1944 die schwersten Verluste?',
        options: ['Utah Beach', 'Gold Beach', 'Juno Beach', 'Omaha Beach'],
        correct: 3,
        explanation: 'Richtig: An „Omaha Beach" fielen über 2.000 amerikanische Soldaten an einem einzigen Tag.'
      },
      {
        id: 'q2_4',
        text: 'Warum war der D-Day strategisch so wichtig für die Alliierten?',
        options: [
          'Er beendete den Krieg sofort',
          'Er eröffnete eine zweite Front in Westeuropa und zwang Deutschland, an mehreren Fronten zu kämpfen',
          'Er führte direkt zum Tod Hitlers',
          'Er befreite Polen'
        ],
        correct: 1,
        explanation: 'Richtig: Deutschland musste nun gleichzeitig im Osten, Westen und Süden kämpfen — das überforderte seine Kräfte.'
      },
      {
        id: 'q2_5',
        text: 'Was war der Atlantikwall?',
        options: [
          'Eine Mauer zwischen Deutschland und Frankreich',
          'Ein System aus Bunkern, Minen und Geschützen an der europäischen Küste',
          'Ein Handelsabkommen der Atlantik-Länder',
          'Eine Grenzlinie zwischen Nord- und Südfrankreich'
        ],
        correct: 1,
        explanation: 'Richtig: Der Atlantikwall war ein ausgedehntes Befestigungssystem entlang der Atlantikküste.'
      }
    ]
  }
};
