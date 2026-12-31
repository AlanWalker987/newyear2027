"use client";

import Link from "next/link";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { surprise as s } from "../config/surprise";
import { Sound, useStorySession } from "./story-session";
import { Envelope } from "./envelope";
import { Fireworks, Glow, Night } from "./night";

const { invitation, scenes, celebration, letter } = s;
const delay = (ms: number) => ({ animationDelay: ms + "ms" });
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Heart() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path
        d="M12 21C8 17.4 2 13 2 7.9a5.2 5.2 0 0 1 10-2 5.2 5.2 0 0 1 10 2C22 13 16 17.4 12 21Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Invitation({ open }: { open: () => void }) {
  const { heading, accent, delays } = invitation;
  return (
    <div className="invitation flex flex-col items-center">
      <div className="enter" style={delay(delays[0])}>
        <Envelope />
      </div>
      <p className="date enter" style={delay(delays[1])}>
        {invitation.date}
      </p>
      <h1 className="enter" style={delay(delays[2])}>
        {accent && heading.endsWith(accent) ? (
          <>
            {heading.slice(0, -accent.length)}
            <em>{accent}</em>
          </>
        ) : (
          heading
        )}{" "}
        <span className="block">{s.recipient}</span>
      </h1>
      <p className="support enter" style={delay(delays[3])}>
        {invitation.message}
      </p>
      <div className="enter" style={delay(delays[4])}>
        <button className="cta" onClick={open}>
          {invitation.button}
          <Heart />
        </button>
      </div>
    </div>
  );
}

function Story({ scene }: { scene: (typeof scenes)[number] }) {
  const final = scene.lines.at(-1)!.at;
  return (
    <div className="story flex flex-col items-center">
      {scene.id === "future" && <div className="comet" aria-hidden="true" />}
      {scene.id !== "choice" && (
        <span className="ornament enter" aria-hidden="true">
          ✧
        </span>
      )}
      {scene.lines.map(({ text, at, style }, i) => (
        <p key={i} className={`enter ${style ?? ""}`} style={delay(at)}>
          {text}
        </p>
      ))}
      {scene.id === "choice" && (
        <div className="enter" style={delay(final + 600)}>
          <span className="heart">
            <Heart />
          </span>
        </div>
      )}
      {(scene.id === "choice" || scene.id === "beginning") && <Glow at={final} />}
    </div>
  );
}

function Celebration({ open }: { open: () => void }) {
  const { delays, heading, subtitle, wish, button } = celebration;
  return (
    <div className="celebration flex flex-col items-center">
      <Fireworks />
      <div className="year enter" style={delay(delays[0])}>
        {s.year}
      </div>
      <h2 className="enter" style={delay(delays[1])}>
        {heading}
      </h2>
      <p className="enter" style={delay(delays[2])}>
        {subtitle}
      </p>
      <p className="wish enter" style={delay(delays[3])}>
        {wish}
      </p>
      <div className="enter" style={delay(delays[4])}>
        <button className="cta" onClick={open}>
          {button}
          <Heart />
        </button>
      </div>
    </div>
  );
}

function Letter() {
  const { letterOpen, setLetterOpen } = useStorySession();
  return (
    <div className={letterOpen ? "opened letter-wrap" : "letter-wrap"}>
      <div className="unveil" aria-hidden="true">
        <Envelope opening />
      </div>
      <div className="stationery">
        <article className="paper text-left">
          <div className="ornament" aria-hidden="true">
            <Heart />
          </div>
          <h2>
            <em>{letter.greeting}</em> {s.recipient},
          </h2>
          {letter.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
          <p>
            {letter.closing}
            <br />
            <span className="signature">{letter.signature}</span>
          </p>
          <div className="postscript">{letter.postscript}</div>
        </article>
        <Link className="cta album-link" href="/memories" onNavigate={() => setLetterOpen(true)}>
          {s.memories.title} <Heart />
        </Link>
      </div>
    </div>
  );
}

export default function Experience() {
  const { music, letterOpen } = useStorySession();
  const [index, setIndex] = useState(letterOpen ? scenes.length + 2 : 0);
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);
  const leaving = direction !== 0;
  const main = useRef<HTMLElement>(null);
  const scene = scenes[index - 1];
  const name =
    scene?.id ??
    (index === 0 ? "invitation" : index === scenes.length + 1 ? "celebration" : "letter");
  const advance = useCallback(() => setDirection((step) => step || 1), []);

  useEffect(() => {
    if (!scene || leaving) return;
    let start = performance.now(),
      remaining = scene.duration - s.fade;
    let timer = window.setTimeout(advance, remaining);
    function visibility() {
      if (document.hidden) {
        window.clearTimeout(timer);
        remaining -= performance.now() - start;
      } else {
        start = performance.now();
        timer = window.setTimeout(advance, remaining);
      }
    }
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [scene, leaving, advance]);

  useEffect(() => {
    if (!direction) return;
    const timer = window.setTimeout(
      () => {
        window.scrollTo(0, 0);
        main.current?.focus({ preventScroll: true });
        setDirection(0);
        setIndex((i) => i + direction);
      },
      reduced() ? 0 : s.fade,
    );
    return () => window.clearTimeout(timer);
  }, [direction]);

  return (
    <main
      className="relative isolate text-center outline-none"
      tabIndex={-1}
      ref={main}
      data-scene={name}
      style={
        {
          "--fade": s.fade + "ms",
          "--reveal": s.reveal + "ms",
          "--opening": letter.openingDuration + "ms",
        } as CSSProperties
      }
    >
      <Night />
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {scene?.lines.map((line) => line.text).join(" ")}
        {name === "celebration" &&
          [s.year, celebration.heading, celebration.subtitle, celebration.wish].join(" ")}
        {name === "letter" && `${letter.greeting} ${s.recipient},`}
      </div>
      <section
        className={`stage relative flex flex-col items-center justify-center ${leaving ? "leaving" : ""}`}
        key={index}
      >
        {index === 0 && (
          <Invitation
            open={() => {
              music.play();
              advance();
            }}
          />
        )}
        {scene && <Story scene={scene} />}
        {name === "celebration" && <Celebration open={advance} />}
        {name === "letter" && <Letter />}
      </section>
      {index > 0 && (
        <button
          className="previous"
          aria-label="Previous scene"
          onClick={() => setDirection(-1)}
          disabled={leaving}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden="true"
          >
            <path d="m10 3-5 5 5 5" />
          </svg>
          Previous
        </button>
      )}
      {scene && (
        <button className="next" aria-label="Next scene" onClick={advance} disabled={leaving}>
          Next{" "}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden="true"
          >
            <path d="m6 3 5 5-5 5" />
          </svg>
        </button>
      )}
      <Sound />
    </main>
  );
}
