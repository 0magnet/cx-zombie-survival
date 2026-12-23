// The page around the CX program. The game itself, its world, rules and
// drawing, is the .cx files: this script only starts cx, locks the pointer,
// plays the sounds and shows the text the program prints as "@" lines.
"use strict";

const params = new URLSearchParams(location.search);
// files=a.cx,b.cx runs only those sources; otherwise files.txt lists them.
const sourcesAsked = params.get("files") ? params.get("files").split(",") : null;
const $ = (id) => document.getElementById(id);
const canvas = $("cxfx-canvas");
const scene = params.get("scene") || "0";
// slow=N runs the game N times slower, for frame by frame screenshots.
const slow = params.get("slow") || "1";
window.gameLines = [];
window.gameState = {};
window.gamePerfLines = [];

// Pointer lock: the glfw shim of cx reads offsetX and offsetY of a pointer
// move. While the pointer is locked those stop changing, so a capture
// listener puts the summed movementX and movementY in their place.
let mouseX = 0, mouseY = 0;
window.addEventListener("pointermove", (e) => {
	if (document.pointerLockElement === canvas || e.gameSynthetic) {
		mouseX += e.movementX || 0;
		mouseY += e.movementY || 0;
		Object.defineProperty(e, "offsetX", {value: mouseX});
		Object.defineProperty(e, "offsetY", {value: mouseY});
	}
}, true);
// A mouse button event sets the shim's cursor from its offsetX and offsetY
// too, and while the pointer is locked those are the frozen position, so a
// click jumped the view and back. Give them the summed values.
for (const type of ["pointerdown", "pointerup"]) {
	window.addEventListener(type, (e) => {
		if (document.pointerLockElement === canvas || e.gameSynthetic) {
			Object.defineProperty(e, "offsetX", {value: mouseX});
			Object.defineProperty(e, "offsetY", {value: mouseY});
		}
	}, true);
}
// gameClick presses or releases the left mouse button, for tests.
window.gameClick = (down) => {
	const e = new PointerEvent(down ? "pointerdown" : "pointerup", {button: 0, pointerType: "mouse", bubbles: true});
	e.gameSynthetic = true;
	canvas.dispatchEvent(e);
};
// gameMouse turns the view as a mouse move of dx dy would, for tests.
window.gameMouse = (dx, dy) => {
	const e = new PointerEvent("pointermove", {movementX: dx, movementY: dy, pointerType: "mouse", bubbles: true});
	e.gameSynthetic = true;
	canvas.dispatchEvent(e);
};
// gameKey presses or releases a key by its KeyboardEvent code, for tests.
window.gameKey = (code, down) => {
	canvas.dispatchEvent(new KeyboardEvent(down ? "keydown" : "keyup", {code, bubbles: true}));
};

// Sound: WebAudio, as CX has no audio in the browser. Everything is made
// here from noise and oscillators, nothing is loaded.
let audio = null;
function audioInit() {
	if (audio) {
		return;
	}
	const ctx = new (window.AudioContext || window.webkitAudioContext)();
	const master = ctx.createGain();
	master.gain.value = 0.7;
	master.connect(ctx.destination);
	const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
	const data = noiseBuffer.getChannelData(0);
	for (let i = 0; i < data.length; i++) {
		data[i] = Math.random() * 2 - 1;
	}
	// The radio: band passed noise for static, and a voice made of a
	// buzzing tone that a pattern of beeps and a warble switches on.
	const radioBand = ctx.createBiquadFilter();
	radioBand.type = "bandpass";
	radioBand.frequency.value = 1500;
	radioBand.Q.value = 0.8;
	radioBand.connect(master);
	const staticSource = ctx.createBufferSource();
	staticSource.buffer = noiseBuffer;
	staticSource.loop = true;
	const staticGain = ctx.createGain();
	staticGain.gain.value = 0;
	staticSource.connect(staticGain).connect(radioBand);
	staticSource.start();
	const voiceOsc = ctx.createOscillator();
	voiceOsc.type = "square";
	voiceOsc.frequency.value = 620;
	const voiceGate = ctx.createGain();
	voiceGate.gain.value = 0;
	const voiceGain = ctx.createGain();
	voiceGain.gain.value = 0;
	voiceOsc.connect(voiceGate).connect(voiceGain).connect(radioBand);
	voiceOsc.start();
	// The glider engine.
	const engineOsc = ctx.createOscillator();
	engineOsc.type = "sawtooth";
	engineOsc.frequency.value = 70;
	const engineFilter = ctx.createBiquadFilter();
	engineFilter.type = "lowpass";
	engineFilter.frequency.value = 500;
	const engineGain = ctx.createGain();
	engineGain.gain.value = 0;
	engineOsc.connect(engineFilter).connect(engineGain).connect(master);
	engineOsc.start();
	audio = {ctx, master, noiseBuffer, staticGain, voiceOsc, voiceGate, voiceGain, engineOsc, engineGain, channel: 0, on: false};
	setInterval(radioVoiceStep, 120);
}

