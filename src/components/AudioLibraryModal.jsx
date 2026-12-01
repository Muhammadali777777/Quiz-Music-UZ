import { useState } from 'react';
import { SONGS } from '../data/songs';
import { CloseIcon, UploadIcon } from './Icons';

export default function AudioLibraryModal({
  t,
  customSources,
  onSetCustomSource,
  onResetCustomSource,
  onClose,
}) {
  const [urlDrafts, setUrlDrafts] = useState({});

  const handleFileChange = (songId, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    onSetCustomSource(songId, objectUrl);
  };

  const handleApplyUrl = (songId) => {
    const val = (urlDrafts[songId] || '').trim();
    if (!val) return;
    onSetCustomSource(songId, val);
    setUrlDrafts((prev) => ({ ...prev, [songId]: '' }));
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.library.title}>
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{t.library.title}</h2>
            <p className="modal-subtitle">{t.library.subtitle}</p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label={t.library.close}>
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="library-list">
          {SONGS.map((song) => {
            const customUrl = customSources[song.id];
            const diffBadge = t.difficulties[song.difficulty].badge;

            return (
              <div key={song.id} className="library-item">
                <img src={song.coverUrl} alt={song.title} className="library-cover" />

                <div className="library-info">
                  <div className="library-title-row">
                    <strong>{song.title}</strong>
                    <span className="library-badge">
                      {diffBadge} {song.year}
                    </span>
                  </div>
                  <div className="library-artist">
                    {song.artist} • {t.eras[song.era]}
                  </div>
                  <div className="library-source-tag">
                    {customUrl ? t.library.sourceCustom : t.library.sourceOfficial}
                  </div>
                </div>

                <div className="library-actions">
                  <div className="library-url-row">
                    <input
                      type="url"
                      className="library-url-input"
                      placeholder={t.library.pasteUrlPlaceholder}
                      value={urlDrafts[song.id] || ''}
                      onChange={(e) =>
                        setUrlDrafts((prev) => ({ ...prev, [song.id]: e.target.value }))
                      }
                    />
                    <button
                      type="button"
                      className="mini-action-btn"
                      onClick={() => handleApplyUrl(song.id)}
                    >
                      {t.library.applyUrl}
                    </button>
                  </div>

                  <div className="library-btn-row">
                    <label className="mini-action-btn mini-action-btn--gold">
                      <UploadIcon className="w-3.5 h-3.5" />
                      <span>{t.library.uploadFile}</span>
                      <input
                        type="file"
                        accept="audio/*"
                        className="sr-only"
                        onChange={(e) => handleFileChange(song.id, e)}
                      />
                    </label>

                    {customUrl && (
                      <button
                        type="button"
                        className="mini-action-btn mini-action-btn--ghost"
                        onClick={() => onResetCustomSource(song.id)}
                      >
                        {t.library.resetSource}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
