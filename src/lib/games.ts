export const games = [
  {
    slug: "mummy",
    title: "Smarter Than a Mummy",
    description: "Beat 39 AI mummies to the bridge or race all the way to the exit. Choose Gen 4, 12 or 508 to change the difficulty.",
    cover: "/games-mummy.jpg",
    width: 1200, height: 630,
    controls: "Move with the arrow keys or WASD and jump with Space. On a phone, steer with your left thumb and tap right to jump.",
    short: { label: "Quick sprint", href: "https://akram-ai-games.vercel.app/mummy/?mode=short" },
    long: { label: "Full pyramid", href: "https://akram-ai-games.vercel.app/mummy/" },
    more: { label: "How I trained the mummies", href: "/guides/train-your-own-ai-mummies" },
  },
  {
    slug: "sunskip",
    title: "Sunskip",
    description: "Steer a speedboat through golden rings at sunset. Start with 15 or 60 seconds. Each ring buys more time, and five in a row earn a three-second bonus.",
    cover: "/astra-games/Sunskip.jpg",
    width: 1100, height: 680,
    controls: "Drag to steer or use A and D or the arrow keys. Press P to pause.",
    short: { label: "Sprint · 15s", href: "/astra-games/play.html?mode=short" },
    long: { label: "Long run · 60s", href: "/astra-games/play.html?mode=long" },
    more: { label: "Get the prompt and offline game", href: "/astra" },
  },
] as const;
