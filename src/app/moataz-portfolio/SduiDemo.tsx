"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { apps, moataz, type AppId } from "@/lib/moataz";

/* The hero of /moataz-portfolio: a small, working model of Server-Driven UI.
   The JSON on the left is the only input to the phone on the right, so every control
   changes the JSON and the phone follows. It is a browser demo of the idea, not Vodafone code. */

type Tint = "pine" | "tide" | "plum";

type Block =
  | { id: string; type: "profile"; name: string; role: string }
  | { id: string; type: "stats"; items: string[] }
  | { id: string; type: "note"; text: string }
  | { id: string; type: "apps"; layout: "list" | "grid"; ids: AppId[] }
  | { id: string; type: "chips"; title: string; items: string[] }
  | { id: string; type: "button"; label: string; action: "email" };

type Screen = { title: string; tint: Tint; blocks: Block[] };
type ScreenId = "profile" | "apps" | "toolbox";

const TINTS: Record<Tint, string> = { pine: "#17624a", tide: "#1466b8", plum: "#6b3fd4" };
const TINT_ORDER: Tint[] = ["pine", "tide", "plum"];
const SCREEN_IDS: ScreenId[] = ["profile", "apps", "toolbox"];

const INITIAL: Record<ScreenId, Screen> = {
  profile: {
    title: "Moataz",
    tint: "pine",
    blocks: [
      { id: "who", type: "profile", name: "Moataz Akram", role: "Senior iOS Engineer" },
      {
        id: "facts",
        type: "stats",
        items: ["5+ years on iOS", "4 apps live", "80%+ test coverage"],
      },
      { id: "now", type: "note", text: "Leads the iOS squad on NEO" },
      { id: "cta", type: "button", label: "Email Moataz", action: "email" },
    ],
  },
  apps: {
    title: "Shipped",
    tint: "pine",
    blocks: [
      { id: "live", type: "apps", layout: "list", ids: ["neo", "my-vodafone-uk", "mi-vodafone", "ana-vodafone"] },
      { id: "sdui", type: "note", text: "Server-Driven UI, Vodafone UK" },
    ],
  },
  toolbox: {
    title: "Toolbox",
    tint: "pine",
    blocks: [
      { id: "build", type: "chips", title: "Build", items: ["Swift", "SwiftUI", "UIKit"] },
      { id: "prove", type: "chips", title: "Prove", items: ["XCTest", "XCUITest", "SonarQube"] },
      { id: "ship", type: "chips", title: "Ship", items: ["Jenkins", "GitLab", "App Store"] },
    ],
  },
};

/* ---------- JSON printing: short arrays and flat objects stay on one line ---------- */

const isFlat = (v: unknown) =>
  v === null || typeof v !== "object" || (!Array.isArray(v) && Object.values(v as object).every((x) => x === null || typeof x !== "object"));

function print(v: unknown, depth = 0, inline = false): string {
  const pad = "  ".repeat(depth + 1);
  const end = "  ".repeat(depth);
  if (Array.isArray(v)) {
    const flat = `[${v.map((x) => JSON.stringify(x)).join(", ")}]`;
    if (v.every((x) => x === null || typeof x !== "object") && flat.length <= 40) return flat;
    return `[\n${v.map((x) => pad + print(x, depth + 1, isFlat(x) && depth > 1)).join(",\n")}\n${end}]`;
  }
  if (v && typeof v === "object") {
    const entries = Object.entries(v);
    if (inline) return `{ ${entries.map(([k, x]) => `"${k}": ${JSON.stringify(x)}`).join(", ")} }`;
    return `{\n${entries.map(([k, x]) => `${pad}"${k}": ${print(x, depth + 1)}`).join(",\n")}\n${end}}`;
  }
  return JSON.stringify(v);
}

const TOKEN = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)|([{}[\],])/g;

function highlight(source: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of source.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(source.slice(last, at));
    if (m[1] && m[2]) {
      out.push(<span key={n++} className="mz-j-key">{m[1]}</span>, m[2]);
    } else if (m[1]) {
      out.push(<span key={n++} className="mz-j-str">{m[1]}</span>);
    } else if (m[3]) {
      out.push(<span key={n++} className="mz-j-num">{m[3]}</span>);
    } else {
      out.push(<span key={n++} className="mz-j-punc">{m[4]}</span>);
    }
    last = at + m[0].length;
  }
  if (last < source.length) out.push(source.slice(last));
  return out;
}

/* ---------- the "native" components the payload can ask for ---------- */

