/**
 * All sounds are made by the browser, there are no sound files. The site is silent until the
 * visitor turns the sound on.
 */
let audio = null; // { context, out, noise }
let timer = 0;
const listeners = new Set();

export const isOn = () => Boolean(audio);
export function onSoundChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function makeNoise(context) {
  const buffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
  const data = buffer.getChannelData(0);
  let value = 0;
  for (let i = 0; i < data.length; i++) {
    value = (value + 0.03 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = value * 3.2;
  }
  return buffer;
}

/** A tone or some noise that fades out. */
function hit({ type = "sine", from, to = from, volume, length, delay = 0, band }) {
  if (!audio) return;
  const { context, out, noise } = audio;
  const start = context.currentTime + delay;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);

  const source = type === "noise" ? context.createBufferSource() : context.createOscillator();
  let end = source;
  if (type === "noise") {
    source.buffer = noise;
    end = context.createBiquadFilter();
    end.type = "bandpass";
    end.frequency.value = band;
    end.Q.value = 6;
    source.connect(end);
  } else {
    source.type = type;
    source.frequency.setValueAtTime(from, start);
    source.frequency.exponentialRampToValueAtTime(to, start + length);
  }
  end.connect(gain).connect(out);
  source.start(start);
  source.stop(start + length + 0.05);
}

/** Now and then something happens somewhere in the building. */
function somewhere() {
  const sounds = [
    () => hit({ type: "noise", band: 180 + Math.random() * 120, volume: 0.7, length: 1.6 }), // A door
    () => [0, 0.9, 1.7].forEach((delay) => hit({ from: 1500, to: 900, volume: 0.03, length: 0.09, delay })), // Water
    () => [0, 0.55, 1.1, 1.7].forEach((delay, i) => hit({ type: "noise", band: 95, volume: 0.5 + i * 0.12, length: 0.25, delay })), // Steps
  ];
  sounds[Math.floor(Math.random() * sounds.length)]();
  timer = setTimeout(somewhere, 5000 + Math.random() * 9000);
}

export function toggleSound() {
  if (audio) {
    clearTimeout(timer);
    audio.context.close();
    audio = null;
  } else {
    const context = new AudioContext();
    const out = context.createDynamicsCompressor();
    out.connect(context.destination);
    audio = { context, out, noise: makeNoise(context) };

    const room = context.createGain();
    room.gain.setValueAtTime(0, context.currentTime);
    room.gain.linearRampToValueAtTime(1, context.currentTime + 2);
    room.connect(out);

    // The hum of old lamps on 50 Hz, and air in long corridors
    for (const [frequency, volume] of [[50, 0.05], [100, 0.022], [200, 0.006]]) {
      const hum = context.createOscillator();
      const gain = context.createGain();
      hum.frequency.value = frequency;
      gain.gain.value = volume;
      hum.connect(gain).connect(room);
      hum.start();
    }
    const air = context.createBufferSource();
    const low = context.createBiquadFilter();
    const airVolume = context.createGain();
    air.buffer = audio.noise;
    air.loop = true;
    low.type = "lowpass";
    low.frequency.value = 260;
    airVolume.gain.value = 0.2;
    air.connect(low).connect(airVolume).connect(room);
    air.start();
    timer = setTimeout(somewhere, 3500);
  }
  listeners.forEach((listener) => listener());
}

/** Two short rings, like the old phones in Sri Lanka. */
export function ring() {
  for (const start of [0, 0.6])
    for (let i = 0; i < 9; i++)
      for (const from of [1180, 1420]) hit({ type: "triangle", from, volume: 0.05, length: 0.05, delay: start + i * 0.045 });
}

export function pickUp() {
  hit({ type: "noise", band: 900, volume: 1.2, length: 0.08 });
  hit({ type: "noise", band: 1700, volume: 0.5, length: 1.4, delay: 0.1 });
}

export function heartbeat(strength) {
  hit({ from: 62, to: 38, volume: 0.25 + strength * 0.4, length: 0.16 });
  hit({ from: 54, to: 34, volume: 0.18 + strength * 0.3, length: 0.2, delay: 0.2 });
}

export function foundKey() {
  [2100, 2800, 2350].forEach((from, i) => hit({ type: "triangle", from, volume: 0.05, length: 0.3, delay: i * 0.06 }));
}

export function caught() {
  hit({ type: "sawtooth", from: 310, to: 60, volume: 0.35, length: 1.3 });
  hit({ type: "sawtooth", from: 327, to: 48, volume: 0.35, length: 1.5 });
  hit({ type: "noise", band: 700, volume: 1.4, length: 0.9 });
}