// The patterns of the channels, one step every 120 ms: a digit is the
// pitch of a beep, "." is silence. Channel 3 is the survivor's call.
const channelPatterns = ["", "3.3.3...5.5.5...3.3.3........", "1.2.3.4.5.4.3.2.1.......", "7.9.7.9.7.9....88..88..88..........", ""];
let radioStep = 0;
function radioVoiceStep() {
	if (!audio) {
		return;
	}
	const p = channelPatterns[audio.channel] || "";
	const t = audio.ctx.currentTime;
	if (!audio.on || p === "") {
		audio.voiceGate.gain.setTargetAtTime(0, t, 0.01);
		return;
	}
	const c = p[radioStep % p.length];
	radioStep++;
	if (c === ".") {
		audio.voiceGate.gain.setTargetAtTime(0, t, 0.01);
	} else {
		audio.voiceOsc.frequency.setTargetAtTime(330 + Number(c) * 70 + (audio.channel === 3 ? Math.sin(t * 9) * 40 : 0), t, 0.01);
		audio.voiceGate.gain.setTargetAtTime(1, t, 0.01);
	}
}

function noiseBurst(seconds, frequency, volume, type) {
	if (!audio) {
		return;
	}
	const ctx = audio.ctx;
	const src = ctx.createBufferSource();
	src.buffer = audio.noiseBuffer;
	const filter = ctx.createBiquadFilter();
	filter.type = type || "lowpass";
	filter.frequency.value = frequency;
	const g = ctx.createGain();
	g.gain.setValueAtTime(volume, ctx.currentTime);
	g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
	src.connect(filter).connect(g).connect(audio.master);
	src.start();
	src.stop(ctx.currentTime + seconds);
}

function tone(from, to, seconds, volume, type) {
	if (!audio) {
		return;
	}
	const ctx = audio.ctx;
	const o = ctx.createOscillator();
	o.type = type || "sine";
	o.frequency.setValueAtTime(from, ctx.currentTime);
	o.frequency.exponentialRampToValueAtTime(to, ctx.currentTime + seconds);
	const g = ctx.createGain();
	g.gain.setValueAtTime(volume, ctx.currentTime);
	g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
	o.connect(g).connect(audio.master);
	o.start();
	o.stop(ctx.currentTime + seconds);
}

const sounds = {
	shot: () => { noiseBurst(0.35, 2400, 0.9); tone(160, 50, 0.2, 0.5, "square"); },
	click: () => tone(1800, 1700, 0.03, 0.2, "square"),
	swing: () => noiseBurst(0.16, 900, 0.25, "bandpass"),
	hit: () => { noiseBurst(0.12, 400, 0.6); tone(120, 60, 0.12, 0.5); },
	tear: () => { noiseBurst(0.5, 700, 0.7); tone(90, 40, 0.4, 0.4, "sawtooth"); },
	groan: () => tone(110 + Math.random() * 30, 70, 0.9, 0.12, "sawtooth"),
	scream: () => tone(900, 1500, 0.6, 0.18, "triangle"),
	hurt: () => tone(220, 110, 0.25, 0.3, "sawtooth"),
	jump: () => noiseBurst(0.1, 300, 0.15),
	land: () => noiseBurst(0.15, 200, 0.35),
	pickup: () => { tone(500, 900, 0.12, 0.2, "square"); },
	pan: () => { tone(1300, 1250, 0.5, 0.25, "triangle"); noiseBurst(0.1, 3000, 0.3, "highpass"); },
	empty: () => tone(2500, 2400, 0.02, 0.2, "square"),
	battlecry: () => shout([[250, 350, 800], [290, 450, 850], [235, 750, 1150], [320, 550, 1800], [380, 300, 2300]]),
	chainsaw: () => chainsaw(0.7),
	pan2: () => { tone(1500, 1440, 0.45, 0.25, "triangle"); tone(2350, 2300, 0.3, 0.12, "triangle"); noiseBurst(0.15, 3500, 0.35, "highpass"); },
	craft: () => { [0, 0.13, 0.26].forEach((d) => setTimeout(() => { noiseBurst(0.06, 1800, 0.5, "bandpass"); tone(700, 500, 0.06, 0.2, "square"); }, d * 1000)); },
	bandage: () => noiseBurst(0.35, 2500, 0.3, "bandpass"),
	chant: () => chant(),
	rifle: () => { noiseBurst(0.5, 1600, 0.7); tone(110, 40, 0.3, 0.45, "square"); },
	rumble: () => { noiseBurst(2.4, 90, 0.9); tone(42, 30, 2.2, 0.5, "sawtooth"); },
	clang: () => { tone(620, 560, 0.4, 0.3, "square"); tone(1490, 1400, 0.3, 0.15, "triangle"); noiseBurst(0.08, 3000, 0.3, "highpass"); },
	glass: () => { noiseBurst(0.3, 5000, 0.5, "highpass"); tone(2600, 1800, 0.15, 0.12, "triangle"); },
	eat: () => { [0, 0.2, 0.4].forEach((d) => setTimeout(() => noiseBurst(0.08, 700, 0.25, "bandpass"), d * 1000)); },
	soldier: () => shout([[140, 500, 1200], [130, 600, 1000], [150, 450, 1500], [125, 550, 1100]]),
	// v5: the invasion
	blast: () => { noiseBurst(1.6, 160, 1.0); noiseBurst(0.4, 1200, 0.5); tone(70, 28, 1.2, 0.7, "sawtooth"); },
	whistle: () => tone(1500, 380, 1.6, 0.12, "sine"),
	cannon: () => { noiseBurst(0.6, 500, 0.9); tone(90, 35, 0.4, 0.6, "square"); },
	invader: () => shout([[105, 450, 900], [95, 520, 1000], [115, 400, 800], [90, 600, 1100], [120, 500, 950]]),
};

