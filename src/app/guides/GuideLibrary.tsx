"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { GuideMeta } from "@/lib/guides";

export default function GuideLibrary({ guides }: { guides: GuideMeta[] }) {
  const [query, setQuery] = useState("");
  const [arabic, setArabic] = useState(false);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = guides.filter(g => {
    if (arabic && !g.bilingual) return false;
    const text = [g.title, g.summary, g.keyword, ...g.tags].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });

  return (
    <section className="section guides-index" aria-labelledby="library-heading">
      <div className="guide-tools">
        <h2 id="library-heading" aria-live="polite">{matches.length} {matches.length === 1 ? "guide" : "guides"}</h2>
        <input type="search" placeholder="Search guides" aria-label="Search guides"
          value={query} onChange={event => setQuery(event.target.value)} />
        <button type="button" lang="ar" dir="rtl" aria-pressed={arabic} onClick={() => setArabic(!arabic)}>بالعربي</button>
      </div>
      {!matches.length && (
        <p className="guide-empty">No matching guides. <button onClick={() => { setQuery(""); setArabic(false); }}>Clear filters</button></p>
      )}
      <div className="guide-grid">
        {matches.map(guide => (
          <Link key={guide.slug} prefetch={false}
            href={`/guides/${guide.slug}${arabic ? "#arabic" : ""}`}
            className={`guide-card lab-card-${guide.tone}`}>
            {guide.cover && (
              <div className="guide-cover">
                <Image src={guide.cover} alt="" fill sizes="(max-width: 720px) 92vw, (max-width: 1080px) 46vw, 440px" />
              </div>
            )}
            <header className="guide-card-head">
              <span className="guide-card-kw">{guide.keyword}</span>
              <span>{guide.bilingual && <><bdi lang="ar">عربي</bdi> · </>}{guide.readingMinutes} min read</span>
            </header>
            <h3>{guide.title.replace(/ \((English \+ العربي|العربي \+ English)\)$/, "")}</h3>
            <p>{guide.summary}</p>
            <footer className="guide-card-foot">
              <time dateTime={guide.publishedAt}>{guide.publishedAt}</time>
              <strong>{arabic ? <span lang="ar">اقرأ بالعربي</span> : "Read guide"} ↗</strong>
            </footer>
          </Link>
        ))}
      </div>
    </section>
  );
}
