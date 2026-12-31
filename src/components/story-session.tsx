"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useMusic } from "../hooks/use-music";

// The letter stays open and the same audio keeps playing across client navigation.
function useSessionState() {
  const music = useMusic();
  const [letterOpen, setLetterOpen] = useState(false);
  return { music, letterOpen, setLetterOpen };
}
const Session = createContext<ReturnType<typeof useSessionState> | null>(null);

export function StorySession({ children }: { children: ReactNode }) {
  const value = useSessionState();
  return <Session.Provider value={value}>{children}</Session.Provider>;
}

export function useStorySession() {
  const session = useContext(Session);
  if (!session) throw new Error("Missing StorySession");
  return session;
}

export function Sound() {
  const { music } = useStorySession();
  if (music.muted === null) return null;
  return (
    <button
      className="sound"
      aria-label={music.muted ? "Unmute music" : "Mute music"}
      onClick={music.toggle}
    >
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        <path d={music.muted ? "m16 10 5 5m0-5-5 5" : "M16 8q3 4 0 8M19 5q6 7 0 14"} />
      </svg>
    </button>
  );
}