const appById = Object.fromEntries(apps.map((a) => [a.id, a]));

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "profile":
      return (
        <div className="mz-p-profile">
          <Image src="/moataz/moataz-akram.jpg" alt="" width={52} height={52} className="mz-p-avatar" />
          <div>
            <div className="mz-p-name">{block.name}</div>
            <div className="mz-p-role">{block.role}</div>
          </div>
        </div>
      );
    case "stats":
      return (
        <div className="mz-p-stats">
          {block.items.map((s) => {
            const cut = s.indexOf(" ");
            return (
              <div key={s}>
                <div className="mz-p-stat-value">{s.slice(0, cut)}</div>
                <div className="mz-p-stat-label">{s.slice(cut + 1)}</div>
              </div>
            );
          })}
        </div>
      );
    case "note":
      return <div className="mz-p-note">{block.text}</div>;
    case "apps":
      return (
        <div className={block.layout === "grid" ? "mz-p-apps mz-p-apps-grid" : "mz-p-apps"}>
          {block.ids.map((id) => {
            const app = appById[id];
            return (
              <a key={id} href={app.store} target="_blank" rel="noopener noreferrer" className="mz-p-app" aria-label={`${app.name}, ${app.owner}, on the App Store`}>
                <Image src={app.icon} alt="" width={44} height={44} className="mz-p-app-icon" />
                <span className="mz-p-app-text">
                  <span className="mz-p-app-name">{app.name}</span>
                  <span className="mz-p-app-owner">{app.owner}</span>
                </span>
              </a>
            );
          })}
        </div>
      );
    case "chips":
      return (
        <div className="mz-p-chips">
          <div className="mz-p-chips-title">{block.title}</div>
          <div className="mz-p-chips-row">
            {block.items.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      );
    case "button":
      return (
        <a className="mz-p-button" href={`mailto:${moataz.email}`}>
          {block.label}
        </a>
      );
  }
}

export default function SduiDemo() {
  const [screens, setScreens] = useState(INITIAL);
  const [active, setActive] = useState<ScreenId>("profile");
  const screen = screens[active];
  const appsBlock = screen.blocks.find((b) => b.type === "apps");
  const changed = screens[active] !== INITIAL[active];

  const update = (fn: (s: Screen) => Screen) => setScreens((all) => ({ ...all, [active]: fn(all[active]) }));

  const reorder = () => update((s) => ({ ...s, blocks: [s.blocks[s.blocks.length - 1], ...s.blocks.slice(0, -1)] }));
  const retint = () => update((s) => ({ ...s, tint: TINT_ORDER[(TINT_ORDER.indexOf(s.tint) + 1) % TINT_ORDER.length] }));
  const relayout = () =>
    update((s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.type === "apps" ? { ...b, layout: b.layout === "list" ? "grid" : "list" } : b)),
    }));
  const reset = () => setScreens((all) => ({ ...all, [active]: INITIAL[active] }));

  return (
    <MotionConfig reducedMotion="user">
      <div className="mz-demo">
        <div className="mz-demo-bar">
          <span className="mz-demo-bar-label">Play the server</span>
          <div className="mz-seg" role="group" aria-label="Which screen the server sends">
            {SCREEN_IDS.map((id) => (
              <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>
                {id}.json
              </button>
            ))}
          </div>
          <div className="mz-demo-actions" role="group" aria-label="Change the JSON">
            <button type="button" onClick={reorder}>Reorder blocks</button>
            <button type="button" onClick={retint}>Change tint</button>
            {appsBlock && (
              <button type="button" onClick={relayout}>
                {appsBlock.type === "apps" && appsBlock.layout === "list" ? "Send a grid" : "Send a list"}
              </button>
            )}
            <button type="button" onClick={reset} disabled={!changed} className="mz-demo-reset">
              Reset
            </button>
          </div>
        </div>

        <div className="mz-demo-stage">
          <div className="mz-json">
            <div className="mz-json-head">
              <span>
                <b>GET</b> /screens/{active}.json
              </span>
              <span className="mz-json-ok">200</span>
            </div>
            <pre tabIndex={0} aria-label={`The JSON the server sends for the ${active} screen`}>
              <code>{highlight(print(screen))}</code>
            </pre>
          </div>

          <div className="mz-phone" style={{ "--tint": TINTS[screen.tint] } as CSSProperties} aria-label="What the app draws from that JSON">
            <div className="mz-phone-island" aria-hidden="true" />
            <div className="mz-phone-status" aria-hidden="true">
              <span>9:41</span>
              <span className="mz-phone-battery" />
            </div>
            <div className="mz-phone-screen" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.h3
                  key={active}
                  className="mz-phone-title"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {screen.title}
                </motion.h3>
              </AnimatePresence>
              <AnimatePresence mode="popLayout" initial={false}>
                {screen.blocks.map((block) => (
                  <motion.div
                    key={`${active}-${block.id}`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 420, damping: 36, opacity: { duration: 0.2 } }}
                  >
                    <BlockView block={block} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="mz-phone-home" aria-hidden="true" />
          </div>
        </div>

        <p className="mz-demo-caption">
          The phone is drawn only from the JSON beside it. Change the JSON and the screen changes, with no new build.
          That is Server-Driven UI, which I implemented for My Vodafone UK. This is a small browser demo of the idea,
          not Vodafone code.
        </p>
      </div>
    </MotionConfig>
  );
}
