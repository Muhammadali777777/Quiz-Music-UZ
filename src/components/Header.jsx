import { LANGUAGES } from '../data/translations';
import { LibraryIcon, MusicDiscIcon, VolumeOffIcon, VolumeOnIcon } from './Icons';

export default function Header({
  t,
  language,
  onSelectLanguage,
  uiSoundEnabled,
  onToggleUiSound,
  onOpenLibrary,
  onLogoClick,
  showLibrary = true,
}) {
  return (
    <header className="top-header">
      <button type="button" className="brand-pill" onClick={onLogoClick}>
        <span className="brand-disc-badge">
          <MusicDiscIcon className="w-5 h-5" />
        </span>
        <span className="brand-text">
          MUSIC QUIZ <span className="brand-uz">UZ</span>
        </span>
        <span className="brand-flag" aria-hidden="true">
          🇺🇿
        </span>
      </button>

      <div className="header-controls">
        {showLibrary && (
          <button
            type="button"
            className="icon-pill-btn"
            onClick={onOpenLibrary}
            title={t.audioLibraryBtn}
          >
            <LibraryIcon className="w-4 h-4" />
            <span className="hide-sm">{t.audioLibraryBtn}</span>
          </button>
        )}

        <button
          type="button"
          className={`icon-pill-btn ${uiSoundEnabled ? 'is-active' : ''}`}
          onClick={onToggleUiSound}
          title={uiSoundEnabled ? t.uiSoundOn : t.uiSoundOff}
          aria-label={uiSoundEnabled ? t.uiSoundOn : t.uiSoundOff}
        >
          {uiSoundEnabled ? (
            <VolumeOnIcon className="w-4 h-4" />
          ) : (
            <VolumeOffIcon className="w-4 h-4" />
          )}
        </button>

        <div className="lang-switcher" role="group" aria-label="Language">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              className={`lang-btn ${language === lang.code ? 'is-active' : ''}`}
              onClick={() => onSelectLanguage(lang.code)}
            >
              <span>{lang.flag}</span>
              <span className="lang-label">{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
