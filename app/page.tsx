import Image from "next/image";
import Link from "next/link";
import ValvePicker from "@/components/site/ValvePicker";
import { clients, photos, places, systems } from "@/lib/content";
import { HELLO, SITE_URL } from "@/lib/site";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Waters India",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpeg`,
  contactPoint: { "@type": "ContactPoint", telephone: "+91-9740890400", contactType: "Customer Service" },
};

const gallery = [
  { photo: photos.skyline, caption: "The valve of a rooftop softener", area: "a" },
  { photo: photos.tall, caption: "Filter vessels and their control panel", area: "b" },
  { photo: photos.cabin, caption: "A plant cabin under its own roof", area: "c" },
  { photo: photos.pair, caption: "Two filters with multiport valves", area: "d" },
  { photo: photos.poolHills, caption: "A clear pool below the hills", area: "e" },
  { photo: photos.truck, caption: "Tanks loaded for the road", area: "f" },
  { photo: photos.drinking, caption: "Drinking water at the tap", area: "g" },
];

/* Give every logo about the same area, whatever its shape. */
const logoWidth = (w: number, h: number) => Math.round(Math.min(170, Math.sqrt(5600 * (w / h))));

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />

      <section className="hero field-blue">
        <div className="wrap">
          <h1 className="monument"><span>Waters</span> <span>India</span></h1>
          <div className="hero-row">
            <p>We design and install water treatment plants for homes, schools and factories in Bangalore and across Karnataka.</p>
            <div className="actions">
              <a className="btn" href={HELLO} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
              <a className="link" href="#find">Find your system</a>
            </div>
          </div>
        </div>
        <div className="hero-photos">
          {[photos.trio, photos.greenShade, photos.red].map((p) => (
            <div key={p.src}><Image src={p.src} alt={p.alt} fill priority sizes="34vw" /></div>
          ))}
        </div>
      </section>

      <ValvePicker />

      <section className="systems" aria-labelledby="systems-title">
        <div className="wrap">
          <h2 id="systems-title" data-r>What we install</h2>
          <div className="systems-grid">
            {systems.map((g) => (
              <div key={g.group} data-r>
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.name}>
                      <strong>{s.name}{s.short && ` (${s.short.replace(/[()]/g, "")})`}</strong>
                      <span>{s.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <figure data-r>
              <Image src={photos.greenNew.src} alt={photos.greenNew.alt} width={493} height={570} sizes="(max-width: 900px) 100vw, 25vw" />
              <figcaption>Filter vessels on a new plinth</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="places field-green" aria-labelledby="places-title">
        <div className="wrap">
          <h2 id="places-title" data-r>Where we have worked</h2>
          <ul>
            {places.map((p) => (
              <li key={p.place} data-r>
                <h3>{p.place}</h3>
                <div>
                  {p.links.map((l) => <Link key={l.story} href={`/blog/${l.story}`}>{l.text}</Link>)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="gallery wrap" aria-labelledby="gallery-title">
        <h2 id="gallery-title" data-r>From our sites</h2>
        <div className="gallery-grid">
          {gallery.map(({ photo, caption, area }) => (
            <figure key={photo.src} style={{ gridArea: area }} data-r>
              <div><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 60vw" /></div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="clients" aria-labelledby="clients-title">
        <div className="wrap">
          <div>
            <h2 id="clients-title" data-r>Who we have worked for</h2>
            <p data-r>Our clients also include ITC, Sobha and Axis Bank.</p>
          </div>
          <ul>
            {clients.map((c) => (
              <li key={c.file} data-r>
                <Image src={`/clients/${c.file}.png`} alt={c.name} width={logoWidth(c.w, c.h)} height={Math.round((logoWidth(c.w, c.h) * c.h) / c.w)} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
