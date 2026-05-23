"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(20,17,15,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid #2a2420" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <span
          className="font-display text-xl tracking-widest uppercase"
          style={{ color: "#C9A86A", letterSpacing: "0.3em" }}
        >
          Trouble
        </span>

        <a href="#inquire" className="btn-primary text-xs" style={{ padding: "0.625rem 1.75rem" }}>
          Request access
        </a>
      </div>
    </nav>
  );
}
