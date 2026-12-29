"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HELLO, PHONE_HREF } from "@/lib/site";

/* Phones only: call and WhatsApp within reach of the thumb. It steps aside wherever the
   page already offers the same thing: the first screen, the valve and the contact section. */
export default function QuickBar() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setShow(seen.size === 0);
    });
    document.querySelectorAll("main > section:first-of-type, #find, #contact, .footer").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return (
    <div className="quickbar" data-show={show || undefined} inert={show ? undefined : ("" as unknown as boolean)}>
      <a href={PHONE_HREF}>Call us</a>
      <a href={HELLO} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </div>
  );
}
