import Reveal from "./Reveal";

const services = [
  {
    name: "Nightlife",
    tagline: "The table was never the problem. The line was.",
    body: "Skip the velvet rope. We know the door.",
    cta: "Get me in",
    num: "01",
  },
  {
    name: "Dining",
    tagline: "“Fully booked” is a suggestion.",
    body: "The city’s most sought-after tables, held for you.",
    cta: "Book the table",
    num: "02",
  },
  {
    name: "Stays",
    tagline: "Check in above the city.",
    body: "Penthouses and suites that reward a discerning eye.",
    cta: "Find my suite",
    num: "03",
  },
  {
    name: "Transport",
    tagline: "Arrive like it was the plan all along.",
    body: "From the jet bridge to the strip, on your schedule.",
    cta: "Arrange the car",
    num: "04",
  },
  {
    name: "Shopping & Style",
    tagline: "Dressed for whatever you’re about to do.",
    body: "Private access, personal shoppers, same-day alterations.",
    cta: "Set it up",
    num: "05",
  },
  {
    name: "Shows & Events",
    tagline: "The seats that were “sold out.”",
    body: "Front row at the residency, ringside at the fight.",
    cta: "Get the tickets",
    num: "06",
  },
  {
    name: "Bespoke",
    tagline: "If you can picture it, ask.",
    body: "Rooftop dinners, sunrise proposals, midnight whims. Name it.",
    cta: "Make the request",
    num: "07",
  },
];

export default function Services() {
  return (
    <section
      className="py-24 px-6"
      style={{ backgroundColor: "#14110F" }}
      id="services"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <Reveal>
          <div className="flex items-center gap-4 mb-20">
            <span className="rule-gold" style={{ width: "2rem" }} />
            <span
              style={{
                color: "#7d766c",
                fontSize: "0.7rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
              }}
            >
              What we arrange
            </span>
          </div>
        </Reveal>

        <div className="space-y-0">
          {services.map((svc, i) => (
            <Reveal key={svc.num} delay={i * 60}>
              <div
                className="group grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 py-10 border-t cursor-default"
                style={{ borderColor: "#1C1916" }}
              >
                {/* Left — content */}
                <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
                  {/* Number */}
                  <span
                    className="font-display select-none shrink-0"
                    style={{
                      fontSize: "1rem",
                      color: "#2a2420",
                      letterSpacing: "0.1em",
                      paddingTop: "0.2rem",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {svc.num}
                  </span>

                  {/* Text */}
                  <div>
                    <h3
                      className="font-display mb-2 group-hover:text-accent transition-colors duration-300"
                      style={{
                        fontSize: "clamp(1.5rem, 3vw, 2rem)",
                        fontWeight: 400,
                        color: "#F5F1E8",
                        lineHeight: 1.1,
                      }}
                    >
                      {svc.name}
                    </h3>
                    <p
                      className="font-display mb-3"
                      style={{
                        fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
                        color: "#C9A86A",
                        fontStyle: "italic",
                        fontWeight: 300,
                      }}
                    >
                      {svc.tagline}
                    </p>
                    <p style={{ color: "#7d766c", fontSize: "0.85rem" }}>
                      {svc.body}
                    </p>
                  </div>
                </div>

                {/* Right — CTA */}
                <div className="flex items-center md:justify-end">
                  <a
                    href="#inquire"
                    className="accent-link opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {svc.cta} →
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
