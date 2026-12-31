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
  memories: {
    title: "Our Memories So Far",
    interval: 6000,
    // The album plays once, in the order below. Each file lives in public/memories.
    photos: [
      {
        file: "01",
        month: "March",
        alt: "The two of us in black beside a staircase and potted plants.",
        caption: "Even then, my arm felt right around your shoulder.",
      },
      {
        file: "02",
          focus: "54% 50%",
        month: "March",
        alt: "Standing together in the doorway wearing flower garlands.",
        caption: "Two garlands, one doorway, and so much ahead of us.",
      },
      {
        file: "03",
          focus: "center top",
        month: "May",
        alt: "Us holding up our hands to show our rings.",
        caption: "We were showing off our rings. Just look at my grin.",
      },
      {
        file: "04",
          focus: "50% 95%",
        month: "May",
        alt: "Walking hand in hand in our wedding clothes.",
        caption: "Of all the hands in that room, I got to hold yours.",
      },
      {
        file: "05",
        month: "May",
        alt: "On our wedding day, looking up together beside blue doors.",
        caption: "I wonder what you were thinking right here.",
      },
      {
        file: "06",
          focus: "50% 84%",
        month: "May",
        alt: "Holding hands under chandeliers, dressed in white and gold.",
        caption: "I still love saying it out loud. My wife.",
      },
      {
        file: "07",
          focus: "50% 80%",
        month: "June",
        alt: "The two of us in front of an ivy-covered palace.",
        caption: "We went to see a palace. This is the view I kept.",
      },
      {
        file: "08",
        month: "June",
        alt: "You laughing on a stone bench in the garden.",
        caption: "I wish this photo could play the sound of your laugh.",
      },
      {
        file: "09",
          focus: "50% 25%",
        month: "July",
        alt: "Our evening selfie, cheek to cheek.",
        caption: "My favourite part of a selfie is how close we have to get.",
      },
      {
        file: "10",
          focus: "50% 25%",
        month: "August",
        alt: "A rainy selfie in purple and yellow ponchos.",
        caption: "Wet hair, two raincoats, and a photo I wouldn’t trade.",
      },
      {
        file: "11",
          focus: "center top",
        month: "August",
        alt: "You smiling across the table, with a banana leaf in front of you.",
        caption: "I hope I get this seat across from you for years.",
      },
      {
        file: "12",
        month: "November",
        alt: "Us in matching white caps beside a wooden surfboard.",
        caption: "I think you wore the cap better.",
      },
      {
        file: "13",
          focus: "50% 65%",
        month: "November",
        alt: "Us dressed in blue and red beneath a glowing sign.",
          caption: "See? My arm still belongs right there.",
      },
      {
        file: "14",
          focus: "50% 72%",
        month: "November",
        alt: "Standing side by side at the water’s edge, with palms on the far bank.",
        caption: "When I picture the years ahead, we’re standing just like this.",
      },
    ],
  },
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
