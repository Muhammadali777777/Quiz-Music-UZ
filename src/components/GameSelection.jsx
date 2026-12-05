import { FILMS } from '../data/films';
import { SONGS } from '../data/songs';
import { ArrowRightIcon, MusicDiscIcon } from './Icons';

export default function GameSelection({ onSelectMusic, onSelectFilms }) {
  return (
    <main className="game-selection">
      <div className="selection-heading">
        <span className="selection-eyebrow">MUSIC QUIZ UZ</span>
        <h1>Выбери свою игру</h1>
        <p>Два мира — музыка и кино. Какой вызов примешь сегодня?</p>
      </div>

      <div className="game-choice-grid">
        <button
          type="button"
          className="game-choice-card game-choice-card--music"
          onClick={onSelectMusic}
        >
          <div className="choice-art choice-art--music" aria-hidden="true">
            <img src={SONGS[0].coverUrl} alt="" />
            <span className="choice-art-icon"><MusicDiscIcon className="w-10 h-10" /></span>
            <span className="choice-glow" />
          </div>
          <div className="choice-content">
            <span className="choice-kicker">24 ТРЕКА · 3 УРОВНЯ</span>
            <h2>🎵 Найти музыку</h2>
            <p>Угадывай известные узбекские песни по музыкальным отрывкам.</p>
            <span className="choice-play">Играть <ArrowRightIcon className="w-5 h-5" /></span>
          </div>
        </button>

        <button
          type="button"
          className="game-choice-card game-choice-card--film"
          onClick={onSelectFilms}
        >
          <div className="choice-art choice-art--film" aria-hidden="true">
            <span className="film-frame film-frame--one" />
            <span className="film-frame film-frame--two" />
            <span className="film-clapper">▶</span>
            <span className="choice-glow" />
          </div>
          <div className="choice-content">
            <span className="choice-kicker">30 ФИЛЬМОВ · 3 УРОВНЯ</span>
            <h2>🎬 Найти кино</h2>
            <p>Угадывай фильмы по постерам и интересным подсказкам.</p>
            <span className="choice-play">Играть <ArrowRightIcon className="w-5 h-5" /></span>
          </div>
        </button>
      </div>
      <p className="selection-footnote">Выбери карточку, чтобы начать игру</p>
      <span className="sr-only">{FILMS.length} фильмов</span>
    </main>
  );
}
