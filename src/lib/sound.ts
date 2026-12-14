/**
 * The sounds of the opening, made in the browser, so there are no files to load.
 * On from the start, but browsers stay silent until the visitor has clicked,
 * tapped or pressed a key.
 */

// A pentatonic scale, so notes that overlap never clash.
const NOTES = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880];

let context: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;
const playing = new Set<AudioScheduledSourceNode>();
let hiss: AudioBuffer | null = null;

type Voice = {
  filter: BiquadFilterNode;
  pan: StereoPannerNode;
  source: AudioBufferSourceNode;
  volume: GainNode;
};

const voices = new Map<number, Voice>();

type Tone = {
  delay?: number;
  end?: number;
  length: number;
  peak: number;
  rise?: number;
};

/**
 * A soft knock and a bell as a line touches down. `position` runs from 0 to 1
 * and picks the note. `level` below 1 is quieter and dies away sooner.
 */
export function chime(position: number, level = 1) {
  const note = NOTES[Math.floor(position * NOTES.length) % NOTES.length];

  tone(160, { end: 60, length: 0.35 * level, peak: 0.22 * level });
  tone(note, { length: 2.5 * level, peak: 0.25 * level });
  tone(note * 2, { length: 1.5 * level, peak: 0.08 * level });
}

/** The chord as the ending appears. */
export function chord() {
  [130.8, 261.6, 329.6, 392, 523.3].forEach((note, index) =>
    tone(note, { delay: index * 0.18, length: 5, peak: 0.12, rise: 0.4 }),
  );
}

/**
 * A faint breath of air that rides on a line. Call it on every frame with how
 * far round the arc the line has got, from 0 to 1: it opens a little towards the
 * top, closes on the way down, and crosses from one speaker to the other.
 */
export function follow(
  line: number,
  drawn: number,
  from: number,
  to: number,
  level = 1,
) {
  if (!enabled || !context || !master) return;

  const voice = voices.get(line) ?? startVoice(line, context, master);
  const now = context.currentTime;
  const height = Math.sin(Math.PI * drawn);
  // Where the head of the line is, from left to right.
  const across = from + ((to - from) * (1 - Math.cos(Math.PI * drawn))) / 2;

  voice.pan.pan.setTargetAtTime(across * 1.6 - 0.8, now, 0.03);
  voice.filter.frequency.setTargetAtTime(200 + height * 500, now, 0.05);
  voice.volume.gain.cancelScheduledValues(now);
  voice.volume.gain.setTargetAtTime(
    (0.012 + height * 0.038) * level,
    now,
    0.05,
  );
  // Fades by itself if the frames stop, as in a hidden tab.
  voice.volume.gain.setTargetAtTime(0, now + 0.2, 0.05);
}

/** Cuts off everything still ringing. */
export function hush() {
  playing.forEach((source) => source.stop());
  playing.clear();
  voices.clear();
}

export function isSoundOn() {
  return enabled;
}

/** Whether the browser has been given the gesture it needs. */
export function isSoundReady() {
  return context !== null;
}

/** Lets go of the air around a line that has landed. */
export function release(line: number) {
  const voice = voices.get(line);

  if (!voice || !context) return;

  voices.delete(line);
  voice.volume.gain.cancelScheduledValues(context.currentTime);
  voice.volume.gain.setTargetAtTime(0, context.currentTime, 0.03);
  voice.source.stop(context.currentTime + 0.2);
}

/** Lets go of every line, leaving bells and chords to ring out. */
export function releaseAll() {
  [...voices.keys()].forEach(release);
}

/**
 * A faint rush under the crowd of lines, from 0 to 1 as they thicken. Call it on
 * every frame.
 */
export function rush(strength: number) {
  if (!enabled || !context || !master) return;

  // No line is numbered below 0, so this voice cannot be mistaken for one.
  const voice = voices.get(-1) ?? startVoice(-1, context, master);
  const now = context.currentTime;

  voice.filter.frequency.setTargetAtTime(150 + strength * 450, now, 0.1);
  voice.volume.gain.cancelScheduledValues(now);
  voice.volume.gain.setTargetAtTime(strength * 0.04, now, 0.1);
  voice.volume.gain.setTargetAtTime(0, now + 0.2, 0.05);
}

export function setSound(on: boolean) {
  enabled = on;

  if (!on) {
    hush();
    return;
  }

  if (!window.AudioContext) return;

  if (!context) {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0.5;
    // Stops many notes at once from distorting.
    const limiter = context.createDynamicsCompressor();
    master.connect(limiter).connect(context.destination);
  }

  void context.resume();
}

/** Two seconds of hiss, made once and looped. */
function noise(audio: AudioContext) {
  if (hiss) return hiss;

  hiss = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);

  const samples = hiss.getChannelData(0);

  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }

  return hiss;
}

function play(source: AudioScheduledSourceNode, from: number, until: number) {
  source.onended = () => playing.delete(source);
  playing.add(source);
  source.start(from);
  source.stop(until);
}

function startVoice(line: number, audio: AudioContext, output: AudioNode) {
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const volume = audio.createGain();
  const pan = audio.createStereoPanner();

  source.buffer = noise(audio);
  source.loop = true;
  // Low-pass, so there is no sharp hiss or whistle.
  filter.type = 'lowpass';
  filter.Q.value = 0.5;
  volume.gain.value = 0;

  source.connect(filter).connect(volume).connect(pan).connect(output);
  playing.add(source);
  source.onended = () => playing.delete(source);
  source.start();

  const voice = { filter, pan, source, volume };
  voices.set(line, voice);

  return voice;
}

function tone(
  frequency: number,
  { delay = 0, end = frequency, length, peak, rise = 0.01 }: Tone,
) {
  if (!enabled || !context || !master) return;

  const from = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const volume = context.createGain();

  oscillator.frequency.setValueAtTime(frequency, from);
  oscillator.frequency.linearRampToValueAtTime(end, from + length);
  volume.gain.setValueAtTime(0, from);
  volume.gain.linearRampToValueAtTime(peak, from + rise);
  volume.gain.exponentialRampToValueAtTime(0.001, from + length);

  oscillator.connect(volume).connect(master);
  play(oscillator, from, from + length);
}