// The rock battle track of the invasion, original, made here in code: a
// distorted guitar riff in E minor at 152 beats a minute, a bass that
// follows it, drums, and a lead line in the second half. 16 bars loop.
const musicBeat = 60 / 152;
const musicBar = musicBeat * 4;
// Each bar of the riff is 8 eighth notes, semitones above low E, -1 rests.
const musicRiff = [
	[0, 0, -1, 0, 3, -1, 0, 5], [0, 0, -1, 0, 7, 5, 3, 2],
	[0, 0, -1, 0, 3, -1, 0, 5], [8, 8, 7, 7, 5, 5, 3, 2],
	[0, 0, -1, 0, 3, -1, 0, 5], [0, 0, -1, 0, 7, 5, 3, 2],
	[0, 0, -1, 0, 3, -1, 0, 5], [10, 10, 10, 10, 12, 12, 12, 12],
	[3, 3, 3, 3, 3, 3, 3, 3], [10, 10, 10, 10, 10, 10, 10, 10], [0, 0, 0, 0, 0, 0, 0, 0], [8, 8, 8, 8, 7, 7, 7, 7],
	[3, 3, 3, 3, 3, 3, 3, 3], [10, 10, 10, 10, 10, 10, 10, 10], [0, 0, 0, 0, 0, 0, 0, 0], [12, 12, 10, 10, 7, 7, 5, 5],
];
// The lead over bars 8 to 15: [eighth, semitones above E4, eighths long].
const musicLead = [
	[[0, 7, 2], [2, 10, 2], [4, 12, 3], [7, 10, 1]], [[0, 7, 4], [4, 5, 2], [6, 3, 2]],
	[[0, 0, 3], [3, 3, 1], [4, 5, 2], [6, 7, 2]], [[0, 8, 2], [2, 7, 2], [4, 5, 2], [6, 3, 2]],
	[[0, 15, 2], [2, 14, 2], [4, 12, 3], [7, 10, 1]], [[0, 12, 4], [4, 10, 2], [6, 7, 2]],
	[[0, 7, 2], [2, 10, 2], [4, 12, 2], [6, 15, 2]], [[0, 12, 4], [4, 7, 4]],
];

// musicVoices builds the instruments on a context: a distortion for the
// guitars, a low pass for the bass, and noise for the drums.
function musicVoices(ctx, dest) {
	// a compressor keeps the mix under full scale
	const out = ctx.createDynamicsCompressor();
	out.threshold.value = -14;
	out.ratio.value = 8;
	out.attack.value = 0.003;
	const trim = ctx.createGain();
	trim.gain.value = 0.7;
	out.connect(trim).connect(dest);
	const curve = new Float32Array(1024);
	for (let i = 0; i < curve.length; i++) {
		const x = i / (curve.length - 1) * 2 - 1;
		curve[i] = Math.tanh(x * 6) * 0.9;
	}
	const drive = ctx.createWaveShaper();
	drive.curve = curve;
	drive.oversample = "2x";
	const cab = ctx.createBiquadFilter();
	cab.type = "lowpass";
	cab.frequency.value = 3200;
	const guitar = ctx.createGain();
	guitar.gain.value = 0.22;
	drive.connect(cab).connect(guitar).connect(out);
	const bass = ctx.createBiquadFilter();
	bass.type = "lowpass";
	bass.frequency.value = 420;
	const bassGain = ctx.createGain();
	bassGain.gain.value = 0.5;
	bass.connect(bassGain).connect(out);
	const drums = ctx.createGain();
	drums.gain.value = 0.8;
	drums.connect(out);
	const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
	const d = noise.getChannelData(0);
	for (let i = 0; i < d.length; i++) {
		d[i] = Math.random() * 2 - 1;
	}
	return {ctx, drive, bass, drums, noise, guitar};
}

function musicHz(semitones, base) {
	return base * Math.pow(2, semitones / 12);
}

