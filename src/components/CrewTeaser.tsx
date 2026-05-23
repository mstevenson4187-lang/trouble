import WaitlistForm from "./WaitlistForm";
import Reveal from "./Reveal";

const features = [
  "Link your group before the night starts",
  "Live map — opt-in, time-boxed, no surprises",
  "One-tap ride home with your hotel pre-loaded",
  "End-of-night headcount and arrival confirmation",
  "A phone that knows who to call if someone gets turned around",
];

export default function CrewTeaser() {
  return (
    <section
      className="relative py-32 px-6"
      style={{ backgroundColor: "#1C1916" }}
      id="crew"
    >
      {/* Decorative top edge */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: "1px", background: "linear-gradient(to right, transparent, #C9A86A22, transparent)" }}
      />

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <Reveal>
              <span
                style={{
                  display: "inline-block",
                  border: "1px solid #C9A86A44",
                  color: "#C9A86A",
                  fontSize: "0.65rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  padding: "0.3rem 0.8rem",
                  marginBottom: "2rem",
                }}
              >
                Coming soon
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h2
                className="font-display mb-6"
                style={{
                  fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                  color: "#F5F1E8",
                }}
              >
                Get into trouble.
                <br />
                <em style={{ fontStyle: "italic", color: "#C9A86A" }}>
                  Get home from it.
                </em>
              </h2>
            </Reveal>

            <Reveal delay={160}>
              <p style={{ color: "#A89F92", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: "2rem" }}>
                The Crew is a safety-first app for your group. Check in, stay
                connected, and make sure everyone finds their way home — without
                killing the vibe.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <ul className="space-y-3 mb-10">
                {features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3"
                    style={{ color: "#7d766c", fontSize: "0.85rem" }}
                  >
                    <span style={{ color: "#C9A86A", marginTop: "0.15rem" }}>—</span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right — waitlist form */}
          <Reveal delay={100}>
            <div
              className="p-8"
              style={{
                border: "1px solid #2a2420",
                backgroundColor: "#14110F",
              }}
            >
              <p
                className="font-display mb-2"
                style={{ fontSize: "1.5rem", fontWeight: 300, color: "#F5F1E8" }}
              >
                Join the waitlist
              </p>
              <p style={{ color: "#7d766c", fontSize: "0.8rem", marginBottom: "2rem" }}>
                Be first when The Crew launches. No spam, no noise.
              </p>
              <WaitlistForm />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Decorative bottom edge */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: "1px", background: "linear-gradient(to right, transparent, #C9A86A22, transparent)" }}
      />
    </section>
  );
}
