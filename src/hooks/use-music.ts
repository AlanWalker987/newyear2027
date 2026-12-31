import { useEffect, useRef, useState } from "react";
import { surprise } from "../config/surprise";

function score(context: AudioContext) {
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  let muted = false;
  const volume = () =>
    master.gain.setTargetAtTime(muted || document.hidden ? 0 : 0.16, context.currentTime, 0.14);
  volume();
  document.addEventListener("visibilitychange", volume);

  function tone(midi: number, start: number, attack: number, decay: number, level: number) {
    const wave = context.createOscillator(),
      envelope = context.createGain();
    wave.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(level, start + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + attack + decay);
    wave.connect(envelope).connect(master);
    wave.start(start);
    wave.stop(start + attack + decay + 0.02);
  }
  // Slow, overlapping chords and a soft, higher answering voice.
  const music = [
    [50, 57, 61, 66, 69, 73, 78],
    [45, 52, 59, 61, 76, 73, 71],
    [47, 54, 57, 62, 69, 66, 73],
    [43, 50, 57, 59, 71, 69, 66],
    [50, 57, 62, 66, 69, 73, 76],
    [49, 52, 57, 64, 76, 73, 69],
    [43, 50, 59, 62, 71, 74, 69],
    [45, 52, 59, 64, 68, 71, 73],
  ];
  let next = context.currentTime + 0.05,
    bar = 0;
  function schedule() {
    if (next > context.currentTime + 0.4) return;
    next = Math.max(next, context.currentTime);
    const notes = music[bar++ % music.length];
    notes.slice(0, 4).forEach((n, i) => tone(n, next + i * 0.19, 1.65, 7.4, 0.095));
    notes.slice(4).forEach((n, i) => {
      const time = next + [0.68, 2.18, 3.16][i];
      tone(n, time, 0.085, 4.4, 0.095);
      tone(n + 12, time, 0.065, 2.2, 0.012);
    });
    next += 5.3;
  }
  schedule();
  const interval = window.setInterval(schedule, 250);
  return {
    toggle() {
      muted = !muted;
      if (!muted) void context.resume().catch(() => {});
      volume();
      return muted;
    },
    stop() {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", volume);
      muted = true;
      volume();
      const close = () => void context.close().catch(() => {});
      if (context.state !== "running") return close();
      // Use the audio clock so replay never leaves a JS timer running.
      const fadeEnd = context.createOscillator();
      fadeEnd.onended = close;
      fadeEnd.start();
      fadeEnd.stop(context.currentTime + 0.85);
    },
  };
}

export function useMusic() {
  const track = useRef<ReturnType<typeof score> | null>(null);
  const [muted, setMuted] = useState<boolean | null>(null);
  useEffect(() => () => track.current?.stop(), []);
  function stop() {
    track.current?.stop();
    track.current = null;
    setMuted(null);
  }
  function play() {
    if (!surprise.audioEnabled || track.current || !window.AudioContext) return;
    let context: AudioContext | undefined;
    try {
      context = new AudioContext();
      const resume = context.resume();
      const current = (track.current = score(context));
      setMuted(false);
      resume.catch(() => {
        if (track.current === current) stop();
      });
    } catch {
      void context?.close().catch(() => {});
    }
  }
  return { play, stop, muted, toggle: () => setMuted(track.current?.toggle() ?? null) };
}
