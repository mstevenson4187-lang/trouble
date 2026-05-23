"use client";

import { useState } from "react";
import Reveal from "./Reveal";

interface FormData {
  name: string;
  contact: string;
  dates: string;
  request: string;
  ageConfirmed: boolean;
  blackTier: boolean;
}

const initialState: FormData = {
  name: "",
  contact: "",
  dates: "",
  request: "",
  ageConfirmed: false,
  blackTier: false,
};

export default function InquiryForm() {
  const [form, setForm] = useState<FormData>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  const set = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value =
        e.target.type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.ageConfirmed) return;
    setStatus("submitting");

    try {
      const res = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      className="py-32 px-6"
      style={{ backgroundColor: "#14110F" }}
      id="inquire"
    >
      <div className="max-w-2xl mx-auto">
        <Reveal>
          <div className="mb-12">
            <span className="rule-gold mb-8" style={{ display: "block" }} />
            <h2
              className="font-display mb-4"
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: 300,
                color: "#F5F1E8",
                lineHeight: 1.15,
              }}
            >
              Tell us when you&apos;re in town.
            </h2>
            <p style={{ color: "#A89F92", fontSize: "0.9rem", lineHeight: 1.75 }}>
              Tell us what you&apos;re in the mood for. We&apos;ll take it from there.
            </p>
          </div>
        </Reveal>

        {status === "done" ? (
          <Reveal>
            <div className="py-12 text-center">
              <p
                className="font-display mb-3"
                style={{ fontSize: "1.8rem", fontWeight: 300, color: "#F5F1E8" }}
              >
                You&apos;re on the list.
              </p>
              <p style={{ color: "#A89F92", fontSize: "0.9rem" }}>
                We&apos;ll be in touch shortly.
              </p>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={100}>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="inq-name" className="sr-only">Full name</label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  placeholder="Full name"
                  className="form-input"
                  value={form.name}
                  onChange={set("name")}
                  aria-label="Full name"
                />
              </div>

              <div>
                <label htmlFor="inq-contact" className="sr-only">Email or phone</label>
                <input
                  id="inq-contact"
                  type="text"
                  required
                  placeholder="Email or phone"
                  className="form-input"
                  value={form.contact}
                  onChange={set("contact")}
                  aria-label="Email address or phone number"
                />
              </div>

              <div>
                <label htmlFor="inq-dates" className="sr-only">Dates in Las Vegas</label>
                <input
                  id="inq-dates"
                  type="text"
                  placeholder="Dates in town (e.g. June 14–16)"
                  className="form-input"
                  value={form.dates}
                  onChange={set("dates")}
                  aria-label="Dates you will be in Las Vegas"
                />
              </div>

              <div>
                <label htmlFor="inq-request" className="sr-only">What are you looking for?</label>
                <textarea
                  id="inq-request"
                  rows={4}
                  placeholder="What are you looking for? The more detail, the better we can help."
                  className="form-input resize-none"
                  value={form.request}
                  onChange={set("request")}
                  aria-label="What you are looking for"
                />
              </div>

              {/* Trouble Black opt-in */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 shrink-0 accent-[#C9A86A]"
                  checked={form.blackTier}
                  onChange={set("blackTier")}
                  aria-label="I am interested in Trouble Black"
                />
                <span style={{ color: "#7d766c", fontSize: "0.8rem", lineHeight: 1.6 }}>
                  I&apos;m interested in Trouble Black — dedicated concierge, standing access,
                  by invitation only.
                </span>
              </label>

              {/* 21+ acknowledgment — required */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 shrink-0 accent-[#C9A86A]"
                  required
                  checked={form.ageConfirmed}
                  onChange={set("ageConfirmed")}
                  aria-label="I confirm I am 21 years of age or older"
                />
                <span style={{ color: "#7d766c", fontSize: "0.8rem", lineHeight: 1.6 }}>
                  I confirm I am 21 years of age or older. Trouble arranges services that may
                  involve alcohol — you must be of legal age.
                </span>
              </label>

              {status === "error" && (
                <p role="alert" style={{ color: "#A89F92", fontSize: "0.8rem" }}>
                  Something went wrong — please try again or email us directly.
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status === "submitting" || !form.ageConfirmed}
                  aria-busy={status === "submitting"}
                  style={{ opacity: !form.ageConfirmed ? 0.5 : 1 }}
                >
                  {status === "submitting" ? "Sending…" : "Request access"}
                </button>
              </div>
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
}