// musicNote plays one oscillator note into a node with a short envelope.
function musicNote(mv, into, type, hz, t, length, volume) {
	const o = mv.ctx.createOscillator();
	o.type = type;
	o.frequency.setValueAtTime(hz, t);
	const g = mv.ctx.createGain();
	g.gain.setValueAtTime(0, t);
	g.gain.linearRampToValueAtTime(volume, t + 0.005);
	g.gain.setTargetAtTime(volume * 0.6, t + 0.02, length * 0.3);
	g.gain.setTargetAtTime(0, t + length, 0.02);
	o.connect(g).connect(into);
	o.start(t);
	o.stop(t + length + 0.15);
	return o;
}

// musicWarDrum is a low war drum under the track (task 00069): a deep
// pitch drop with a thud of low noise.
function musicWarDrum(mv, t, volume) {
	const o = mv.ctx.createOscillator();
	o.frequency.setValueAtTime(92, t);
	o.frequency.exponentialRampToValueAtTime(38, t + 0.45);
	const g = mv.ctx.createGain();
	g.gain.setValueAtTime(volume, t);
	g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
	o.connect(g).connect(mv.drums);
	o.start(t);
	o.stop(t + 1.0);
}

// musicChant is the crowd at the rally shouting on the beat: detuned
// low voices through two vowel filters.
function musicChant(mv, t, length) {
	const ctx = mv.ctx;
	const g = ctx.createGain();
	g.gain.setValueAtTime(0, t);
	g.gain.linearRampToValueAtTime(0.22, t + 0.03);
	g.gain.setTargetAtTime(0, t + length, 0.05);
	[[700, 6], [1150, 8]].forEach(([hz, q]) => {
		const f = ctx.createBiquadFilter();
		f.type = "bandpass";
		f.frequency.value = hz;
		f.Q.value = q;
		f.connect(g);
		[98, 104, 110, 117, 131].forEach((v) => {
			const o = ctx.createOscillator();
			o.type = "sawtooth";
			o.frequency.setValueAtTime(v, t);
			o.frequency.linearRampToValueAtTime(v * 0.92, t + length);
			o.connect(f);
			o.start(t);
			o.stop(t + length + 0.3);
		});
	});
	g.connect(mv.drums);
}

