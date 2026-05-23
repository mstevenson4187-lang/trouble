export default function Footer() {
  return (
    <footer
      className="px-6 py-16"
      style={{ backgroundColor: "#0D0B09", borderTop: "1px solid #1a1714" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          {/* Wordmark */}
          <span
            className="font-display"
            style={{
              fontSize: "1.5rem",
              color: "#C9A86A",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            Trouble
          </span>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
            {[
              { label: "Services", href: "#services" },
              { label: "The Crew", href: "#crew" },
              { label: "Trouble Black", href: "#black" },
              { label: "Request access", href: "#inquire" },
            ].map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="footer-nav-link"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", backgroundColor: "#1a1714", marginBottom: "2rem" }} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <p style={{ color: "#3a342e", fontSize: "0.75rem" }}>
            Trouble Concierge · Las Vegas, NV
          </p>

          <p
            style={{
              color: "#3a342e",
              fontSize: "0.72rem",
              lineHeight: 1.6,
              maxWidth: "480px",
              textAlign: "right",
            }}
          >
            We arrange the legal kind of fun. The Crew safety tools help you and
            your friends look out for each other — in a real emergency, always
            call 911.
          </p>
        </div>
      </div>
    </footer>
  );
}
