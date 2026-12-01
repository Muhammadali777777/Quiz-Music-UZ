import { HomeIcon, RefreshIcon, SparklesIcon, TrophyIcon } from './Icons';

export default function ResultsView({
  t,
  difficulty,
  results,
  isNewRecord,
  bestScore,
  onPlayAgain,
  onGoHome,
}) {
  const { score, correctCount, wrongCount, total } = results;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  let rankText = t.results.ranks.tryMore;
  if (accuracy >= 85) rankText = t.results.ranks.legend;
  else if (accuracy >= 65) rankText = t.results.ranks.pro;
  else if (accuracy >= 40) rankText = t.results.ranks.good;

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - accuracy / 100);
  const diffMeta = t.difficulties[difficulty];

  return (
    <main className="results-shell">
      <section className="results-card">
        {isNewRecord && (
          <div className="new-record-pill">
            <SparklesIcon className="w-4 h-4" />
            <span>{t.results.newRecord}</span>
          </div>
        )}

        <div className="results-ring-wrap">
          <svg viewBox="0 0 140 140" className="results-ring-svg">
            <defs>
              <linearGradient id="resGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#2DD4BF" />
              </linearGradient>
            </defs>
            <circle cx="70" cy="70" r={radius} className="results-ring-bg" />
            <circle
              cx="70"
              cy="70"
              r={radius}
              className="results-ring-fill"
              stroke="url(#resGrad)"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="results-ring-center">
            <div className="results-pct">{accuracy}%</div>
            <div className="results-pct-label">{t.results.accuracy}</div>
          </div>
        </div>

        <h1 className="results-title">{t.results.title}</h1>
        <p className="results-rank">{rankText}</p>
        <div className="results-diff-tag">
          {diffMeta.badge} {diffMeta.name}
        </div>

        <div className="results-stats-grid">
          <div className="res-stat-box res-stat-box--green">
            <div className="res-stat-num">{correctCount}</div>
            <div className="res-stat-lbl">{t.results.correctAnswers}</div>
          </div>

          <div className="res-stat-box res-stat-box--red">
            <div className="res-stat-num">{wrongCount}</div>
            <div className="res-stat-lbl">{t.results.wrongAnswers}</div>
          </div>

          <div className="res-stat-box res-stat-box--gold">
            <div className="res-stat-num">{score}</div>
            <div className="res-stat-lbl">{t.results.totalScore}</div>
          </div>

          <div className="res-stat-box">
            <div className="res-stat-num">
              <TrophyIcon className="w-5 h-5 inline-icon" /> {bestScore}
            </div>
            <div className="res-stat-lbl">{t.bestScore}</div>
          </div>
        </div>

        <div className="results-actions">
          <button type="button" className="primary-cta-btn" onClick={onPlayAgain}>
            <RefreshIcon className="w-5 h-5" />
            <span>{t.results.playAgain}</span>
          </button>

          <button type="button" className="secondary-cta-btn" onClick={onGoHome}>
            <HomeIcon className="w-5 h-5" />
            <span>{t.results.toHome}</span>
          </button>
        </div>
      </section>
    </main>
  );
}
