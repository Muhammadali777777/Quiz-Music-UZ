import { useEffect, useRef, useState } from 'react';
import { playClickSfx, playSeekSfx } from '../utils/soundFx';
import {
  PauseIcon,
  PlayIcon,
  RefreshIcon,
  SparklesIcon,
  UploadIcon,
} from './Icons';

function formatTime(sec) {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function CircularPlayer({
  t,
  song,
  audioUrl,
  isCustomSource,
  allowHint,
  answered,
  uiSoundEnabled,
  onPlayingChange,
  onAttachLocalFile,
  onSkipQuestion,
}) {
  const audioRef = useRef(null);
  const clipDurationRef = useRef(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [audioDuration, setAudioDuration] = useState(30);
  const [clipDuration, setClipDuration] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [seekToast, setSeekToast] = useState(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    clipDurationRef.current = clipDuration;
  }, [clipDuration]);

  useEffect(() => {
    onPlayingChange?.(isPlaying);
  }, [isPlaying, onPlayingChange]);

  useEffect(() => {
    return () => {
      onPlayingChange?.(false);
    };
  }, [onPlayingChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const checkLoopBoundary = () => {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
      const limit = Math.min(clipDurationRef.current, dur);
      if (audio.currentTime >= limit) {
        audio.currentTime = 0;
        setCurrentTime(0);
        if (audio.paused) {
          audio.play().catch(() => {});
        }
      } else {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleLoadStart = () => {
      setIsLoading(true);
      setHasError(false);
    };

    const handleLoadedMetadata = () => {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
      setAudioDuration(dur);
      audio.currentTime = 0;
      setCurrentTime(0);
      setIsLoading(false);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
      setHasError(false);
    };

    const handleTimeUpdate = () => {
      checkLoopBoundary();
    };

    const handleSeeked = () => {
      setCurrentTime(audio.currentTime);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      if (!audio.seeking) {
        setIsPlaying(false);
      }
    };

    const handleEnded = () => {
      audio.currentTime = 0;
      setCurrentTime(0);
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    };

    const handleError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      setHasError(true);
    };

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('seeked', handleSeeked);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('seeked', handleSeeked);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [reloadNonce]);

  // High-precision loop timer so short loops (e.g. 1s) wrap cleanly back to 0 without overshooting
  useEffect(() => {
    if (!isPlaying || hasError) return undefined;
    const interval = setInterval(() => {
      const audio = audioRef.current;
      if (!audio || audio.paused) return;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : audioDuration;
      const limit = Math.min(clipDurationRef.current, dur);
      if (audio.currentTime >= limit) {
        audio.currentTime = 0;
        setCurrentTime(0);
      } else {
        setCurrentTime(audio.currentTime);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying, hasError, audioDuration]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      playClickSfx(uiSoundEnabled);
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : audioDuration;
    const limit = Math.min(clipDurationRef.current, dur);
    if (audio.ended || audio.currentTime >= limit) {
      audio.currentTime = 0;
      setCurrentTime(0);
    }

    try {
      await audio.play();
      playClickSfx(uiSoundEnabled);
      setIsPlaying(true);
    } catch (err) {
      if (err?.name !== 'AbortError' && audio.error) {
        setIsPlaying(false);
        setHasError(true);
      }
    }
  };

  // Keyboard Space to play/pause
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleExtendClip = (addSeconds) => {
    if (hasError) return;
    playSeekSfx(uiSoundEnabled);

    const audio = audioRef.current;
    const dur =
      audio && Number.isFinite(audio.duration) && audio.duration > 0
        ? Math.floor(audio.duration)
        : Math.floor(audioDuration);

    const next = Math.min(dur, clipDurationRef.current + addSeconds);
    clipDurationRef.current = next;
    setClipDuration(next);
    setSeekToast(`+${addSeconds}${t.secShort}`);
  };

  useEffect(() => {
    if (!seekToast) return undefined;
    const timer = setTimeout(() => setSeekToast(null), 900);
    return () => clearTimeout(timer);
  }, [seekToast]);

  const handleRetry = () => {
    const audio = audioRef.current;
    if (!audio) return;
    playClickSfx(uiSoundEnabled);
    setHasError(false);
    setIsLoading(true);
    audio.load();
    setReloadNonce((n) => n + 1);
  };

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    onAttachLocalFile(song.id, objectUrl);
    setHasError(false);
    setIsLoading(true);
  };

  const effectiveClipDuration = Math.min(clipDuration, audioDuration);
  const progressRatio =
    effectiveClipDuration > 0 ? Math.min(1, Math.max(0, currentTime / effectiveClipDuration)) : 0;
  const ringRadius = 114;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - progressRatio);

  return (
    <div className="player-module">
      <audio ref={audioRef} src={audioUrl} preload="auto" />

      <div className="player-meta-row">
        <span className="player-timer-pill" data-testid="player-current-time">
          {formatTime(currentTime)} / {formatTime(effectiveClipDuration)}
        </span>

        <span className="player-listens-pill" data-testid="player-clip-duration">
          🔁 {clipDuration} {t.secUnit}
        </span>

        {isCustomSource && (
          <span className="player-custom-pill">{t.library.sourceCustom}</span>
        )}
      </div>

      {/* Circular Vinyl Disc + SVG Progress Ring + Center Play/Pause */}
      <div className={`vinyl-stage ${isPlaying ? 'is-playing' : ''}`}>
        <div className="vinyl-ambient-glow" />
        <div className="vinyl-pulse-ring" aria-hidden="true" />
        <div className="vinyl-bezel-ring" aria-hidden="true" />

        <svg className="vinyl-progress-svg" viewBox="0 0 248 248" aria-hidden="true">
          <defs>
            <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#2DD4BF" />
            </linearGradient>
          </defs>
          <circle
            cx="124"
            cy="124"
            r={ringRadius}
            className="vinyl-progress-track"
          />
          <circle
            cx="124"
            cy="124"
            r={ringRadius}
            className="vinyl-progress-arc"
            stroke="url(#progressGrad)"
            strokeDasharray={ringCircumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        <div className={`vinyl-disc ${isPlaying ? 'is-spinning' : ''}`}>
          <div className="vinyl-grooves" />
          <div className="vinyl-sheen" />

          <div className="vinyl-center-art">
            {answered && song.coverUrl ? (
              <img src={song.coverUrl} alt={song.title} className="vinyl-cover-img" />
            ) : (
              <div className="vinyl-mystery-label">
                <div className={`mini-eq ${isPlaying ? 'is-active' : ''}`}>
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className={`center-play-btn ${isPlaying ? 'is-playing' : ''} ${
            hasError ? 'is-disabled' : ''
          }`}
          onClick={togglePlay}
          disabled={hasError}
          aria-label={isPlaying ? t.game.pause : t.game.play}
        >
          {isLoading && !hasError ? (
            <span className="spinner-ring" aria-label={t.game.loadingAudio} />
          ) : isPlaying ? (
            <PauseIcon className="w-8 h-8" />
          ) : (
            <PlayIcon className="w-8 h-8 play-icon-nudge" />
          )}
        </button>

        {seekToast && <div className="seek-toast">{seekToast}</div>}
      </div>

      {/* Real Audio Error Card (never fakes playback!) */}
      {hasError ? (
        <div className="audio-error-box" role="alert">
          <div className="audio-error-title">{t.game.audioUnavailableTitle}</div>
          <p className="audio-error-desc">{t.game.audioUnavailableDesc}</p>
          <div className="audio-error-actions">
            <button type="button" className="mini-action-btn" onClick={handleRetry}>
              <RefreshIcon className="w-4 h-4" />
              <span>{t.game.retryAudio}</span>
            </button>

            <label className="mini-action-btn mini-action-btn--gold">
              <UploadIcon className="w-4 h-4" />
              <span>{t.game.attachLocalFile}</span>
              <input
                type="file"
                accept="audio/*"
                className="sr-only"
                onChange={handleFileInput}
              />
            </label>

            {!answered && (
              <button
                type="button"
                className="mini-action-btn mini-action-btn--ghost"
                onClick={onSkipQuestion}
              >
                <span>{t.game.skipQuestion}</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Loop Duration Controls: 3 Independent Round Buttons (+1s, +5s, +10s) */}
          <div className="seek-controls-wrap">
            <div className="seek-circles-row">
              {[1, 5, 10].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className="seek-circle-btn"
                  onClick={() => handleExtendClip(sec)}
                  title={`${t.game.seekFwdHint} +${sec} ${t.secUnit}`}
                  aria-label={`+${sec} ${t.secUnit}`}
                >
                  <span className="seek-circle-sign">+{sec}</span>
                  <span className="seek-circle-unit">{t.secUnit}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Hint Bar */}
          {!answered && (
            <div className="hint-row">
              {allowHint ? (
                hintOpen ? (
                  <div className="hint-revealed-pill">
                    <SparklesIcon className="w-4 h-4" />
                    <span>
                      {t.game.hintRevealed}: <strong>{song.year}</strong> • {t.eras[song.era]}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="hint-trigger-btn"
                    onClick={() => {
                      playClickSfx(uiSoundEnabled);
                      setHintOpen(true);
                    }}
                  >
                    <SparklesIcon className="w-4 h-4" />
                    <span>{t.game.hintBtn}</span>
                  </button>
                )
              ) : (
                <div className="hint-disabled-note">{t.game.noHintsHard}</div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
