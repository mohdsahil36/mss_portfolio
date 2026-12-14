"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { heroCtas, heroHeadline, heroLine, heroLinks, heroRecord } from "@/app/data/heroRevamp";

/*
 * Hero: Stage posture. The text on the left, the impact record on the right.
 * The record is a switcher over real entries from impact.ts: a reading set
 * large in the measured face, what changed, and how it was done.
 */

function ImpactRecord() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const entry = heroRecord[active];
  const m = entry.metric;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = heroRecord.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="record" aria-label="Impact record">
      <div className="record-head">
        <p className="record-title">Impact record</p>
        <p className="record-meta">Production work, 2022 to now</p>
      </div>

      <div role="tablist" aria-label="Area" className="record-tabs">
        {heroRecord.map((r, i) => (
          <button
            key={r.tab}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${id}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className="record-tab"
          >
            {r.tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="record-body">
        <div key={active} className="record-swap">
          <div className="record-reading">
            <p className="reading">{m.value}</p>
            <p className="record-label">{m.label}</p>
          </div>

          <p className="record-note">{m.note}</p>

          <ol className="record-trail">
            {m.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        </div>
      </div>

      <dl className="record-foot">
        <div>
          <dt>Change</dt>
          <dd className="measured">{m.delta}</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd className="measured">{m.period}</dd>
        </div>
        <div>
          <dt>Signal</dt>
          <dd className="measured">{m.marker}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function HeroRevamp() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-text">
          <h1 className="hero-head">{heroHeadline}</h1>
          <p className="hero-lead">{heroLine}</p>

          <div className="hero-actions">
            <a href={heroCtas.contact.href} className="btn btn--primary">
              {heroCtas.contact.label}
            </a>
            <a href={heroCtas.resume.href} target="_blank" rel="noreferrer" className="btn">
              {heroCtas.resume.label}
            </a>
          </div>

          <ul className="hero-links" aria-label="Elsewhere">
            {heroLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="text-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ImpactRecord />
      </div>
    </section>
  );
}
