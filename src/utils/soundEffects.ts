// Web Audio API Sound Synthesizers for Devotional SFX

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play Temple Bell (Ghanti) sound using Web Audio API
 */
export function playTempleBell(frequencyMultiplier = 1.0) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const fundamental = 800 * frequencyMultiplier;
    const partials = [
      { freq: fundamental, gain: 0.35, decay: 3.2 },
      { freq: fundamental * 1.5, gain: 0.25, decay: 2.8 },
      { freq: fundamental * 2.2, gain: 0.18, decay: 2.1 },
      { freq: fundamental * 2.76, gain: 0.12, decay: 1.5 },
      { freq: fundamental * 3.4, gain: 0.08, decay: 1.0 },
    ];

    const masterGain = ctx.createGain();
    masterGain.connect(ctx.destination);

    partials.forEach(p => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = p.freq > 2000 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(p.freq, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(p.gain, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + p.decay);
    });
  } catch (err) {
    console.warn('AudioContext error playing temple bell:', err);
  }
}

/**
 * Play Shankh (Conch Shell) horn sound using Web Audio API
 */
export function playShankhSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const duration = 3.5;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sawtooth';
    osc2.type = 'sine';

    // Pitch envelope mimicking conch blowing (starts slightly lower, swells up, stays steady, gently drops)
    const baseFreq = 220; // A3
    osc1.frequency.setValueAtTime(baseFreq * 0.9, now);
    osc1.frequency.linearRampToValueAtTime(baseFreq, now + 0.4);
    osc1.frequency.linearRampToValueAtTime(baseFreq * 1.02, now + 2.0);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq * 0.85, now + duration);

    osc2.frequency.setValueAtTime(baseFreq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.linearRampToValueAtTime(1400, now + 0.5);
    filter.frequency.exponentialRampToValueAtTime(400, now + duration);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.4, now + 0.5);
    gainNode.gain.setValueAtTime(0.4, now + 2.5);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);
  } catch (err) {
    console.warn('AudioContext error playing shankh:', err);
  }
}

/**
 * Cassette Mechanical Button Click SFX
 */
export function playCassetteClick() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const bufferSize = ctx.sampleRate * 0.05;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
  } catch (err) {
    console.warn('AudioContext error playing click:', err);
  }
}

/**
 * Continuous Tanpura Drone Manager
 */
let tanpuraOsc1: OscillatorNode | null = null;
let tanpuraOsc2: OscillatorNode | null = null;
let tanpuraGain: GainNode | null = null;

export function toggleTanpuraDrone(enable: boolean): boolean {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (enable) {
      if (tanpuraGain) return true; // already running

      tanpuraGain = ctx.createGain();
      tanpuraGain.gain.setValueAtTime(0, now);
      tanpuraGain.gain.linearRampToValueAtTime(0.08, now + 1.5); // soft background drone

      // Root (Pa/Sa drone frequencies ~ 136.1Hz - Om frequency)
      tanpuraOsc1 = ctx.createOscillator();
      tanpuraOsc2 = ctx.createOscillator();

      tanpuraOsc1.type = 'triangle';
      tanpuraOsc2.type = 'sine';

      tanpuraOsc1.frequency.setValueAtTime(136.1, now); // C#3 (Om frequency)
      tanpuraOsc2.frequency.setValueAtTime(204.15, now); // Pa (5th harmonic)

      tanpuraOsc1.connect(tanpuraGain);
      tanpuraOsc2.connect(tanpuraGain);
      tanpuraGain.connect(ctx.destination);

      tanpuraOsc1.start(now);
      tanpuraOsc2.start(now);

      return true;
    } else {
      if (tanpuraGain) {
        tanpuraGain.gain.linearRampToValueAtTime(0.0001, now + 0.8);
        setTimeout(() => {
          try {
            tanpuraOsc1?.stop();
            tanpuraOsc2?.stop();
            tanpuraGain?.disconnect();
          } catch {
            // ignore
          }
          tanpuraOsc1 = null;
          tanpuraOsc2 = null;
          tanpuraGain = null;
        }, 900);
      }
      return false;
    }
  } catch (err) {
    console.warn('Error with Tanpura drone:', err);
    return false;
  }
}
