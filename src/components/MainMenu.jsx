import { DIFFICULTY_CONFIG, SONGS } from '../data/songs';
import { ArrowRightIcon, HomeIcon, MusicDiscIcon, SparklesIcon, TrophyIcon } from './Icons';

export default function MainMenu({
  t,
  difficulty,
  onSelectDifficulty,
  onStartGame,
  scores,
  onGoHome,
}) {
  const difficultyOrder = ['easy', 'medium', 'hard'];

  return (
    <main className="menu-shell menu-layout-split">
      {/* Left Studio Hero Column */}
      <section className="hero-card hero-panel">
        <div className="hero-top-row">
          <button type="button" className="ghost-nav-btn" onClick={onGoHome}>
            <HomeIcon className="w-4 h-4" />
            <span>На главную</span>
          </button>
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <SparklesIcon className="w-4 h-4" />
            <span>{SONGS.length} {t.songsCountLabel} • 1982–2025</span>
          </div>
        </div>

        <div className="hero-brand-stage">
          <div className="hero-emblem" aria-hidden="true">
            <div className="hero-emblem-halo" />
            <div className="hero-emblem-ring" />
            <div className="hero-emblem-disc">
              <MusicDiscIcon className="w-10 h-10" />
            </div>
          </div>

          <div className="hero-copy">
            <h1 className="hero-title">
              MUSIC QUIZ <span className="hero-title-uz">UZ</span> <span aria-hidden="true">🇺🇿</span>
            </h1>
            <p className="hero-tagline">{t.tagline}</p>
          </div>
        </div>

        <p className="hero-subtitle">{t.heroSubtitle}</p>

        <div className="score-strip">
          <div className="score-stat-card">
            <div className="score-stat-label">{t.currentScore}</div>
            <div className="score-stat-value">
              {scores.lastScore}{' '}
              <span className="score-stat-unit">{t.pointsUnit}</span>
            </div>
          </div>

          <div className="score-stat-card score-stat-card--teal">
            <div className="score-stat-label">
              <TrophyIcon className="w-4 h-4 inline-icon" />
              <span>{t.bestScore}</span>
            </div>
            <div className="score-stat-value score-stat-value--teal">
              {scores.bestScore}{' '}
              <span className="score-stat-unit">{t.pointsUnit}</span>
            </div>
          </div>
        </div>

        <div className="start-cta-wrap">
          <button type="button" className="primary-cta-btn" onClick={onStartGame}>
            <span>{t.startGame}</span>
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Right Glass Difficulty Channels Column */}
      <section className="difficulty-section difficulty-panel">
        <div className="difficulty-panel-header">
          <h2 className="section-heading">{t.selectDifficulty}</h2>
          <div className="panel-eq-decor" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="difficulty-grid">
          {difficultyOrder.map((key) => {
            const meta = t.difficulties[key];
            const cfg = DIFFICULTY_CONFIG[key];
            const isSelected = difficulty === key;
            const diffBest = scores.bestByDifficulty?.[key] || 0;

            return (
              <button
                key={key}
                type="button"
                className={`difficulty-card difficulty-card--${key} ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => onSelectDifficulty(key)}
              >
                <div className="difficulty-card-top">
                  <span className="difficulty-badge-pill">
                    <span>{meta.badge}</span>
                    <span>{meta.name}</span>
                  </span>
                  <span className="difficulty-best">
                    ★ {diffBest}
                  </span>
                </div>
                <p className="difficulty-desc">{meta.desc}</p>
                <div className="difficulty-rules" style={{ color: cfg.accent }}>
                  {meta.rules}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
