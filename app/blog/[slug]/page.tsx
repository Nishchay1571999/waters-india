import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStory, stories } from "@/lib/content";
import { whatsapp } from "@/lib/site";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => stories.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const s = getStory(params.slug);
  return s ? { title: s.title, description: s.lead } : {};
}

export default function StoryPage({ params }: Props) {
  const s = getStory(params.slug);
  if (!s) notFound();
  const next = stories[(stories.indexOf(s) + 1) % stories.length];
  return (
    <main>
      <section className={`page-head field-${s.field}`}>
        <div className="wrap">
          <h1>{s.title}</h1>
          <p>{s.lead}</p>
        </div>
      </section>
      <article className={`article wrap${s.photo ? "" : " article-plain"}`}>
        {s.photo && (
          <figure data-r>
            <Image src={s.photo.src} alt={s.photo.alt} width={s.photo.w} height={s.photo.h} sizes="(max-width: 900px) 100vw, 45vw" />
            <figcaption>{s.caption}</figcaption>
          </figure>
        )}
        <div className="article-text">
          <h2 data-r>The project</h2>
          <p data-r>{s.project}</p>
          <h2 data-r>{s.whatTitle}</h2>
          <p data-r>{s.what}</p>
        </div>
        <div className="article-points">
          <h2 data-r>What it changes</h2>
          <dl>
            {s.points.map(([t, d]) => <div key={t} data-r><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
          <div className="actions" data-r>
            <a className="btn" href={whatsapp(`Hello Waters India, I read about "${s.title}". I would like to know more.`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
            <Link className="link" href={`/blog/${next.slug}`}>Next: {next.title}</Link>
          </div>
        </div>
      </article>
    </main>
  );
}
