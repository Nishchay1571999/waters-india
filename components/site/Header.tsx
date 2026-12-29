import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.jpeg";
import { PHONE, PHONE_HREF } from "@/lib/site";

export default function Header() {
  return (
    <header className="header wrap">
      <Link href="/" className="header-logo" aria-label="Waters India, home">
        <Image src={logo} alt="" width={48} height={52} priority />
      </Link>
      <nav aria-label="Main">
        <Link href="/products">Systems</Link>
        <Link href="/blogs">Projects</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <a className="header-phone" href={PHONE_HREF}>{PHONE}</a>
    </header>
  );
}
