import Link from "next/link";
import { EMAIL, HELLO, INSTAGRAM, MAP_HREF, PHONE, PHONE_HREF } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <section className="contact field-oxide" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <h2 id="contact-title" data-r>One call for all of it</h2>
          <ul>
            <li data-r><a href={PHONE_HREF}><strong>{PHONE}</strong><span>Call us</span></a></li>
            <li data-r><a href={HELLO} target="_blank" rel="noopener noreferrer"><strong>WhatsApp</strong><span>Send a photo of your water or your site</span></a></li>
            <li data-r><a href={`mailto:${EMAIL}`}><strong className="contact-mail">{EMAIL}</strong><span>Email us</span></a></li>
            <li data-r><a href={MAP_HREF} target="_blank" rel="noopener noreferrer"><strong>Hosapalya, Bangalore</strong><span>S8, Ground Floor, 7th Main Road, Muneshwara Nagar</span></a></li>
          </ul>
        </div>
      </section>
      <footer className="footer field-blue">
        <div className="wrap">
          <div className="footer-top">
            <p>Pure water should be a necessity.</p>
            <nav aria-label="Footer">
              <Link href="/products">Systems</Link>
              <Link href="/blogs">Projects</Link>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
            </nav>
            <p>© {new Date().getFullYear()} Waters India</p>
          </div>
          <p className="monument" aria-hidden="true"><span>Waters</span> <span>India</span></p>
        </div>
      </footer>
    </>
  );
}