function musicDrum(mv, t, kind) {
	const ctx = mv.ctx;
	if (kind === "kick") {
		const o = ctx.createOscillator();
		o.frequency.setValueAtTime(150, t);
		o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
		const g = ctx.createGain();
		g.gain.setValueAtTime(1.0, t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
		o.connect(g).connect(mv.drums);
		o.start(t);
		o.stop(t + 0.3);
		return;
	}
	const src = ctx.createBufferSource();
	src.buffer = mv.noise;
	const f = ctx.createBiquadFilter();
	const g = ctx.createGain();
	let length = 0.05;
	let volume = 0.18;
	if (kind === "snare") {
		f.type = "bandpass";
		f.frequency.value = 1900;
		length = 0.18;
		volume = 0.7;
		musicNote(mv, mv.drums, "triangle", 190, t, 0.06, 0.35);
	} else if (kind === "crash") {
		f.type = "highpass";
		f.frequency.value = 4000;
		length = 1.4;
		volume = 0.3;
	} else {
		f.type = "highpass";
		f.frequency.value = 7500;
	}
	g.gain.setValueAtTime(volume, t);
	g.gain.exponentialRampToValueAtTime(0.001, t + length);
	src.connect(f).connect(g).connect(mv.drums);
	src.start(t, Math.random() * 0.5);
	src.stop(t + length + 0.05);
}

// musicBarPlay schedules bar n of the loop at time t.
function musicBarPlay(mv, t, n) {
	const bar = n % musicRiff.length;
	const eighth = musicBeat / 2;
	const riff = musicRiff[bar];
	const chorus = bar >= 8;
	riff.forEach((semi, k) => {
		const at = t + k * eighth;
		if (semi >= 0) {
			const hz = musicHz(semi, 82.41);
			const length = chorus ? eighth * 0.95 : eighth * 0.55;
			// a power chord: root, fifth and octave, two detuned saws
			[1, 1.5, 2].forEach((ratio) => {
				musicNote(mv, mv.drive, "sawtooth", hz * ratio * 1.003, at, length, 0.12);
				musicNote(mv, mv.drive, "sawtooth", hz * ratio * 0.997, at, length, 0.12);
			});
			musicNote(mv, mv.bass, "sawtooth", hz / 2, at, eighth * 0.8, 0.5);
		}
		musicDrum(mv, at, "hat");
	});
	for (let beat = 0; beat < 4; beat++) {
		const at = t + beat * musicBeat;
		musicDrum(mv, at, beat % 2 === 0 ? "kick" : "snare");
		if (!chorus && beat === 3) {
			musicDrum(mv, at + eighth, "kick");
		}
	}
	// the war drums: on 1 and 3, and on every beat in the chorus
	for (let beat = 0; beat < 4; beat++) {
		if (chorus || beat % 2 === 0) {
			musicWarDrum(mv, t + beat * musicBeat, beat === 0 ? 0.9 : 0.6);
		}
		if (window.gameRallyNear && beat % 2 === 0) {
			musicChant(mv, t + beat * musicBeat, musicBeat * 0.7);
		}
	}
	if (bar % 8 === 0) {
		musicDrum(mv, t, "crash");
	}
	if (chorus) {
		(musicLead[bar - 8] || []).forEach(([at, semi, length]) => {
			const o = musicNote(mv, mv.drive, "square", musicHz(semi, 329.63), t + at * eighth, length * eighth * 0.95, 0.1);
			o.detune.setValueAtTime(0, t + at * eighth);
			o.detune.linearRampToValueAtTime(18, t + (at + length) * eighth);
		});
	}
}

// The live track: a scheduler keeps half a second of bars queued ahead.
let music = null;
window.gameMusic = "";
window.musicBars = 0;
// The music key M steps the track through full, half and off (task
// 00048). With no invader near, the guitars drop out and only the bass and
// the drums play on.
const musicLevels = [1, 0.5, 0];
const musicLevelNames = ["full", "half", "off"];
window.gameMusicLevel = 0;
window.gameMusicNear = 1;
function musicGainApply() {
	if (!music) {
		return;
	}
	const t = audio.ctx.currentTime;
	music.out.gain.setTargetAtTime(0.55 * musicLevels[window.gameMusicLevel], t, 0.08);
	music.mv.guitar.gain.setTargetAtTime(window.gameMusicNear ? 0.22 : 0.0, t, 0.6);
}
canvas.addEventListener("keydown", (e) => {
	if (e.code !== "KeyM" || e.repeat) {
		return;
	}
	window.gameMusicLevel = (window.gameMusicLevel + 1) % musicLevels.length;
	window.gameLines.push("@ev music level " + musicLevelNames[window.gameMusicLevel]);
	logAdd("Music " + musicLevelNames[window.gameMusicLevel]);
	musicGainApply();
});
function musicSet(name) {
	if (name.startsWith("rally ")) {
		window.gameRallyNear = Number(name.slice(6));
		return;
	}
	if (name.startsWith("near ")) {
		window.gameMusicNear = Number(name.slice(5));
		musicGainApply();
		return;
	}
	window.gameMusic = name;
	if (name === "battle" && audio && !music) {
		const out = audio.ctx.createGain();
		out.gain.value = 0.55 * musicLevels[window.gameMusicLevel];
		out.connect(audio.master);
		music = {mv: musicVoices(audio.ctx, out), out, next: audio.ctx.currentTime + 0.1, bar: 0};
		music.timer = setInterval(() => {
			while (music && music.next < audio.ctx.currentTime + 0.5) {
				musicBarPlay(music.mv, music.next, music.bar);
				music.next += musicBar;
				music.bar++;
				window.musicBars = music.bar;
			}
		}, 100);
	} else if (name !== "battle" && music) {
		clearInterval(music.timer);
		music.out.gain.setTargetAtTime(0, audio.ctx.currentTime, 0.3);
		music = null;
	}
}

// musicRender renders seconds of the track without a speaker, for the
// tests: it reports the peak and the loudness of what it made.
window.musicRender = async (seconds) => {
	const rate = 22050;
	const oc = new OfflineAudioContext(1, Math.ceil(rate * seconds), rate);
	const mv = musicVoices(oc, oc.destination);
	let bars = 0;
	for (let t = 0; t < seconds; t += musicBar) {
		musicBarPlay(mv, t, bars);
		bars++;
	}
	const buffer = await oc.startRendering();
	const data = buffer.getChannelData(0);
	let peak = 0;
	let sum = 0;
	for (let i = 0; i < data.length; i++) {
		peak = Math.max(peak, Math.abs(data[i]));
		sum += data[i] * data[i];
	}
	// loudness per half second, to show the track does not go silent
	const parts = [];
	const step = Math.floor(rate / 2);
	for (let s = 0; s + step <= data.length; s += step) {
		let p = 0;
		for (let i = s; i < s + step; i++) {
			p += data[i] * data[i];
		}
		parts.push(Math.sqrt(p / step));
	}
	return {peak, rms: Math.sqrt(sum / data.length), bars, quietest: Math.min(...parts)};
};

// shout says a line as a voice: each syllable is a pitch and two vowel
// formants over a buzzing source, with a breath of noise at its start.
function shout(syllables) {
	if (!audio) {
		return;
	}
	const ctx = audio.ctx;
	const start = ctx.currentTime + 0.02;
	const step = 0.19;
	const source = ctx.createOscillator();
	source.type = "sawtooth";
	const low = ctx.createBiquadFilter();
	low.type = "bandpass";
	low.Q.value = 6;
	const high = ctx.createBiquadFilter();
	high.type = "bandpass";
	high.Q.value = 8;
	const gain = ctx.createGain();
	gain.gain.setValueAtTime(0, start);
	source.connect(low).connect(gain);
	source.connect(high).connect(gain);
	gain.connect(audio.master);
	syllables.forEach(([pitch, f1, f2], k) => {
		const t = start + k * step;
		source.frequency.setValueAtTime(pitch, t);
		source.frequency.linearRampToValueAtTime(pitch * (k === syllables.length - 1 ? 1.15 : 0.95), t + step * 0.9);
		low.frequency.setValueAtTime(f1, t);
		high.frequency.setValueAtTime(f2, t);
		gain.gain.setTargetAtTime(0.9, t, 0.015);
		gain.gain.setTargetAtTime(0.0, t + step * 0.8, 0.02);
		noiseBurst(0.04, 3000, 0.08, "highpass");
	});
	source.start(start);
	source.stop(start + syllables.length * step + 0.2);
}

// chainsaw is a two stroke motor: a sawtooth chopped by a fast LFO.
function chainsaw(seconds) {
	if (!audio) {
		return;
	}
	const ctx = audio.ctx;
	const motor = ctx.createOscillator();
	motor.type = "sawtooth";
	motor.frequency.setValueAtTime(90, ctx.currentTime);
	motor.frequency.linearRampToValueAtTime(140, ctx.currentTime + seconds * 0.4);
	const chop = ctx.createOscillator();
	chop.frequency.value = 32;
	const chopGain = ctx.createGain();
	chopGain.gain.value = 0.5;
	const amp = ctx.createGain();
	amp.gain.value = 0.5;
	chop.connect(chopGain).connect(amp.gain);
	const filter = ctx.createBiquadFilter();
	filter.type = "lowpass";
	filter.frequency.value = 1600;
	const out = ctx.createGain();
	out.gain.setValueAtTime(0.35, ctx.currentTime);
	out.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
	motor.connect(amp).connect(filter).connect(out).connect(audio.master);
	motor.start();
	chop.start();
	motor.stop(ctx.currentTime + seconds);
	chop.stop(ctx.currentTime + seconds);
	noiseBurst(seconds * 0.6, 2200, 0.25, "bandpass");
}

// chant is a crowd far off: detuned voices on a two beat rhythm.
function chant() {
	if (!audio) {
		return;
	}
	[0, 0.45, 1.2, 1.65].forEach((d, k) => {
		[0.97, 1.0, 1.04, 1.5].forEach((detune) => {
			setTimeout(() => tone((k % 2 ? 196 : 247) * detune, (k % 2 ? 185 : 233) * detune, 0.32, 0.035, "sawtooth"), d * 1000);
		});
	});
}

// Lines the program prints. "@hud k v k v ..." sets the state, the rest
// are events. Anything else goes to the log panel.
const hudNames = {0: "Fists", 1: "Knife", 2: "Axe", 3: "Pistol", 4: "Rifle"};
let sayTimer = 0;
const savePath = "/home/cx/survival-save.bin";
const saveKey = "untitled-zombie-game-v11-save";
function lineHandle(line) {
	// The tests read events from gameLines. The @hud lines only set
	// gameState and the @perf lines go to gamePerfLines, so the many
	// lines they make no longer push early events out (task 00031).
	if (line.startsWith("@perf")) {
		window.gamePerfLines.push(line);
	} else if (!line.startsWith("@hud")) {
		window.gameLines.push(line);
		if (window.gameLines.length > 4000) {
			window.gameLines.shift();
		}
	}
	if (line.startsWith("warning: object model")) {
		return;
	}
	if (!line.startsWith("@")) {
		logAdd(line);
		return;
	}
	const space = line.indexOf(" ");
	const verb = space < 0 ? line : line.slice(0, space);
	const rest = space < 0 ? "" : line.slice(space + 1);
	switch (verb) {
	case "@hud": {
		const f = rest.split(" ");
		for (let i = 0; i + 1 < f.length; i += 2) {
			window.gameState[f[i]] = Number(f[i + 1]);
		}
		hudDraw();
		break;
	}
	case "@hit": {
		// the angle the round came from, from straight ahead, in thousandths
		// of a radian; turning right lowers the yaw, so the marker turns by -a
		hitShow(-Number(rest) / 1000);
		break;
	}
	case "@radio": {
		const [on, channel, voice, noise] = rest.split(" ").map(Number);
		radioSet(on > 0, channel, voice, noise);
		break;
	}
	case "@engine": {
		if (audio) {
			const level = Number(rest);
			audio.engineGain.gain.setTargetAtTime(level * 0.18, audio.ctx.currentTime, 0.1);
			audio.engineOsc.frequency.setTargetAtTime(55 + level * 45, audio.ctx.currentTime, 0.1);
		}
		break;
	}
	case "@sfx":
		if (sounds[rest]) {
			sounds[rest]();
		}
		if (rest === "shot") {
			$("flash").style.opacity = 0.18;
			setTimeout(() => { $("flash").style.opacity = 0; }, 50);
		}
		break;
	case "@save": {
		// the game wrote its save file; keep it in local storage for the next
		// visit (R13)
		const bytes = jsfs.readFile(savePath);
		if (bytes) {
			let text = "";
			for (let i = 0; i < bytes.length; i += 32768) {
				text += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
			}
			try { localStorage.setItem(saveKey, btoa(text)); } catch (e) { logAdd("the save did not fit in local storage"); }
		}
		break;
	}
	case "@say":
		$("say").textContent = rest;
		$("say").style.display = "block";
		clearTimeout(sayTimer);
		sayTimer = setTimeout(() => { $("say").style.display = "none"; }, 3200);
		break;
	case "@prompt":
		$("prompt").textContent = rest;
		$("prompt").style.display = rest ? "block" : "none";
		break;
	case "@perf":
		window.gamePerf = rest;
		if (params.has("fps")) {
			logAdd(rest);
		}
		break;
	case "@log":
		logAdd(rest);
		break;
	case "@goal":
		$("goal").textContent = rest;
		$("goal").style.display = rest ? "block" : "none";
		break;
	case "@ending":
		endingShow(rest.split(" ").map(Number));
		break;
	case "@music":
		musicSet(rest);
		break;
	case "@ready":
		$("go").textContent = "Click to play";
		window.gameReady = true;
		if (params.has("scene")) {
			$("cover").style.display = "none";
		}
		break;
	}
}

// endingShow shows the PLACEHOLDER ending card (tasks 00012 and 00046).
// How the game really ends, and what the card says, is an open decision.
function endingShow([zombies, invaders, companions, seconds]) {
	const minutes = Math.floor(seconds / 60);
	$("endingStats").textContent = "Zombies down " + zombies + ". Invaders down " + invaders + ". Companions found " + companions + " of 3. Time " + minutes + " min " + (seconds % 60) + " s.";
	$("ending").style.display = "flex";
	window.gameEnded = true;
}

// hitShow points the marker at the side a round came from, angle in radians
// clockwise from straight ahead, and flashes the screen edge; both fade in
// about a second (task 00274). gameHits counts them for the tests.
window.gameHits = [];
function hitShow(angle) {
	window.gameHits.push(Math.round(angle * 1000));
	const mark = $("hitMark");
	const flash = $("hitFlash");
	for (const el of [mark, flash]) {
		el.style.transition = "none";
		el.style.opacity = "1";
	}
	mark.style.transform = "rotate(" + angle + "rad)";
	void mark.offsetWidth;
	for (const el of [mark, flash]) {
		el.style.transition = "opacity 1.1s ease-in";
		el.style.opacity = "0";
	}
}

function logAdd(text) {
	const log = $("log");
	log.style.display = "block";
	log.textContent = (log.textContent + "\n" + text).split("\n").slice(-8).join("\n").trim();
}

function hudDraw() {
	const s = window.gameState;
	$("hpText").textContent = Math.round(s.hp ?? 100);
	$("health").firstElementChild.style.width = Math.max(0, Math.min(100, s.hp ?? 100)) + "%";
	$("fuelbox").style.display = s.glider > 0 ? "block" : "none";
	$("fuelText").textContent = Math.round(s.fuel ?? 0);
	$("fuel").firstElementChild.style.width = Math.max(0, Math.min(100, s.fuel ?? 0)) + "%";
	$("weaponName").textContent = hudNames[s.weapon ?? 1] || "";
	$("ammo").textContent = s.weapon === 3 ? "Rounds " + (s.ammo ?? 0) : s.weapon === 4 ? "Rifle rounds " + (s.rifle ?? 0) : "";
	const party = [];
	survivorNames.forEach((name, k) => {
		if (s["f" + k] > 0) {
			const down = s["h" + k] <= 0;
			party.push(name + (down ? ", down" : ", health " + s["h" + k] + ", pan tier " + s["p" + k] + (s["o" + k] === 1 ? ", staying" : ", following")));
		}
	});
	if (s.kills > 0) {
		party.push("Zombies down " + s.kills);
	}
	const regionNames = {1: "The outskirts", 3: "Below the street", 4: "The Army base"};
	if (regionNames[s.region]) {
		party.push(regionNames[s.region]);
	}
	if (s.clues > 0) {
		party.push("Clues found " + s.clues + " of 5");
	}
	if (s.bus > 0) {
		party.push("Driving the bus" + (s.plates > 0 ? ", plated" : "") + ", bus health " + (s.bushp ?? 100));
	}
	if (s.under > 0 && s.farm === 1) {
		party.push("The zombie farm, feed tanks left " + s.tanks);
	}
	if (s.inv > 0) {
		party.push("THE INVASION. Invaders down " + (s.ikills ?? 0));
	}
	$("party").innerHTML = party.join("<br>");
	const items = [];
	itemNames.forEach((name, k) => {
		const n = s["i" + k] ?? 0;
		if (n > 0) {
			items.push(name + (n > 1 ? " x" + n : ""));
		}
	});
	$("inventory").textContent = items.length ? "Carrying: " + items.join(", ") : "";
}
const survivorNames = ["Panicky survivor", "Girl boss, red hair", "Girl boss, blue hair"];
const itemNames = ["cloth", "bottle", "blades", "saw chain", "motor", "pan", "tier 2 pan", "tier 3 pan", "bandage", "fuel can", "steel sheet", "bolts", "bus window plates", "canned food", "flashlight"];

// radioSet: voice and noise are 0 to 1, how loud the call is and how much
// static covers it. The program works them out from facing and distance.
const channelNames = ["", "CH 1  static", "CH 2  civil defense", "CH 3  ...help...", "CH 4  static"];
const callText = "Help! Anyone? I'm on the low roof by the gas station, they're all around me!";
function radioSet(on, channel, voice, noise) {
	$("radio").style.display = on ? "block" : "none";
	$("radioDial").textContent = channelNames[channel] || "";
	$("radioSignal").style.width = Math.round(voice * 100) + "%";
	let text = "";
	if (on && channel === 3) {
		text = callText.split("").map((c) => (c !== " " && Math.random() < noise * 0.85) ? "~" : c).join("");
	} else if (on && channel === 2) {
		text = "This is a civil defense message. Stay indoors.";
	} else if (on) {
		text = "...";
	}
	$("radioText").textContent = text;
	if (audio) {
		const t = audio.ctx.currentTime;
		audio.on = on;
		audio.channel = channel;
		audio.staticGain.gain.setTargetAtTime(on ? 0.08 + noise * 0.4 : 0, t, 0.08);
		audio.voiceGain.gain.setTargetAtTime(on ? voice * 0.22 : 0, t, 0.08);
	}
}

// Start cx: the sources go to bottle's file system and cx runs them on the
// page thread, where the canvas is. It yields to the page at each frame.
let started = false;
async function gameStart() {
	if (started) {
		return;
	}
	started = true;
	// Every source goes to one folder and cx gets the folder: one argv entry
	// per file stops near 200 files at the 8 KB argv cap of wasm_exec.js.
	const sources = sourcesAsked || (await fetch("files.txt", {cache: "no-cache"}).then((r) => r.text())).split("\n").filter((f) => f.endsWith(".cx"));
	jsfs.mkdirp("/home/cx/src");
	// At most 24 requests at a time, and each answer checked: with hundreds
	// at once the pages host sometimes sends a body that is not the file.
	const sourceFetch = async (f) => {
		for (let attempt = 0; ; attempt++) {
			const r = await fetch(f, {cache: "no-cache"}).catch(() => null);
			const t = r && r.ok ? await r.text() : "";
			if (t.startsWith("package ")) {
				return t;
			}
			if (attempt >= 5) {
				throw new Error("could not load " + f);
			}
			await new Promise((done) => setTimeout(done, 250 * (attempt + 1)));
		}
	};
	let sourceNext = 0;
	const sourceWorker = async () => {
		while (sourceNext < sources.length) {
			const f = sources[sourceNext++];
			jsfs.writeFile("/home/cx/src/" + f, (await sourceFetch(f)) + "\n");
		}
	};
	await Promise.all(Array.from({length: 24}, sourceWorker));
	proc.registerURL("/bin/cx", "../runtime/cx/sha1-8149afe627/cx.wasm");
	const ratio = window.innerWidth / Math.max(1, window.innerHeight);
	// v3 and v4 draw at most 480 lines and the page scales them up without
	// smoothing, for the chunky pixels of a late 1990s game.
	const height = Math.min(480, Math.max(300, window.innerHeight));
	const width = Math.round(height * ratio);
	globalThis.cxfxCanvas = canvas;
	let pending = "";
	const decoder = new TextDecoder();
	const sink = (b) => {
		pending += decoder.decode(b, {stream: true});
		let i;
		while ((i = pending.indexOf("\n")) >= 0) {
			lineHandle(pending.slice(0, i));
			pending = pending.slice(i + 1);
		}
	};
	const saved = localStorage.getItem(saveKey);
	if (saved) {
		jsfs.writeFile(savePath, Uint8Array.from(atob(saved), (c) => c.charCodeAt(0)));
	}
	const argv = ["cx", "--file-system=os", "--enable=graphics,reflect,serialize,file", "/home/cx/src", "++" + scene, "++" + width, "++" + height, "++" + slow];
	const h = proc.spawn({argv, env: {PATH: "/bin", HOME: "/home/cx"}, cwd: "/home/cx", stdout: sink, stderr: sink});
	window.gameProcess = h;
	h.exited.then((c) => { logAdd("cx exited with status " + c); window.gameExit = c; $("go").textContent = "The game stopped, status " + c + ". Reload to play again."; });
}

$("cover").addEventListener("click", () => {
	if (!window.gameReady) {
		return;
	}
	audioInit();
	if (window.gameMusic) {
		musicSet(window.gameMusic);
	}
	$("cover").style.display = "none";
	canvas.focus();
	canvas.requestPointerLock && canvas.requestPointerLock();
});
canvas.addEventListener("click", () => {
	if (document.pointerLockElement !== canvas && window.gameReady) {
		canvas.requestPointerLock && canvas.requestPointerLock();
	}
});
document.addEventListener("pointerlockchange", () => {
	if (document.pointerLockElement !== canvas && window.gameReady && !params.has("scene")) {
		$("cover").style.display = "flex";
		$("go").textContent = "Paused. Click to play";
	}
});
gameStart();
