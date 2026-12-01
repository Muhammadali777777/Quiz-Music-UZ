let audioCtx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', volume = 0.06, delay = 0) {
  try {
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Silently ignore if browser blocks AudioContext
  }
}

export function playClickSfx(enabled) {
  if (!enabled) return;
  playTone(620, 0.06, 'triangle', 0.04);
}

export function playSeekSfx(enabled) {
  if (!enabled) return;
  playTone(480, 0.05, 'sine', 0.035);
}

export function playCorrectSfx(enabled) {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0.07, 0);
  playTone(659.25, 0.16, 'triangle', 0.07, 0.07);
  playTone(783.99, 0.24, 'sine', 0.08, 0.14);
}

export function playWrongSfx(enabled) {
  if (!enabled) return;
  playTone(260, 0.16, 'sawtooth', 0.04, 0);
  playTone(195, 0.24, 'sawtooth', 0.04, 0.1);
}

export function playFinishSfx(enabled) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.28, 'triangle', 0.065, idx * 0.09);
  });
}
