"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("submitting");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="py-4">
        <p style={{ color: "#C9A86A", fontSize: "0.85rem", letterSpacing: "0.05em" }}>
          You&apos;re on the list.
        </p>
        <p style={{ color: "#7d766c", fontSize: "0.8rem", marginTop: "0.5rem" }}>
          We&apos;ll reach out when The Crew is ready.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div>
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          type="email"
          required
          placeholder="your@email.com"
          className="form-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address for waitlist"
        />
      </div>

      <button
        type="submit"
        className="btn-primary w-full"
        disabled={status === "submitting"}
        aria-busy={status === "submitting"}
      >
        {status === "submitting" ? "Adding you…" : "Join the waitlist"}
      </button>

      {status === "error" && (
        <p role="alert" style={{ color: "#A89F92", fontSize: "0.78rem" }}>
          Something went wrong — try again.
        </p>
      )}
    </form>
  );
}
