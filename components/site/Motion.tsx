"use client";
import { useEffect } from "react";

/* Marks [data-r] elements as they enter. The mark is an attribute, not a class: React
   rewrites className when a component's state changes and would wipe a class added here.
   The hidden state only exists under html.js, which the inline script in the layout
   sets, so nothing is lost without JavaScript. */
export default function Motion() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -6% 0px" }
    );
    const watch = () => document.querySelectorAll("[data-r]:not([data-in])").forEach((el) => io.observe(el));
    watch();
    /* Pages change without a reload, so pick up elements that arrive later. */
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
