"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        const y = window.scrollY;
        bgRef.current.style.transform = `translateY(${y * 0.35}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "100svh", backgroundColor: "#14110F" }}
    >
      {/* Parallax background */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 60%, #1e1712 0%, #14110F 55%, #0a0806 100%)",
        }}
      />

      {/* Ambient glow — city-lights feel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 30% at 50% 80%, rgba(201,168,106,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Horizontal rules */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ top: "12%", borderTop: "1px solid rgba(201,168,106,0.08)" }}
      />
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ bottom: "12%", borderTop: "1px solid rgba(201,168,106,0.08)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p
          className="animate-fade-in mb-8 tracking-widest uppercase"
          style={{
            color: "#C9A86A",
            fontSize: "0.7rem",
            letterSpacing: "0.35em",
          }}
        >
          Las Vegas · Luxury Concierge
        </p>

        <h1
          className="font-display animate-fade-in-delay-1"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            lineHeight: 0.92,
            fontWeight: 300,
            color: "#F5F1E8",
            letterSpacing: "-0.01em",
          }}
        >
          The good kind
          <br />
          <em style={{ fontStyle: "italic", color: "#C9A86A" }}>of trouble.</em>
        </h1>

        <p
          className="animate-fade-in-delay-2 mx-auto mt-8"
          style={{
            maxWidth: "520px",
            color: "#A89F92",
            fontSize: "0.95rem",
            lineHeight: 1.75,
          }}
        >
          Las Vegas is yours for the weekend — don&apos;t waste a minute of it.
          The table that was full, the room with the view, the car out front,
          and a crew that always finds its way home. You bring the reason to
          celebrate. We handle the rest.
        </p>

        <div className="animate-fade-in-delay-3 mt-12">
          <a href="#inquire" className="btn-primary">
            Request access
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "#7d766c" }}
      >
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, transparent, #C9A86A)",
          }}
        />
      </div>
    </section>
  );
}
