import { useState } from 'react';
import AudioLibraryModal from './components/AudioLibraryModal';
import BackgroundVisuals from './components/BackgroundVisuals';
import FilmGameView from './components/FilmGameView';
import FilmMenu from './components/FilmMenu';
import FilmResultsView from './components/FilmResultsView';
import GameSelection from './components/GameSelection';
import GameView from './components/GameView';
import Header from './components/Header';
import MainMenu from './components/MainMenu';
import ResultsView from './components/ResultsView';
import { buildFilmQuestions } from './data/films';
import { buildQuizQuestions } from './data/songs';
import { TRANSLATIONS } from './data/translations';
import { playClickSfx, playFinishSfx } from './utils/soundFx';
import {
  loadCustomAudioUrls,
  loadLanguage,
  loadScores,
  loadUiSound,
  saveCustomAudioUrls,
  saveLanguage,
  saveScores,
  saveUiSound,
} from './utils/storage';

export default function App() {
  const [language, setLanguage] = useState(loadLanguage);
  const [uiSoundEnabled, setUiSoundEnabled] = useState(loadUiSound);
  const [difficulty, setDifficulty] = useState('easy');
  const [view, setView] = useState('hub');
  const [filmDifficulty, setFilmDifficulty] = useState('easy');
  const [filmQuestions, setFilmQuestions] = useState([]);
  const [filmResults, setFilmResults] = useState(null);
  const [scores, setScores] = useState(loadScores);
  const [questions, setQuestions] = useState([]);
  const [sessionResults, setSessionResults] = useState(null);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [customSources, setCustomSources] = useState(loadCustomAudioUrls);

  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  const handleSelectLanguage = (code) => {
    playClickSfx(uiSoundEnabled);
    setLanguage(code);
    saveLanguage(code);
  };

  const handleToggleUiSound = () => {
    const next = !uiSoundEnabled;
    setUiSoundEnabled(next);
    saveUiSound(next);
    if (next) {
      playClickSfx(true);
    }
  };

  const handleSelectDifficulty = (diff) => {
    playClickSfx(uiSoundEnabled);
    setDifficulty(diff);
  };

  const startSession = (diff = difficulty) => {
    playClickSfx(uiSoundEnabled);
    const built = buildQuizQuestions(diff);
    setQuestions(built);
    setSessionResults(null);
    setIsNewRecord(false);
    setIsMusicPlaying(false);
    setView('game');
  };

  const handleGoHome = () => {
    playClickSfx(uiSoundEnabled);
    setIsMusicPlaying(false);
    setView('hub');
  };

  const startFilmSession = () => {
    playClickSfx(uiSoundEnabled);
    setFilmQuestions(buildFilmQuestions(filmDifficulty));
    setFilmResults(null);
    setView('film-game');
  };

  const handleFinishFilmGame = (results) => {
    playFinishSfx(uiSoundEnabled);
    setFilmResults(results);
    setView('film-results');
  };

  const handleFinishGame = (results) => {
    setIsMusicPlaying(false);
    playFinishSfx(uiSoundEnabled);
    const updated = saveScores(results.score, difficulty);
    setScores({
      bestScore: updated.bestScore,
      lastScore: updated.lastScore,
      bestByDifficulty: updated.bestByDifficulty,
    });
    setIsNewRecord(updated.isNewRecord);
    setSessionResults(results);
    setView('results');
  };

  const handleSetCustomSource = (songId, url) => {
    setCustomSources((prev) => {
      const next = { ...prev, [songId]: url };
      saveCustomAudioUrls(next);
      return next;
    });
  };

  const handleResetCustomSource = (songId) => {
    setCustomSources((prev) => {
      const next = { ...prev };
      delete next[songId];
      saveCustomAudioUrls(next);
      return next;
    });
  };

  return (
    <div className="app-root">
      <BackgroundVisuals isPlaying={isMusicPlaying} />

      <div className="app-container">
        <Header
          t={t}
          language={language}
          onSelectLanguage={handleSelectLanguage}
          uiSoundEnabled={uiSoundEnabled}
          onToggleUiSound={handleToggleUiSound}
          onOpenLibrary={() => {
            playClickSfx(uiSoundEnabled);
            setLibraryOpen(true);
          }}
          showLibrary={view === 'menu' || view === 'game' || view === 'results'}
          onLogoClick={handleGoHome}
        />

        {view === 'hub' && (
          <GameSelection
            onSelectMusic={() => setView('menu')}
            onSelectFilms={() => setView('film-menu')}
          />
        )}

        {view === 'menu' && (
          <MainMenu
            t={t}
            difficulty={difficulty}
            onSelectDifficulty={handleSelectDifficulty}
            onStartGame={() => startSession(difficulty)}
            scores={scores}
            onGoHome={handleGoHome}
          />
        )}

        {view === 'film-menu' && (
          <FilmMenu
            difficulty={filmDifficulty}
            onSelectDifficulty={(nextDifficulty) => {
              playClickSfx(uiSoundEnabled);
              setFilmDifficulty(nextDifficulty);
            }}
            onStart={startFilmSession}
            onGoHome={handleGoHome}
          />
        )}

        {view === 'film-game' && filmQuestions.length > 0 && (
          <FilmGameView
            difficulty={filmDifficulty}
            questions={filmQuestions}
            onFinish={handleFinishFilmGame}
            onGoHome={handleGoHome}
          />
        )}

        {view === 'film-results' && filmResults && (
          <FilmResultsView
            results={filmResults}
            onPlayAgain={startFilmSession}
            onGoHome={handleGoHome}
          />
        )}

        {view === 'game' && questions.length > 0 && (
          <GameView
            t={t}
            difficulty={difficulty}
            questions={questions}
            customSources={customSources}
            uiSoundEnabled={uiSoundEnabled}
            onAttachLocalFile={handleSetCustomSource}
            onExitToMenu={handleGoHome}
            onFinishGame={handleFinishGame}
            onPlayingChange={setIsMusicPlaying}
          />
        )}

        {view === 'results' && sessionResults && (
          <ResultsView
            t={t}
            difficulty={difficulty}
            results={sessionResults}
            isNewRecord={isNewRecord}
            bestScore={scores.bestScore}
            onPlayAgain={() => startSession(difficulty)}
            onGoHome={handleGoHome}
          />
        )}
      </div>

      {libraryOpen && (
        <AudioLibraryModal
          t={t}
          customSources={customSources}
          onSetCustomSource={handleSetCustomSource}
          onResetCustomSource={handleResetCustomSource}
          onClose={() => {
            playClickSfx(uiSoundEnabled);
            setLibraryOpen(false);
          }}
        />
      )}
    </div>
  );
}
