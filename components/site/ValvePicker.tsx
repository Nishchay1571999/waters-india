"use client";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { problems } from "@/lib/content";
import { whatsapp } from "@/lib/site";
import Valve from "./Valve";

/* Wide screens: the handle aims at the six rows beside the valve.
   Phones: the valve is a full dial with a stop every 60 degrees, the first one at the top. */
const AIM = [-41, -28, -10, 10, 28, 41];
const stop = (i: number) => i * 60 - 90;
const isDial = () => window.matchMedia("(max-width: 900px)").matches;
/* The shortest way round from one angle to another, between -180 and 180. */
const shortest = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;

const count = problems.length;

export default function ValvePicker() {
  const [i, setI] = useState(0);
  const [turn, setTurn] = useState(stop(0));
  const [held, setHeld] = useState<number | null>(null);
  const drag = useRef({ on: false, moved: false, x: 0, y: 0 });
  const swipe = useRef<number | null>(null);
  const p = problems[i];

  const select = (n: number) => {
    if (n === i) return;
    setI(n);
    setTurn((t) => t + shortest(t, stop(n)));
  };
  const step = (by: number) => select((i + by + count) % count);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { on: true, moved: false, x: e.clientX, y: e.clientY };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.on) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
    d.moved = true;
    const box = e.currentTarget.getBoundingClientRect();
    const angle = (Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180) / Math.PI;
    const dial = isDial();
    const stops = problems.map((_, n) => (dial ? stop(n) : AIM[n]));
    const at = dial ? angle : Math.max(-48, Math.min(48, angle));
    setHeld(at);
    const nearest = stops.reduce((best, s, n) => (Math.abs(shortest(s, at)) < Math.abs(shortest(stops[best], at)) ? n : best), 0);
    if (nearest !== i) {
      setI(nearest);
      navigator.vibrate?.(8);
    }
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (d.moved && held !== null) setTurn(held + shortest(held, stop(i)));
    else if (e.type === "pointerup") step(1);
    setHeld(null);
  };

  const angles = {
    "--aim": `${held ?? AIM[i]}deg`,
    "--turn": `${held ?? turn}deg`,
  } as CSSProperties;

  return (
    <section className="picker wrap" id="find" aria-labelledby="find-title">
      <div className="picker-ask">
        <div className="picker-head">
          <h2 id="find-title" data-r>What is wrong with your water?</h2>
          <p data-r>Turn the valve or tap your problem.</p>
        </div>
        <fieldset className="picker-dial">
          <legend className="sr-only">Your water problem</legend>
          <div
            className="picker-valve"
            data-held={held !== null || undefined}
            style={angles}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <Valve />
          </div>
          <div className="picker-options">
            {problems.map((o, n) => (
              <label key={o.label}>
                <input type="radio" name="problem" className="sr-only" checked={n === i} onChange={() => select(n)} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className={`picker-answer field-${p.field}`}>
        <div
          className="picker-photo"
          onPointerDown={(e) => { swipe.current = e.clientX; }}
          onPointerUp={(e) => {
            const from = swipe.current;
            swipe.current = null;
            if (from !== null && Math.abs(e.clientX - from) > 36) step(e.clientX < from ? 1 : -1);
          }}
          onPointerCancel={() => { swipe.current = null; }}
        >
          {/* All six stay mounted, so a change never waits for a download. */}
          {problems.map((o, n) => (
            <Image
              key={o.label}
              src={o.photo.src}
              alt={n === i ? o.photo.alt : ""}
              aria-hidden={n !== i}
              data-on={n === i || undefined}
              draggable={false}
              style={{ objectPosition: o.photo.focus }}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          ))}
        </div>
        <div className="picker-text" aria-live="polite">
          <h3>{p.answer}</h3>
          <div>
            <p>{p.text}</p>
            <div className="actions">
              <a className="btn" href={whatsapp(p.message)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
              {p.story && <Link className="link" href={`/blog/${p.story}`}>See a project</Link>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
