(function () {
  function initQuiz() {
    var container = document.querySelector('.mini-quiz');
    if (!container) return;

    var startBtn = container.querySelector('.quiz-start-btn');
    var exitBtn = container.querySelector('.quiz-exit-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        document.body.classList.add('quiz-mode');
        container.scrollTop = 0;
      });
    }
    if (exitBtn) {
      exitBtn.addEventListener('click', function () {
        document.body.classList.remove('quiz-mode');
      });
    }

    var questions = container.querySelectorAll('.quiz-question');
    var resultEl = container.querySelector('.quiz-result');
    var total = questions.length;

    function updateResult() {
      var answered = 0;
      var correct = 0;
      questions.forEach(function (q) {
        var chosen = q.querySelector('input:checked');
        if (chosen) {
          answered++;
          if (chosen.value === q.getAttribute('data-correct')) correct++;
        }
      });

      if (answered === 0) {
        if (resultEl) resultEl.textContent = '';
        return;
      }
      if (resultEl) {
        resultEl.textContent = 'Результат: ' + correct + ' из ' + answered + (answered === total ? ' (' + Math.round((correct / total) * 100) + '%)' : '');
        resultEl.className = 'quiz-result quiz-result-show' + (correct === total && answered === total ? ' quiz-result-full' : '');
      }
    }

    questions.forEach(function (q) {
      var options = q.querySelectorAll('.quiz-option input');
      var feedback = q.querySelector('.quiz-feedback');
      var correctIndex = parseInt(q.getAttribute('data-correct'), 10);

      options.forEach(function (input, index) {
        input.addEventListener('change', function () {
          q.querySelectorAll('.quiz-option').forEach(function (opt) {
            opt.classList.remove('quiz-correct', 'quiz-incorrect');
          });
          var label = input.closest('.quiz-option');
          if (index === correctIndex) {
            label.classList.add('quiz-correct');
            if (feedback) feedback.textContent = 'Верно!';
            if (feedback) feedback.className = 'quiz-feedback quiz-feedback-ok';
          } else {
            label.classList.add('quiz-incorrect');
            var correctLabel = q.querySelectorAll('.quiz-option')[correctIndex];
            if (correctLabel) correctLabel.classList.add('quiz-correct');
            if (feedback) {
              feedback.textContent = 'Неверно. Правильный ответ отмечен зелёным.';
              feedback.className = 'quiz-feedback quiz-feedback-err';
            }
          }
          updateResult();
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuiz);
  } else {
    initQuiz();
  }
})();
