import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { stories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Water treatment projects by Waters India in Bangalore, Tumkur, Davangere and Madikeri.",
};

export default function Projects() {
  return (
    <main>
      <section className="page-head field-green">
        <div className="wrap">
          <h1>Our projects</h1>
          <p>Ten pieces of work, from a drinking water purifier in one home to effluent plants for industry.</p>
        </div>
      </section>
      <section className="stories wrap" aria-label="Projects">
        {stories.map((s) => (
          <Link key={s.slug} href={`/blog/${s.slug}`} className={`story field-${s.field}`} data-r>
            {s.photo && <div className="story-photo"><Image src={s.photo.src} alt="" style={{ objectPosition: s.photo.focus }} fill sizes="(max-width: 700px) 100vw, 50vw" /></div>}
            <div className="story-text">
              <h2>{s.title}</h2>
              <p>{s.lead}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
