import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photos, systems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Water treatment systems",
  description: "The systems Waters India installs: WTP, RO, DM (EDI), sand filters, FFTR, STP, ETP, sludge processing, rainwater harvesting, biogas and solar.",
};

const pictures = [photos.pair, photos.plant, photos.truck];

export default function Products() {
  return (
    <main>
      <section className="page-head field-blue">
        <div className="wrap">
          <h1>Water treatment systems</h1>
          <p>Eleven kinds of plant, from a softener on a roof to effluent treatment for a factory. Each is designed for its site.</p>
        </div>
      </section>
      {systems.map((g, i) => (
        <section className="group wrap" key={g.group}>
          <div className="group-head">
            <h2 data-r>{g.group}</h2>
            <div className="group-photo" data-r><Image src={pictures[i].src} alt={pictures[i].alt} fill sizes="(max-width: 900px) 100vw, 40vw" /></div>
          </div>
          <ul>
            {g.items.map((s) => (
              <li key={s.name} data-r>
                <h3>{s.name}{s.short && <span> {s.short}</span>}</h3>
                <p>{s.text}</p>
                {s.story && <Link className="link" href={`/blog/${s.story}`}>See a project</Link>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
