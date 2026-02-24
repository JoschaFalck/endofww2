// js/ui/FinalTestUI.js
// Abschlussprüfung + Zertifikat mit Druckfunktion

export class FinalTestUI {
  constructor() {
    this.el = document.getElementById('quiz-overlay');
    this._answers = [];
  }

  show(testData, onComplete) {
    this._answers = new Array(testData.questions.length).fill(null);
    this.el.innerHTML = '';
    this.el.classList.remove('hidden');
    this._render(testData, onComplete);
  }

  hide() {
    this.el.classList.add('hidden');
    this.el.innerHTML = '';
  }

  _render(testData, onComplete) {
    const wrap = document.createElement('div');
    wrap.className = 'quiz-wrapper final-test';

    const h1 = document.createElement('h1');
    h1.textContent = testData.title;
    wrap.appendChild(h1);

    const intro = document.createElement('p');
    intro.className = 'quiz-intro';
    intro.innerHTML = `<strong>${testData.questions.length} Fragen</strong> über alle vier Kapitel. Zum Bestehen brauchst du <strong>${testData.passingScore} richtige Antworten</strong>.<br>Lies jede Frage sorgfältig.`;
    wrap.appendChild(intro);

    // Fragen nach Kapitel gruppieren
    const chapters = [1, 2, 3, 4];
    const chapTitles = [
      'Kapitel 1: Stalingrad',
      'Kapitel 2: D-Day',
      'Kapitel 3: Berlin 1945',
      'Kapitel 4: Kapitulation'
    ];

    let globalIdx = 0;
    for (let ci = 0; ci < chapters.length; ci++) {
      const chNum = chapters[ci];
      const chQuestions = testData.questions.filter(q => q.chapter === chNum);
      if (chQuestions.length === 0) continue;

      const section = document.createElement('div');
      section.className = 'test-section';

      const sTitle = document.createElement('h3');
      sTitle.className = 'test-section-title';
      sTitle.textContent = chapTitles[ci];
      section.appendChild(sTitle);

      for (const q of chQuestions) {
        const qi = globalIdx++;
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
          radio.name = `ft_q_${qi}`;
          radio.value = oi;
          radio.addEventListener('change', () => {
            this._answers[qi] = oi;
            optGroup.querySelectorAll('.quiz-option').forEach(l => l.classList.remove('selected'));
            label.classList.add('selected');
          });
          label.appendChild(radio);
          label.appendChild(document.createTextNode(opt));
          optGroup.appendChild(label);
        });

        qDiv.appendChild(optGroup);
        section.appendChild(qDiv);
      }

      wrap.appendChild(section);
    }

    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-primary quiz-submit';
    submitBtn.textContent = 'Abschlussprüfung abgeben';
    submitBtn.addEventListener('click', () => {
      const unanswered = this._answers.filter(a => a === null).length;
      if (unanswered > 0) {
        const w = wrap.querySelector('.quiz-warning') || document.createElement('p');
        w.className = 'quiz-warning';
        w.textContent = `Bitte beantworte noch ${unanswered} Frage(n).`;
        if (!wrap.querySelector('.quiz-warning')) wrap.insertBefore(w, submitBtn);
        return;
      }
      this._evaluate(testData, onComplete);
    });
    wrap.appendChild(submitBtn);
    this.el.appendChild(wrap);
  }

  _evaluate(testData, onComplete) {
    let score = 0;
    const results = testData.questions.map((q, i) => {
      const correct = this._answers[i] === q.correct;
      if (correct) score++;
      return { correct, explanation: q.explanation, q };
    });
    this._showCertificate(score, testData, results, onComplete);
    onComplete({ score });
  }

  _showCertificate(score, testData, results, onComplete) {
    const total  = testData.questions.length;
    const passed = score >= testData.passingScore;
    const pct    = Math.round((score / total) * 100);

    const grade = pct >= 87 ? 'Sehr gut (1)'
                : pct >= 73 ? 'Gut (2)'
                : pct >= 60 ? 'Befriedigend (3)'
                : pct >= 50 ? 'Ausreichend (4)'
                : 'Nicht bestanden';

    this.el.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'quiz-wrapper final-result';

    // Zertifikat-Box
    const cert = document.createElement('div');
    cert.className = `certificate ${passed ? 'pass' : 'fail'}`;
    cert.innerHTML = `
      <div class="cert-header">
        <h1>${passed ? '🏅 Lernspiel erfolgreich abgeschlossen!' : 'Abschlussprüfung abgegeben'}</h1>
      </div>
      <div class="cert-body">
        <p class="cert-score">${score} / ${total} Punkte (${pct}%)</p>
        <p class="cert-grade">Bewertung: <strong>${grade}</strong></p>
        <p class="cert-topic">Thema: Der Zweite Weltkrieg 1943–1945</p>
        <p class="cert-date">Datum: ${new Date().toLocaleDateString('de-DE')}</p>
      </div>
      ${passed ? '<p class="cert-praise">Du hast alle Kapitel erkundet und die Abschlussprüfung bestanden. Gut gemacht!</p>' : ''}
    `;
    wrap.appendChild(cert);

    // Ergebnisübersicht
    const expTitle = document.createElement('h3');
    expTitle.textContent = 'Auswertung aller Fragen:';
    expTitle.style.marginTop = '1.5rem';
    wrap.appendChild(expTitle);

    const expList = document.createElement('div');
    expList.className = 'explanations';
    results.forEach((r, i) => {
      const div = document.createElement('div');
      div.className = `explanation ${r.correct ? 'correct' : 'wrong'}`;
      div.innerHTML = `
        <span class="exp-icon">${r.correct ? '✓' : '✗'}</span>
        <span><strong>Frage ${i + 1}:</strong> ${r.explanation}</span>`;
      expList.appendChild(div);
    });
    wrap.appendChild(expList);

    // Buttons
    const btnRow = document.createElement('div');
    btnRow.className = 'btn-row';

    const printBtn = document.createElement('button');
    printBtn.className = 'btn btn-secondary';
    printBtn.textContent = 'Zertifikat drucken';
    printBtn.addEventListener('click', () => window.print());
    btnRow.appendChild(printBtn);

    const menuBtn = document.createElement('button');
    menuBtn.className = 'btn btn-primary';
    menuBtn.textContent = 'Zurück zum Hauptmenü';
    menuBtn.addEventListener('click', () => {
      this.hide();
      onComplete({ score, returnToMenu: true });
    });
    btnRow.appendChild(menuBtn);

    wrap.appendChild(btnRow);
    this.el.appendChild(wrap);
  }
}
