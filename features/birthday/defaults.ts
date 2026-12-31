/** Wording used until the owner writes their own. The editor shows it as placeholders. */
export const defaultText = {
  greetingTitle: (name: string) => `Happy Birthday, ${name}!`,
  greetingMessage:
    "Today is all about celebrating you. May your life always be filled with happiness, love, and beautiful moments.",
  wishMessage: "Your wish is on its way.",
  balloonMessage: "You are so loved",
  wishPrompt: (name: string) =>
    `Write something kind for ${name}. It appears here once it has been approved.`,
  letterGreeting: (name: string) => `Dear ${name},`,
  sectionTitles: {
    countdown: "Counting down to your day",
    cake: "Make a wish",
    gallery: "Moments with you",
    videos: "Press play",
    timeline: "Our story",
    letter: "A letter for you",
    gifts: "Something to unwrap",
    balloons: "Pop the balloons",
    wishes: "Leave a wish",
  },
};
