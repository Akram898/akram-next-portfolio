/* Each game is deployed from the separate ai-games repository.
   To add one: put its cover in public/ and add an entry here. */
export type Game = {
  slug: string;
  title: string;
  description: string;
  url: string;
  video: string;
  cover: string;
  controls: string;
  facts: [value: string, label: string][];
};

export const games: Game[] = [
  {
    slug: "mummy",
    title: "Smarter Than a Mummy",
    description:
      "Escape a pyramid full of traps before 39 mummies do. Nobody controls them: each one runs on its own small neural network, trained by evolution on this exact course.",
    url: "https://akram-ai-games.vercel.app/mummy/",
    video: "https://www.youtube.com/channel/UCk-3gLC3TNTE65JIYWH4t2Q",
    cover: "/games-mummy.jpg",
    controls: "Phone: left thumb to run, right thumb to jump. Computer: arrow keys and space.",
    facts: [
      ["508", "generations of training"],
      ["177", "of 1,000 escaped in the best run"],
      ["39", "rivals against you"],
    ],
  },
];
