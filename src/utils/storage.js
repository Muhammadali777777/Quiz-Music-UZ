const KEYS = {
  lang: 'music_quiz_uz_lang',
  uiSound: 'music_quiz_uz_ui_sound',
  bestScore: 'music_quiz_uz_best_score',
  lastScore: 'music_quiz_uz_last_score',
  bestByDifficulty: 'music_quiz_uz_best_by_diff',
  customUrls: 'music_quiz_uz_custom_urls',
};

export function loadLanguage() {
  try {
    const saved = localStorage.getItem(KEYS.lang);
    if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'ru';
}

export function saveLanguage(lang) {
  try {
    localStorage.setItem(KEYS.lang, lang);
  } catch {
    // ignore
  }
}

export function loadUiSound() {
  try {
    const saved = localStorage.getItem(KEYS.uiSound);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
}

export function saveUiSound(enabled) {
  try {
    localStorage.setItem(KEYS.uiSound, String(enabled));
  } catch {
    // ignore
  }
}

export function loadScores() {
  try {
    const bestScore = Number(localStorage.getItem(KEYS.bestScore)) || 0;
    const lastScore = Number(localStorage.getItem(KEYS.lastScore)) || 0;
    const rawDiff = localStorage.getItem(KEYS.bestByDifficulty);
    const bestByDifficulty = rawDiff
      ? JSON.parse(rawDiff)
      : { easy: 0, medium: 0, hard: 0 };
    return { bestScore, lastScore, bestByDifficulty };
  } catch {
    return {
      bestScore: 0,
      lastScore: 0,
      bestByDifficulty: { easy: 0, medium: 0, hard: 0 },
    };
  }
}

export function saveScores(score, difficulty) {
  const current = loadScores();
  const nextBest = Math.max(current.bestScore, score);
  const nextByDiff = {
    ...current.bestByDifficulty,
    [difficulty]: Math.max(current.bestByDifficulty[difficulty] || 0, score),
  };

  try {
    localStorage.setItem(KEYS.lastScore, String(score));
    localStorage.setItem(KEYS.bestScore, String(nextBest));
    localStorage.setItem(KEYS.bestByDifficulty, JSON.stringify(nextByDiff));
  } catch {
    // ignore
  }

  return {
    bestScore: nextBest,
    lastScore: score,
    bestByDifficulty: nextByDiff,
    isNewRecord: score > 0 && score > current.bestScore,
  };
}

export function loadCustomAudioUrls() {
  try {
    const raw = localStorage.getItem(KEYS.customUrls);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveCustomAudioUrls(map) {
  try {
    const persistable = {};
    for (const [id, url] of Object.entries(map)) {
      if (typeof url === 'string' && !url.startsWith('blob:')) {
        persistable[id] = url;
      }
    }
    localStorage.setItem(KEYS.customUrls, JSON.stringify(persistable));
  } catch {
    // ignore
  }
}
