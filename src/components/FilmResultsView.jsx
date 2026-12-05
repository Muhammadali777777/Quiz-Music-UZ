import { HomeIcon, RefreshIcon } from './Icons';

export default function FilmResultsView({ results, onPlayAgain, onGoHome }) {
  const accuracy = results.total > 0 ? Math.round((results.correctCount / results.total) * 100) : 0;
  return (
    <main className="film-results-shell">
      <section className="film-results-card">
        <span className="film-results-icon" aria-hidden="true">🎞️</span>
        <span className="film-eyebrow">СЕАНС ЗАВЕРШЁН</span>
        <h1>Отличная игра!</h1>
        <p className="film-results-subtitle">Вот как ты справился с кино-викториной</p>
        <div className="film-results-accuracy">
          <strong>{accuracy}%</strong>
          <span>правильных ответов</span>
        </div>
        <div className="film-results-stats">
          <div className="film-result-stat film-result-stat--green">
            <strong>{results.correctCount}</strong><span>Правильных</span>
          </div>
          <div className="film-result-stat film-result-stat--red">
            <strong>{results.wrongCount}</strong><span>Неправильных</span>
          </div>
          <div className="film-result-stat film-result-stat--gold">
            <strong>{results.score}</strong><span>Всего очков</span>
          </div>
        </div>
        <div className="film-results-actions">
          <button type="button" className="primary-cta-btn" onClick={onPlayAgain}>
            <RefreshIcon className="w-5 h-5" /> Играть снова
          </button>
          <button type="button" className="secondary-cta-btn" onClick={onGoHome}>
            <HomeIcon className="w-5 h-5" /> На главную
          </button>
        </div>
      </section>
    </main>
  );
}
