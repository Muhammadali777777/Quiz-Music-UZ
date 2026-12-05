import { useState } from 'react';
import { HomeIcon } from './Icons';

const LEVEL_NAMES = { easy: 'Лёгкий', medium: 'Средний', hard: 'Сложный' };
const POINTS = { easy: 100, medium: 150, hard: 200 };

export default function FilmGameView({ difficulty, questions, onFinish, onGoHome }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);

  const question = questions[currentIndex];
  const answered = selectedId !== null;
  const isCorrect = selectedId === question.film.id;
  const total = questions.length;
  const progress = ((currentIndex + (answered ? 1 : 0)) / total) * 100;
  const hasHint = difficulty !== 'hard';

  const selectAnswer = (film) => {
    if (answered) return;
    setSelectedId(film.id);
    if (film.id === question.film.id) {
      setCorrectCount((count) => count + 1);
      setScore((points) => points + POINTS[difficulty]);
    } else {
      setWrongCount((count) => count + 1);
    }
  };

  const advance = () => {
    if (currentIndex + 1 === total) {
      onFinish({ score, correctCount, wrongCount, total });
      return;
    }
    setCurrentIndex((index) => index + 1);
    setSelectedId(null);
    setHintVisible(false);
  };

  return (
    <main className="film-game-shell">
      <div className="game-top-bar">
        <button type="button" className="ghost-nav-btn" onClick={onGoHome}>
          <HomeIcon className="w-4 h-4" />
          <span>На главную</span>
        </button>
        <div className="film-game-badges">
          <span className="diff-chip">{LEVEL_NAMES[difficulty]}</span>
          <span className="live-score-chip">Очки: <strong>{score}</strong></span>
        </div>
      </div>

      <section className="film-progress-panel" aria-label="Прогресс игры">
        <div className="progress-labels">
          <span>Фильм <strong>{currentIndex + 1}</strong> / {total}</span>
          <span>Правильно: <strong>{correctCount}</strong></span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>

      <section className="film-quiz-card">
        <div className={`film-poster-stage ${question.film.image ? '' : 'film-poster-stage--text'}`}>
          {question.film.image ? (
            <img
              className="film-poster-image"
              src={question.film.image}
              alt={`Постер к вопросу о фильме ${question.film.year} года`}
            />
          ) : (
            <div className="film-description-card">
              <span className="film-description-icon" aria-hidden="true">🎞</span>
              <span className="film-description-label">Узнай фильм по описанию</span>
              <p>{question.film.description}</p>
            </div>
          )}
          <div className="film-poster-overlay" aria-hidden="true">
            <span>КАДР {String(currentIndex + 1).padStart(2, '0')}</span>
            <span>● REC</span>
          </div>
        </div>

        <div className="film-question-content">
          <div className="film-question-heading">
            <div>
              <span className="film-eyebrow">🎬 ВОПРОС {currentIndex + 1}</span>
              <h1>Как называется этот фильм?</h1>
            </div>
            {hasHint && (
              <button
                type="button"
                className="film-hint-btn"
                onClick={() => setHintVisible((visible) => !visible)}
                aria-expanded={hintVisible}
              >
                {hintVisible ? 'Скрыть подсказку' : 'Подсказка'}
              </button>
            )}
          </div>
          {hintVisible && <p className="film-hint-copy">{question.film.description}</p>}

          <div className="film-options-grid">
            {question.options.map((option, index) => {
              const isChosen = selectedId === option.id;
              let state = '';
              if (answered) {
                if (option.id === question.film.id) state = 'is-correct';
                else if (isChosen) state = 'is-wrong';
                else state = 'is-dimmed';
              }
              return (
                <button
                  type="button"
                  key={option.id}
                  className={`film-option-card ${state}`}
                  onClick={() => selectAnswer(option)}
                  disabled={answered}
                >
                  <span className="film-option-number">0{index + 1}</span>
                  <span>{option.title}</span>
                  <span className="film-option-mark" aria-hidden="true">
                    {answered && option.id === question.film.id ? '✓' : ''}
                    {answered && isChosen && !isCorrect ? '×' : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className={`film-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
              <div>
                <strong>{isCorrect ? `Верно! +${POINTS[difficulty]} очков` : 'Не совсем! Правильный ответ:'}</strong>
                {!isCorrect && <span>{question.film.title}</span>}
                <small>{question.film.year} год</small>
              </div>
              {question.film.source && (
                <a href={question.film.source} target="_blank" rel="noreferrer">
                  Источник постера / описания ↗
                </a>
              )}
              <button type="button" className="next-song-btn" onClick={advance}>
                {currentIndex + 1 === total ? 'Результаты' : 'Следующий фильм'} <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
