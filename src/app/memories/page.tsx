"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Night } from "../../components/night";
import { Sound, useStorySession } from "../../components/story-session";
import { surprise } from "../../config/surprise";
import "./memories.css";

const { title, interval, photos, replay, restart } = surprise.memories;
const last = photos.length - 1;
const photoUrl = (i: number) => `/memories/${photos[i].file}.webp`;

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={back ? { transform: "rotate(180deg)" } : undefined}
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export default function Memories() {
  const { letterOpen, setLetterOpen } = useStorySession();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [loaded, setLoaded] = useState(-1);
  const [failed, setFailed] = useState(false);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const currentIndex = useRef(0);
  const fadeTimer = useRef<number | null>(null);
  const photo = photos[index];
  const end = index === last;
  const ready = loaded === index;

  const move = useCallback((direction: number) => {
    setPlaying(false);
    setFailed(false);
    setIndex((i) => Math.max(0, Math.min(last, i + direction)));
  }, []);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    const keys = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    const frame = requestAnimationFrame(respectMotion);
    preference.addEventListener("change", respectMotion);
    window.addEventListener("keydown", keys);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", respectMotion);
      window.removeEventListener("keydown", keys);
    };
  }, [move]);

  useEffect(() => {
    if (!end && ready) {
      const upcoming = new window.Image();
      upcoming.fetchPriority = "low";
      upcoming.src = photoUrl(index + 1);
    }
  }, [index, end, ready]);

  useEffect(() => {
    if (currentIndex.current === index) return;
    const outgoing = currentIndex.current;
    currentIndex.current = index;
    setPreviousIndex(outgoing);
    if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    fadeTimer.current = window.setTimeout(() => setPreviousIndex(null), 700);
    return () => {
      if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    };
  }, [index]);

  // Start each photo's reading time only once it is on screen.
  useEffect(() => {
    if (!playing || !ready || end) return;
    let timer: number;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!document.hidden) timer = window.setTimeout(() => setIndex(index + 1), interval);
    };
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [playing, ready, end, index]);

  function toggle() {
    if (end) {
      setIndex(0);
      setFailed(false);
      setPlaying(true);
    } else setPlaying(!playing);
  }

  return (
    <main data-scene="memories" className="album relative isolate text-center">
      <Night />
      <Link className="album-return" href="/" replace>
        <Arrow back />
        {letterOpen ? "Back to letter" : "Invitation"}
      </Link>
      <Sound />
      <h1>{title}</h1>
      <figure
        aria-live={playing && !end ? "off" : "polite"}
        aria-atomic="true"
        onTouchStart={(e) => {
          const touch = e.touches[0];
          start.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchEnd={(e) => {
          const from = start.current;
          start.current = null;
          if (!from) return;
          const touch = e.changedTouches[0],
            dx = touch.clientX - from.x,
            dy = touch.clientY - from.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx > 0 ? -1 : 1);
        }}
      >
        <div className="photo-window">
          {failed ? (
            <button className="retry" onClick={() => setFailed(false)}>
              Try loading this photo again
            </button>
          ) : (
            <>
              {previousIndex !== null && (
                <Image
                  key={`outgoing-${photos[previousIndex].file}`}
                  className="print previous-print"
                  src={photoUrl(previousIndex)}
                  style={{ objectPosition: "focus" in photos[previousIndex] ? photos[previousIndex].focus : "center" }}
                  width={1200}
                  height={1600}
                  unoptimized
                  loading="eager"
                  alt=""
                  aria-hidden="true"
                />
              )}
              <Image
                key={photo.file}
                className={ready ? "print visible-print" : "print"}
                src={photoUrl(index)}
                style={{ objectPosition: "focus" in photo ? photo.focus : "center" }}
                width={1200}
                height={1600}
                unoptimized
                loading="eager"
                alt={photo.alt}
                onLoad={() => setLoaded(index)}
                onError={() => {
                  setFailed(true);
                  setPlaying(false);
                }}
              />
            </>
          )}
        </div>
        <figcaption key={photo.file}>
          <div className="date">
            {photo.month} {surprise.year - 1}
          </div>
          <p>{photo.caption}</p>
        </figcaption>
      </figure>
      <div className="album-controls" role="group" aria-label="Photo slideshow">
        {!end && (
          <>
            <button aria-label="Previous photo" onClick={() => move(-1)} disabled={!index}>
              <Arrow back />
            </button>
            <span aria-label={`Photo ${index + 1} of ${photos.length}`}>
              {String(index + 1).padStart(2, "0")} / {photos.length}
            </span>
          </>
        )}
        <button
          className={end ? "transport album-replay" : "transport"}
          onClick={toggle}
          aria-label={end ? undefined : playing ? "Pause photos" : "Play photos"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            {end ? (
              <path
                d="M3 4v6h6M3 10a9 9 0 1 1 1 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            ) : playing ? (
              <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
            ) : (
              <path d="M6 3l15 9-15 9z" />
            )}
          </svg>
          {end && replay}
        </button>
        {end ? (
          <Link
            href="/"
            replace
            className="cta album-restart"
            onNavigate={() => setLetterOpen(false)}
          >
            {restart}
          </Link>
        ) : (
          <button aria-label="Next photo" onClick={() => move(1)}>
            <Arrow />
          </button>
        )}
      </div>
    </main>
  );
}
