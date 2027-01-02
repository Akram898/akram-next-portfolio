import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { games } from "@/lib/games";
import { site } from "@/lib/site";

const title = "Free Browser Games | Smarter Than a Mummy and Sunskip";
const description = "Race AI mummies through a pyramid or pilot a speedboat through golden rings. Choose a sprint or a longer run on your phone or computer. No account required.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/games" },
  openGraph: { title, description, url: "/games", images: [games[0].cover] },
};

export default function GamesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: games.map((game, index) => ({
            "@type": "ListItem", position: index + 1,
            item: {
              "@type": "VideoGame", name: game.title, description: game.description,
              url: `${site.url}/games#${game.slug}`, image: site.url + game.cover,
              gamePlatform: "Web browser", isAccessibleForFree: true,
              author: { "@id": `${site.url}/#person` },
            },
          })),
        }).replace(/</g, "\\u003c") }} />
        <section className="page-hero lab-page-hero games-page-hero">
          <p className="eyebrow">Browser games / Free to play</p>
          <h1>Pick your <span>race.</span></h1>
          <p>Choose a sprint or a longer race. Beat your best on this device.</p>
          <nav className="game-nav" aria-label="Choose a game">
            <a href="#mummy">01 / Mummy</a>
            <a href="#sunskip">02 / Sunskip</a>
            <a href="#cairo">03 / Cairo</a>
          </nav>
        </section>

        <section className="section games-section" aria-label="Racing games">
          {games.map((game, index) => (
            <article id={game.slug} key={game.slug} className="game-feature">
              <a href={game.short.href} className="game-cover" tabIndex={-1} aria-hidden>
                <Image src={game.cover} alt="" width={game.width} height={game.height}
                  preload={index === 0} sizes="(max-width: 900px) 94vw, (max-width: 1440px) 52vw, 740px" />
              </a>
              <div className="game-copy">
                <h2>{game.title}</h2>
                <p>{game.description}</p>
                <div className="game-links">
                  <a className="game-play" href={game.short.href}>{game.short.label} →</a>
                  <a className="game-play game-long" href={game.long.href}>{game.long.label} →</a>
                </div>
                <p className="game-note">{game.controls}</p>
                <a className="game-more" href={game.more.href}>{game.more.label} ↗</a>
              </div>
            </article>
          ))}
          <aside id="cairo" className="game-extras">
            <div>
              <h2>Tuk-Tuk Rush</h2>
              <p>Dodge traffic and collect koshary on the streets of Cairo.</p>
              <a href="/astra-games/rush.html#en">Play in English ↗</a>
              <a href="/astra-games/rush.html#ar" lang="ar" dir="rtl">العب بالعربي ↖</a>
            </div>
            <div>
              <h2>Tiny Cairo</h2>
              <p>Drag the sun down to light up the city, then switch to the driver’s view.</p>
              <a href="/astra-games/tiny.html">Explore the city ↗</a>
            </div>
          </aside>
        </section>

        <section className="route-next">
          <p>More things I built</p>
          <Link href="/lab">Visit the Lab <span aria-hidden>↗</span></Link>
        </section>
      </main>
    </>
  );
}
