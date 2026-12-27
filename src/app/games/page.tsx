import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SiteHeader from "@/components/SiteHeader";
import { games } from "@/lib/games";

export const metadata: Metadata = {
  alternates: { canonical: "/games" },
  openGraph: { title: "AI Games | Ahmed Akram", url: "/games", images: ["/games-mummy.jpg"] },
  title: "AI Games | Ahmed Akram",
  description:
    "Free browser games where you play against AI that learned the level by itself. Built by Ahmed Akram.",
};

export default function GamesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="page-hero lab-page-hero games-page-hero">
          <p className="eyebrow">AI games / Free in your browser</p>
          <h1>
            Can you beat
            <br />
            <span>the AI?</span>
          </h1>
          <p>
            I train small AI players on a level until they learn to win it. Then I put you
            in the same level, against them.
          </p>
        </section>

        <section className="section games-section">
          {games.map((game) => (
            <Reveal key={game.slug}>
              <article className="game-feature">
                <a href={game.url} target="_blank" rel="noreferrer" className="game-cover" tabIndex={-1} aria-hidden>
                  <Image src={game.cover} alt="" width={1200} height={630} sizes="(max-width: 900px) 100vw, 60vw" />
                </a>
                <div className="game-copy">
                  <h2>{game.title}</h2>
                  <p>{game.description}</p>
                  <dl>
                    {game.facts.map(([value, label]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="game-links">
                    <a href={game.url} target="_blank" rel="noreferrer" className="game-play">
                      Play now
                    </a>
                    <a href={game.video} target="_blank" rel="noreferrer">
                      Watch how they learned
                    </a>
                  </p>
                  <p className="game-note">{game.controls}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </section>

        <section className="route-next">
          <p>More things I built</p>
          <Link href="/lab">
            Visit the Lab <span>↗</span>
          </Link>
        </section>
      </main>
    </>
  );
}
