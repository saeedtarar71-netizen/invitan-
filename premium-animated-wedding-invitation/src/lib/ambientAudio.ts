/**
 * A tiny generative ambience: soft plucked notes in a Hijaz-like scale over a
 * warm D–A drone, with a touch of echo. No audio files needed, and everything
 * only starts after a user gesture.
 */
export type AmbientAudio = {
  start: () => Promise<void>;
  stop: () => void;
  dispose: () => void;
};

const SCALE = [
  293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 523.25, 587.33, 622.25,
];

const PATTERN = [
  0, 2, 4, 3, 5, -1, 4, 2, 1, 3, 6, 5, 4, -1, 2, 0, 3, 4, 7, 5, -1, 4, 2, 1,
];

const BASS = 146.83;
const STEP_MS = 1500;

export function createAmbient(): AmbientAudio {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let delaySend: GainNode | null = null;
  let padGain: GainNode | null = null;
  let padOscillators: OscillatorNode[] = [];
  let timer: number | null = null;
  let step = 0;

  const ensure = (): AudioContext => {
    if (ctx) return ctx;

    const Ctor =
      window.AudioContext ??
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) throw new Error("Web Audio API is not available");

    const audio = new Ctor();
    ctx = audio;

    const out = audio.createGain();
    out.gain.value = 0.0001;
    out.connect(audio.destination);
    master = out;

    // Feedback echo for a wide, riad-courtyard feel.
    const delay = audio.createDelay(1.5);
    delay.delayTime.value = 0.42;
    const feedback = audio.createGain();
    feedback.gain.value = 0.3;
    const wet = audio.createGain();
    wet.gain.value = 0.5;
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(out);

    const send = audio.createGain();
    send.gain.value = 1;
    send.connect(delay);
    delaySend = send;

    // Warm drone (D + A + D).
    const pad = audio.createGain();
    pad.gain.value = 0.0001;
    const lowpass = audio.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 360;
    lowpass.Q.value = 0.4;
    pad.connect(lowpass);
    lowpass.connect(out);
    padGain = pad;

    [BASS, 220.0, 293.66].forEach((frequency, index) => {
      const osc = audio.createOscillator();
      osc.type = "sine";
      osc.frequency.value = frequency;
      const gain = audio.createGain();
      gain.gain.value = index === 2 ? 0.28 : 0.55;
      osc.connect(gain);
      gain.connect(pad);
      osc.start();
      padOscillators.push(osc);
    });

    return audio;
  };

  const pluck = (frequency: number, when: number, peak = 0.085) => {
    if (!ctx || !master || !delaySend) return;
    const audio = ctx;
    const out = master;
    const send = delaySend;

    const body = audio.createOscillator();
    const bodyGain = audio.createGain();
    body.type = "triangle";
    body.frequency.value = frequency;
    bodyGain.gain.setValueAtTime(0.0001, when);
    bodyGain.gain.exponentialRampToValueAtTime(peak, when + 0.03);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, when + 2.7);
    body.connect(bodyGain);
    bodyGain.connect(out);
    bodyGain.connect(send);
    body.start(when);
    body.stop(when + 2.9);

    const warmth = audio.createOscillator();
    const warmthGain = audio.createGain();
    warmth.type = "sine";
    warmth.frequency.value = frequency / 2;
    warmthGain.gain.setValueAtTime(0.0001, when);
    warmthGain.gain.exponentialRampToValueAtTime(peak * 0.35, when + 0.05);
    warmthGain.gain.exponentialRampToValueAtTime(0.0001, when + 2.2);
    warmth.connect(warmthGain);
    warmthGain.connect(out);
    warmth.start(when);
    warmth.stop(when + 2.4);
  };

  const tick = () => {
    if (!ctx) return;
    const note = PATTERN[step % PATTERN.length];
    step += 1;
    if (note < 0) return;

    const when = ctx.currentTime + 0.05;
    const detune = 1 + (Math.random() - 0.5) * 0.004;
    pluck(SCALE[note] * detune, when);
    if (step % 8 === 0) pluck(BASS, when, 0.06);
  };

  const start = async () => {
    const audio = ensure();
    if (audio.state === "suspended") await audio.resume();

    const now = audio.currentTime;
    if (master) {
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.85, now + 1.6);
    }
    if (padGain) {
      padGain.gain.cancelScheduledValues(now);
      padGain.gain.setValueAtTime(Math.max(padGain.gain.value, 0.0001), now);
      padGain.gain.exponentialRampToValueAtTime(0.03, now + 3);
    }
    if (timer === null) {
      tick();
      timer = window.setInterval(tick, STEP_MS);
    }
  };

  const stop = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    if (!ctx) return;

    const now = ctx.currentTime;
    if (master) {
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    }
    if (padGain) {
      padGain.gain.cancelScheduledValues(now);
      padGain.gain.setValueAtTime(Math.max(padGain.gain.value, 0.0001), now);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    }
  };

  const dispose = () => {
    stop();
    padOscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        /* already stopped */
      }
    });
    padOscillators = [];
    const audio = ctx;
    ctx = null;
    master = null;
    delaySend = null;
    padGain = null;
    if (audio) {
      window.setTimeout(() => {
        void audio.close().catch(() => undefined);
      }, 900);
    }
  };

  return { start, stop, dispose };
}
