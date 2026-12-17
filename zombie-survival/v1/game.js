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
window.gameLines = [];
window.gameState = {};

// Pointer lock: the glfw shim of cx reads offsetX and offsetY of a mouse
// move. While the pointer is locked those stop changing, so a capture
// listener puts the summed movementX and movementY in their place.
let mouseX = 0, mouseY = 0;
window.addEventListener("mousemove", (e) => {
	if (document.pointerLockElement === canvas || e.gameSynthetic) {
		mouseX += e.movementX || 0;
		mouseY += e.movementY || 0;
		Object.defineProperty(e, "offsetX", {value: mouseX});
		Object.defineProperty(e, "offsetY", {value: mouseY});
	}
}, true);
// gameMouse turns the view as a mouse move of dx dy would, for tests.
window.gameMouse = (dx, dy) => {
	const e = new MouseEvent("mousemove", {movementX: dx, movementY: dy, bubbles: true});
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
};

// Lines the program prints. "@hud k v k v ..." sets the state, the rest
// are events. Anything else goes to the log panel.
const hudNames = {0: "Fists", 1: "Knife", 2: "Axe", 3: "Pistol"};
let sayTimer = 0;
function lineHandle(line) {
	window.gameLines.push(line);
	if (window.gameLines.length > 400) {
		window.gameLines.shift();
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
	case "@ready":
		$("go").textContent = "Click to play";
		window.gameReady = true;
		if (params.has("scene")) {
			$("cover").style.display = "none";
		}
		break;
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
	$("ammo").textContent = s.weapon === 3 ? "Rounds " + (s.ammo ?? 0) : "";
	let party = "";
	if (s.found > 0) {
		party = "Survivor with you" + (s.shp !== undefined ? ", health " + Math.round(s.shp) : "");
	}
	if (s.kills > 0) {
		party += (party ? "<br>" : "") + "Zombies down " + s.kills;
	}
	$("party").innerHTML = party;
}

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
	proc.registerURL("/bin/cx", "../runtime/cx/sha1-d6d4e8abd0/cx.wasm");
	const ratio = window.innerWidth / Math.max(1, window.innerHeight);
	const height = Math.min(720, Math.max(360, window.innerHeight));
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
	const argv = ["cx", "--file-system=os", "--enable=graphics", "/home/cx/src", "++" + scene, "++" + width, "++" + height];
	const h = proc.spawn({argv, env: {PATH: "/bin", HOME: "/home/cx"}, cwd: "/home/cx", stdout: sink, stderr: sink});
	window.gameProcess = h;
	h.exited.then((c) => { logAdd("cx exited with status " + c); window.gameExit = c; $("go").textContent = "The game stopped, status " + c + ". Reload to play again."; });
}

$("cover").addEventListener("click", () => {
	if (!window.gameReady) {
		return;
	}
	audioInit();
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
