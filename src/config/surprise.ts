const recipient = "Nikhitha";
const sender = "Karthik";
const dedication = "My Beautiful Wife";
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
    replay: "Replay Photos",
    restart: "Restart Surprise",
    interval: 6000,
    // The album plays once, in the order below. Each file lives in public/memories.
    photos: [
      {
        file: "01",
        month: "March",
        alt: "We’re both wearing black and standing beside a staircase and potted plants.",
        caption: "Even then, it felt right to put my arm around you.",
      },
      {
        file: "02",
        focus: "54% 50%",
        month: "March",
        alt: "We’re wearing flower garlands as we stand together in a doorway.",
        caption: "We stood in that doorway with so much ahead of us.",
      },
      {
        file: "03",
        focus: "center top",
        month: "May",
        alt: "We’re holding up our hands to show our rings.",
        caption: "We were showing off our rings. Just look at my grin.",
      },
      {
        file: "04",
        focus: "50% 95%",
        month: "May",
        alt: "We’re walking hand in hand in our wedding clothes.",
        caption: "Of all the hands in that room, I got to hold yours.",
      },
      {
        file: "05",
        month: "May",
        alt: "We’re standing beside blue doors on our wedding day, looking up together.",
        caption: "I wonder what you were thinking at that moment.",
      },
      {
        file: "06",
        focus: "50% 84%",
        month: "May",
        alt: "We’re holding hands as we walk beneath the chandeliers.",
        caption: "I still love saying the words “my wife” out loud.",
      },
      {
        file: "07",
        focus: "50% 80%",
        month: "June",
        alt: "We’re standing in front of an ivy-covered palace.",
        caption: "We went to see a palace. This is the view I remember.",
      },
      {
        file: "08",
        month: "June",
        alt: "You’re sitting on a stone bench in the garden, laughing.",
        caption: "I wish I could hear your laugh in this photo.",
      },
      {
        file: "09",
        focus: "50% 25%",
        month: "July",
        alt: "We’re leaning our heads together for an evening selfie.",
        caption: "I love how close we get when we take a selfie.",
      },
      {
        file: "10",
        focus: "50% 25%",
        month: "August",
        alt: "We’re smiling in the rain in our purple and yellow ponchos.",
        caption: "I wouldn’t trade this rainy selfie for anything.",
      },
      {
        file: "11",
        focus: "center top",
        month: "August",
        alt: "You’re smiling across the table with a banana leaf in front of you.",
        caption: "I hope I get to sit across from you for years to come.",
      },
      {
        file: "12",
        month: "November",
        alt: "We’re wearing matching white caps beside a wooden surfboard.",
        caption: "I think you wore the cap better.",
      },
      {
        file: "13",
        focus: "50% 65%",
        month: "November",
        alt: "We’re dressed in blue and red beneath a glowing sign.",
        caption: "See? My arm still belongs right there.",
      },
      {
        file: "14",
        focus: "50% 72%",
        month: "November",
        alt: "We’re standing side by side at the water’s edge, with palm trees on the far bank.",
        caption: "When I picture the years ahead, I see us side by side.",
      },
    ],
  },
  invitation: {
    date: `December 31, ${previous}`,
    heading: `For ${dedication}`,
    accent: "Beautiful Wife",
    message:
      "Before we begin another year together, there’s something I want you to know…",
    button: "See What I Made for You",
    delays: [0, 250, 500, 800, 1050],
  },
  reveal: 1100,
  fade: 650,
  scenes: [
    {
      id: "beginning",
      duration: 9200,
      lines: [
        {
          at: 0,
          text: `${previous} was a special year for me.`,
          style: "lead",
        },
        { at: 2100, text: "I’ll remember the places I visited" },
        { at: 4000, text: "and the things I achieved." },
        {
          at: 6100,
          text: "But you’re the reason it was special.",
          style: "promise",
        },
      ],
    },
    {
      id: "marriage",
      duration: 10800,
      lines: [
        {
          at: 0,
          text: "It’s only been a few months since we became husband and wife.",
          style: "lead",
        },
        {
          at: 2700,
          text: "We’re still discovering little things about each other.",
        },
        {
          at: 4800,
          text: "We’re learning, laughing, adjusting and growing together.",
        },
        {
          at: 7000,
          text: "Little by little, we’re building a life of our own.",
          style: "promise",
        },
      ],
    },
    {
      id: "future",
      duration: 13400,
      lines: [
        { at: 0, text: "We may not have a thousand memories yet," },
        {
          at: 2100,
          text: "but we have a thousand tomorrows ahead of us.",
          style: "lead",
        },
        { at: 4650, text: "I look forward to more adventures," },
        { at: 5650, text: "more late-night conversations," },
        { at: 7050, text: "more unexpected laughter" },
        { at: 8300, text: "and more little moments we’ll never forget." },
        {
          at: 10200,
          text: "Here;s to all the tomorrows we'll share",
          style: "promise",
        },
      ],
    },
    {
      id: "choice",
      duration: 8700,
      lines: [
        { at: 0, text: "If I could go back in time" },
        { at: 2200, text: "and choose all over again," },
        { at: 5200, text: "I would still choose you.", style: "vow" },
      ],
    },
  ] as {
    id: string;
    duration: number;
    lines: { at: number; text: string; style?: string }[];
  }[],
  celebration: {
    heading: "Happy New Year, My Love!",
    subtitle: "It’s our first New Year as husband and wife.",
    wish: "Here’s to new adventures with my favourite person.",
    button: "One Last Thing…",
    delays: [0, 1000, 2000, 3200, 4700],
  },
  letter: {
    openingDuration: 2350,
    greeting: `To ${dedication}`,
    paragraphs: [
      `${previous} will always hold a special place in my heart because it was the year we became husband and wife.`,
      "We’ve only been married for a few months, and I love that we’re still learning so much about each other. We have so much left to discover, so many places to explore and so many memories to make.",
      `As we step into ${year}, I can’t promise that every day will be perfect. But I promise to keep choosing you, growing with you, laughing with you and standing beside you through whatever life brings.`,
      "I hope this year brings us more happiness, new adventures, a deeper understanding of each other and countless little moments that make us smile.",
      `Thank you for sharing your life with me and for making ${previous} so special.`,
      "Here’s to our first full year of marriage and all the beautiful years ahead.",
      "Happy New Year, my love.",
    ],
    closing: "With all my love,",
    signature: `Your Husband, ${sender}\u00a0♡`,
    postscript: "I love you today, tomorrow and always.",
  },
};
