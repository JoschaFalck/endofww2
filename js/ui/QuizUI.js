// js/ui/QuizUI.js
// Kapitel-Quiz: Fragen anzeigen, auswerten, Ergebnis zeigen

export class QuizUI {
  constructor() {
    this.el = document.getElementById('quiz-overlay');
    this._answers = [];
    this._attempted = false;
  }

  show(quizData, onComplete) {
    this._answers = new Array(quizData.questions.length).fill(null);
    this._attempted = false;
    this.el.innerHTML = '';
    this.el.classList.remove('hidden');
    this._renderQuiz(quizData, onComplete);
  }

  hide() {
    this.el.classList.add('hidden');
    this.el.innerHTML = '';
  }

  _renderQuiz(quizData, onComplete) {
    const wrap = document.createElement('div');
    wrap.className = 'quiz-wrapper';

    // Titel
    const h2 = document.createElement('h2');
    h2.textContent = quizData.title;
    wrap.appendChild(h2);

    const intro = document.createElement('p');
    intro.className = 'quiz-intro';
    intro.textContent = `Beantworte alle ${quizData.questions.length} Fragen. Zum Bestehen benötigst du mindestens ${quizData.passingScore} richtige Antworten.`;
    wrap.appendChild(intro);

    // Fragen
    quizData.questions.forEach((q, qi) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'quiz-question';

      const qText = document.createElement('p');
      qText.className = 'quiz-q-text';
      qText.innerHTML = `<strong>${qi + 1}. ${q.text}</strong>`;
      qDiv.appendChild(qText);

      const optGroup = document.createElement('div');
      optGroup.className = 'quiz-options';

      q.options.forEach((opt, oi) => {
        const label = document.createElement('label');
        label.className = 'quiz-option';

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = `q_${qi}`;
        radio.value = oi;
        radio.addEventListener('change', () => {
          this._answers[qi] = oi;
          label.classList.add('selected');
          // Geschwister-Labels deselektieren
          optGroup.querySelectorAll('.quiz-option').forEach(l => l.classList.remove('selected'));
          label.classList.add('selected');
        });

        label.appendChild(radio);
        label.appendChild(document.createTextNode(opt));
        optGroup.appendChild(label);
      });

      qDiv.appendChild(optGroup);
      wrap.appendChild(qDiv);
    });

    // Abgabe-Button
    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-primary quiz-submit';
    submitBtn.textContent = 'Antworten abgeben';
    submitBtn.addEventListener('click', () => {
      const unanswered = this._answers.filter(a => a === null).length;
      if (unanswered > 0) {
        const warning = wrap.querySelector('.quiz-warning') || document.createElement('p');
        warning.className = 'quiz-warning';
        warning.textContent = `Bitte beantworte noch ${unanswered} Frage(n).`;
        if (!wrap.querySelector('.quiz-warning')) wrap.insertBefore(warning, submitBtn);
        return;
      }
      this._evaluate(quizData, onComplete);
    });
    wrap.appendChild(submitBtn);

    this.el.appendChild(wrap);
  }

  _evaluate(quizData, onComplete) {
    let score = 0;
    const results = quizData.questions.map((q, i) => {
      const correct = this._answers[i] === q.correct;
      if (correct) score++;
      return { correct, explanation: q.explanation, selected: this._answers[i], correctIdx: q.correct };
    });
    this._showResults(score, quizData, results, onComplete);
  }

  _showResults(score, quizData, results, onComplete) {
    const total  = quizData.questions.length;
    const passed = score >= quizData.passingScore;

    this.el.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'quiz-wrapper quiz-results';

    const heading = document.createElement('h2');
    heading.className = passed ? 'result-pass' : 'result-fail';
    heading.textContent = passed
      ? `Bestanden! ${score} von ${total} Punkten`
      : `Nicht bestanden — ${score} von ${total} Punkten`;
    wrap.appendChild(heading);

    const subtitle = document.createElement('p');
    subtitle.textContent = passed
      ? 'Gut gemacht! Du kannst das nächste Kapitel betreten.'
      : `Du brauchst mindestens ${quizData.passingScore} Punkte. Lies die Erklärungen unten.`;
    wrap.appendChild(subtitle);

    // Erklärungen
    const expSection = document.createElement('div');
    expSection.className = 'explanations';
    results.forEach((r, i) => {
      const div = document.createElement('div');
      div.className = `explanation ${r.correct ? 'correct' : 'wrong'}`;
      div.innerHTML = `
        <span class="exp-icon">${r.correct ? '✓' : '✗'}</span>
        <span><strong>Frage ${i + 1}:</strong> ${r.explanation}</span>`;
      expSection.appendChild(div);
    });
    wrap.appendChild(expSection);

    // Weiter-Button
    const continueBtn = document.createElement('button');
    continueBtn.className = 'btn btn-primary';
    continueBtn.textContent = passed
      ? (quizData.chapterNum === 4 ? 'Zur Abschlussprüfung' : 'Weiter zum nächsten Kapitel')
      : 'Quiz wiederholen';
    continueBtn.addEventListener('click', () => {
      if (passed || this._attempted) {
        onComplete({ score, passed: true });  // Nach 2. Versuch immer weiterlassen
      } else {
        this._attempted = true;
        this.show(quizData, onComplete);
      }
    });
    wrap.appendChild(continueBtn);

    if (!passed && !this._attempted) {
      const skipBtn = document.createElement('button');
      skipBtn.className = 'btn btn-secondary';
      skipBtn.textContent = 'Trotzdem weitermachen';
      skipBtn.addEventListener('click', () => onComplete({ score, passed: false }));
      wrap.appendChild(skipBtn);
    }

    this.el.appendChild(wrap);
  }
}
