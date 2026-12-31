const recipient = "My Beautiful Wife";
const sender = "Your Husband";
const year = 2027;
const previous = year - 1;

// All delays and durations are in milliseconds, measured from each scene's entrance.
export const surprise = {
  recipient,
  sender,
  year,
  audioEnabled: true,
  invitation: {
    date: `December 31, ${previous}`,
    heading: `For ${recipient}`,
    accent: "Beautiful Wife",
    message: "Before we begin another year together, there's something I want you to know...",
    button: "Open Your Surprise",
    delays: [0, 250, 500, 800, 1050],
  },
  reveal: 1100,
  fade: 650,
  scenes: [
    {
      id: "beginning",
      duration: 9200,
      lines: [
        { at: 0, text: `${previous} was a special year for me.`, style: "lead" },
        { at: 2100, text: "Not because of the places I visited..." },
        { at: 4000, text: "Not because of the things I achieved..." },
        { at: 6100, text: "But because it gave me you.", style: "promise" },
      ],
    },
    {
      id: "marriage",
      duration: 10800,
      lines: [
        {
          at: 0,
          text: "It's been only a few months since we became husband and wife.",
          style: "lead",
        },
        { at: 2700, text: "We're still discovering little things about each other." },
        { at: 4800, text: "Learning, laughing, adjusting and growing together." },
        {
          at: 7000,
          text: "And slowly, we're building a life that belongs to us.",
          style: "promise",
        },
      ],
    },
    {
      id: "future",
      duration: 13400,
      lines: [
        { at: 0, text: "We may not have a thousand memories yet..." },
        { at: 2100, text: "But we have a thousand tomorrows waiting for us.", style: "lead" },
        { at: 4650, text: "More adventures." },
        { at: 5650, text: "More late-night conversations." },
        { at: 7050, text: "More unexpected laughter." },
        { at: 8300, text: "More little moments that become beautiful memories." },
        { at: 10200, text: "And many more years of choosing each other.", style: "promise" },
      ],
    },
    {
      id: "choice",
      duration: 8700,
      lines: [
        { at: 0, text: "And if life gave me another chance..." },
        { at: 2200, text: "If I could go back and choose again..." },
        { at: 5200, text: "I Would Still Choose You.", style: "vow" },
      ],
    },
  ] as { id: string; duration: number; lines: { at: number; text: string; style?: string }[] }[],
  celebration: {
    heading: "Happy New Year, My Love!",
    subtitle: "Our first New Year as husband and wife.",
    wish: "A new year. New adventures. The same favourite person.",
    button: "One Last Thing...",
    delays: [0, 1000, 2000, 3200, 4700],
  },
  letter: {
    openingDuration: 2350,
    greeting: `To ${recipient},`,
    paragraphs: [
      `${previous} will always hold a special place in my heart because it was the year our journey as husband and wife began.`,
      "It's only been a few months, and we're still learning so much about each other. But that's what makes this journey beautiful. We have so much left to discover, so many places to explore and so many memories waiting to be made.",
      `As we step into ${year}, I don't promise that every day will be perfect. But I promise to keep choosing you, growing with you, laughing with you and standing beside you through whatever life brings.`,
      "I hope this year brings us more happiness, more adventures, more understanding and countless little moments that make us smile.",
      "Thank you for being a part of my life and for making this year so special.",
      "Here's to our first full year together, and to all the beautiful years that are yet to come.",
      "Happy New Year, my love.",
    ],
    closing: "With all my love,",
    signature: `${sender} ♡`,
    postscript: "Today, tomorrow and always.",
    replay: "Experience Again",
  },
};
