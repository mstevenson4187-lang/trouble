import Reveal from "./Reveal";

const perks = [
  "A dedicated concierge who answers at 2am",
  "Standing access at rooms that don't take reservations",
  "Arrangements we don't put on a website",
  "The kind of help that happens before you think to ask",
];

export default function TroubleBlack() {
  return (
    <section
      className="relative py-36 px-6 overflow-hidden"
      style={{ backgroundColor: "#0D0B09" }}
      id="black"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,106,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <Reveal>
          <span
            style={{
              display: "inline-block",
              color: "#C9A86A",
              fontSize: "0.65rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              marginBottom: "3rem",
            }}
          >
            Trouble Black
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2
            className="font-display mb-8"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontWeight: 300,
              lineHeight: 1.15,
              color: "#F5F1E8",
            }}
          >
            For the ones who don&apos;t visit Vegas.{" "}
            <em style={{ fontStyle: "italic", color: "#C9A86A" }}>
              They run it.
            </em>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <ul className="mb-12 space-y-3 text-left inline-block">
            {perks.map((p, i) => (
              <li
                key={i}
                className="flex items-start gap-3"
                style={{ color: "#7d766c", fontSize: "0.85rem" }}
              >
                <span style={{ color: "#C9A86A44", marginTop: "0.2rem" }}>◆</span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={240}>
          <p
            style={{
              color: "#A89F92",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              marginBottom: "2.5rem",
            }}
          >
            By invitation only.
          </p>
          <a href="#inquire" className="btn-primary">
            Inquire about Black
          </a>
        </Reveal>
      </div>
    </section>
  );
}
