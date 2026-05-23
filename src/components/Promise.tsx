import Reveal from "./Reveal";

export default function Promise() {
  return (
    <section
      className="relative py-32 px-6"
      style={{ backgroundColor: "#14110F" }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <span className="rule-gold mx-auto mb-10" />
        </Reveal>

        <Reveal delay={100}>
          <p
            className="font-display"
            style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
              fontWeight: 300,
              lineHeight: 1.45,
              color: "#F5F1E8",
              fontStyle: "italic",
            }}
          >
            &ldquo;Anyone can book a trip. We make the weekend you&apos;ll be
            telling stories about for years.&rdquo;
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p
            className="mt-8 mx-auto"
            style={{
              maxWidth: "500px",
              color: "#A89F92",
              fontSize: "0.9rem",
              lineHeight: 1.8,
            }}
          >
            Trouble is your name at the door, your reservation that was &ldquo;fully
            booked,&rdquo; your car when you want it, and your people accounted for at
            the end of the night.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
