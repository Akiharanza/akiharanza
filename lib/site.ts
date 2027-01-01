// The words and links used around the site.
export const site = {
  title: "Akiharanza",
  author: "Dominic White",
  linkedin: { name: "akiharanza", url: "https://www.linkedin.com/in/akiharanza/" },
};

// The Projects page. Add a new project by adding a line here, and a picture in app/projects/emblem.tsx.
export const projects = [
  {
    id: "focus",
    name: "Focus",
    url: "https://simplistic-timer.vercel.app/",
    about: "A countdown timer with as little on it as possible. Drag to set the minutes, press Start and get on with it.",
  },
  {
    id: "weather",
    name: "Just The Weather",
    url: "https://just-the-weather.vercel.app/",
    about: "The temperature where you are and a picture of the sky. No words, no search box, no clutter.",
  },
  {
    id: "league",
    name: "Prediction League",
    url: "https://prediction-league-rouge.vercel.app/",
    about: "Dad's football prediction game. Call the scores before kick-off, collect points and climb the table for bragging rights.",
  },
  {
    id: "f1",
    name: "F1 Simulations",
    url: "https://f1-simulations.vercel.app/",
    about: "Formula 1 seasons replayed with different rules: champions knocked out, last driver standing, and my own driver ratings.",
  },
  {
    id: "entertainment",
    name: "Purely Entertainment",
    url: "https://purely-entertainment.vercel.app/",
    about: "What I've watched, read and played, and what's next, gathered by universe.",
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];
