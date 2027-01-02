import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { getAllGuides } from "@/lib/guides";
import GuideLibrary from "./GuideLibrary";

const title = "AI Guides, Prompts and Model Tests | Ahmed Akram";
const description = "Compare AI video models, copy prompts and build your own AI game. Explore Ahmed Akram’s experiments, costs and results in English and Arabic.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/guides" },
  openGraph: { title, description, url: "/guides", images: ["/guides/ai-ads-whale.jpg"] },
};

export default function GuidesPage() {
  // Keep the full Markdown output on the server, including for search.
  const guides = getAllGuides().map(({ html, ...meta }) => meta);
  const featured = guides.find(g => g.slug === "ai-ads-every-prompt");

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="page-hero guides-page-hero">
          <div>
            <p className="eyebrow">Guides / Working notes</p>
            <h1>AI guides.<br /><span>Real tests.</span></h1>
            <p className="guide-intro">Try my prompts for AI videos and games. Compare the models, the results and what each experiment cost.</p>
          </div>
          {featured && (
            <Link href={`/guides/${featured.slug}`} className="guide-spotlight" prefetch={false}>
              <Image src="/guides/ai-ads-whale.jpg" alt="A whale leaps over a sailboat on the Nile" fill preload sizes="(max-width: 760px) 94vw, (max-width: 1440px) 43vw, 610px" />
              <span>Behind the shot <b>Six films, every prompt ↗</b></span>
            </Link>
          )}
        </section>
        <GuideLibrary guides={guides} />
        <section className="route-next">
          <p>Try the experiments</p>
          <Link href="/games">Play the games <span aria-hidden>↗</span></Link>
        </section>
      </main>
    </>
  );
}
