import { useEffect, useState } from 'react';
import { DIFFICULTY_CONFIG } from '../data/songs';
import { playClickSfx, playCorrectSfx, playWrongSfx } from '../utils/soundFx';
import CircularPlayer from './CircularPlayer';
import { ArrowRightIcon, CheckIcon, CloseIcon, HomeIcon } from './Icons';

export default function GameView({
  t,
  difficulty,
  questions,
  customSources,
  uiSoundEnabled,
  onAttachLocalFile,
  onExitToMenu,
  onFinishGame,
  onPlayingChange,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [earnedPoints, setEarnedPoints] = useState(0);

  const cfg = DIFFICULTY_CONFIG[difficulty];
  const diffMeta = t.difficulties[difficulty];
  const currentQ = questions[currentIndex];
  const total = questions.length;
  const remaining = total - currentIndex - (selectedId ? 1 : 0);
  const answered = selectedId !== null;
  const isCorrect = answered && selectedId === currentQ.song.id;

  const customUrl = customSources[currentQ.song.id];
  const effectiveAudioUrl = customUrl || currentQ.song.audioUrl;

  const handleSelectOption = (optionSong) => {
    if (answered) return;
    setSelectedId(optionSong.id);

    if (optionSong.id === currentQ.song.id) {
      const bonus = streak * cfg.streakBonus;
      const gained = cfg.basePoints + bonus;
      playCorrectSfx(uiSoundEnabled);
      setScore((prev) => prev + gained);
      setCorrectCount((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      setEarnedPoints(gained);
    } else {
      playWrongSfx(uiSoundEnabled);
      setWrongCount((prev) => prev + 1);
      setStreak(0);
      setEarnedPoints(0);
    }
  };

  const handleAdvance = (overrideStats = null) => {
    playClickSfx(uiSoundEnabled);
    if (currentIndex + 1 >= total) {
      onFinishGame(
        overrideStats || {
          score,
          correctCount,
          wrongCount,
          total,
        }
      );
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedId(null);
      setEarnedPoints(0);
    }
  };

  const handleSkipUnavailable = () => {
    playClickSfx(uiSoundEnabled);
    if (currentIndex + 1 >= total) {
      onFinishGame({
        score,
        correctCount,
        wrongCount,
        total: Math.max(1, correctCount + wrongCount),
      });
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedId(null);
      setEarnedPoints(0);
    }
  };

  // Keyboard shortcuts 1-4 for options, Enter for Next Song
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (!answered && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
        const idx = Number(e.code.replace('Digit', '')) - 1;
        if (currentQ.options[idx]) {
          handleSelectOption(currentQ.options[idx]);
        }
      } else if (answered && e.code === 'Enter') {
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const progressPct = ((currentIndex + (answered ? 1 : 0)) / total) * 100;

  return (
    <main className="game-shell">
      <div className="game-top-bar">
        <button type="button" className="ghost-nav-btn" onClick={onExitToMenu}>
          <HomeIcon className="w-4 h-4" />
          <span>{t.exitToMenu}</span>
        </button>

        <div className="game-badges-group">
          <span className="diff-chip">
            {diffMeta.badge} {diffMeta.name}
          </span>
          {streak >= 2 && <span className="streak-chip">🔥 {t.game.streak} x{streak}</span>}
          <span className="live-score-chip">
            {t.game.score}: <strong>{score}</strong>
          </span>
        </div>
      </div>

      {/* Progress Bar & Remaining Counter */}
      <div className="progress-panel">
        <div className="progress-labels">
          <span>
            {t.game.questionOf} <strong>{currentIndex + 1}</strong> / {total}
          </span>
          <span>
            {t.game.remaining}: <strong>{remaining}</strong>
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Main Split Concert Console */}
      <div className="quiz-card quiz-console">
        <div className="quiz-console-player">
          <p className="quiz-prompt">{t.game.listenPrompt}</p>

          <CircularPlayer
            key={`${currentIndex}-${currentQ.song.id}`}
            t={t}
            song={currentQ.song}
            audioUrl={effectiveAudioUrl}
            isCustomSource={Boolean(customUrl)}
            snippetDuration={cfg.snippetDuration}
            maxListens={cfg.maxListens}
            allowHint={cfg.allowHint}
            answered={answered}
            uiSoundEnabled={uiSoundEnabled}
            onPlayingChange={onPlayingChange}
            onAttachLocalFile={onAttachLocalFile}
            onSkipQuestion={handleSkipUnavailable}
          />
        </div>

        <div className="quiz-console-answers">
          {/* 4 Answer Cards */}
          <div className="options-grid">
            {currentQ.options.map((opt) => {
              const isChosen = selectedId === opt.id;
              const isRightSong = opt.id === currentQ.song.id;

              let stateClass = '';
              if (answered) {
                if (isRightSong) {
                  stateClass = 'is-correct';
                } else if (isChosen) {
                  stateClass = 'is-wrong';
                } else {
                  stateClass = 'is-dimmed';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={answered}
                  className={`option-card ${stateClass}`}
                  onClick={() => handleSelectOption(opt)}
                >
                  <span className="option-accent-bar" aria-hidden="true" />
                  <span className="option-text">
                    <span className="option-title">{opt.title}</span>
                    <span className="option-artist">{opt.artist}</span>
                  </span>
                  <span className="option-status-icon">
                    {answered && isRightSong && <CheckIcon className="w-5 h-5" />}
                    {answered && isChosen && !isRightSong && <CloseIcon className="w-5 h-5" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Answer Feedback + Next Song Button */}
          {answered && (
            <div className={`feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
              <div className="feedback-song-reveal">
                <img
                  src={currentQ.song.coverUrl}
                  alt={currentQ.song.title}
                  className="feedback-cover"
                />
                <div>
                  <div className="feedback-headline">
                    {isCorrect ? (
                      <>
                        <span>{t.game.correctFeedback}</span>
                        <span className="points-pop">+{earnedPoints}</span>
                      </>
                    ) : (
                      <span>{t.game.wrongFeedback}</span>
                    )}
                  </div>
                  <div className="feedback-track-info">
                    <strong>{currentQ.song.title}</strong> — {currentQ.song.artist} ({currentQ.song.year})
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="next-song-btn"
                onClick={() => handleAdvance()}
              >
                <span>{currentIndex + 1 >= total ? t.game.finishQuiz : t.game.nextSong}</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
            </div>
          )}

          <div className="keyboard-tip">{t.game.keyboardTip}</div>
        </div>
      </div>
    </main>
  );
}
