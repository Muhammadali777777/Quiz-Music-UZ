import { HomeIcon } from './Icons';

const LEVELS = [
  { id: 'easy', badge: '🟢', name: 'Лёгкий', detail: 'Знакомые фильмы и подсказка к каждому вопросу' },
  { id: 'medium', badge: '🟡', name: 'Средний', detail: 'Популярные фильмы и меньше очевидные подсказки' },
  { id: 'hard', badge: '🔴', name: 'Сложный', detail: 'Редкие фильмы без дополнительных подсказок' },
];

export default function FilmMenu({ difficulty, onSelectDifficulty, onStart, onGoHome }) {
  return (
    <main className="film-menu-shell">
      <button type="button" className="ghost-nav-btn" onClick={onGoHome}>
        <HomeIcon className="w-4 h-4" />
        <span>На главную</span>
      </button>

      <section className="film-menu-panel">
        <div className="film-menu-copy">
          <span className="film-eyebrow">🎞️ 30 ИСТОРИЙ НА БОЛЬШОМ ЭКРАНЕ</span>
          <h1>Найти кино</h1>
          <p>Узнай фильм по постеру или подсказке. Выбери сложность и проверь свою киноманскую память.</p>
          <div className="film-menu-decoration" aria-hidden="true">
            <span>▰</span><span>▰</span><span>▰</span><span>▰</span><span>▰</span>
          </div>
        </div>

        <div className="film-level-section">
          <h2>Выбери уровень</h2>
          <div className="film-level-grid">
            {LEVELS.map((level) => (
              <button
                type="button"
                key={level.id}
                className={`film-level-card ${difficulty === level.id ? 'is-selected' : ''}`}
                onClick={() => onSelectDifficulty(level.id)}
                aria-pressed={difficulty === level.id}
              >
                <span className="film-level-title">{level.badge} {level.name}</span>
                <span className="film-level-detail">{level.detail}</span>
                <span className="film-level-count">10 вопросов</span>
              </button>
            ))}
          </div>
          <button type="button" className="primary-cta-btn film-start-btn" onClick={onStart}>
            Начать игру <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </main>
  );
}
