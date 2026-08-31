/*
 * /scope — guided "Project Brief" builder. Same Site Ledger design system as Home.tsx,
 * built as a focused single-purpose flow rather than a scrolling marketing page.
 */
import { FormEvent, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Compass,
  MessageCircle,
  Ruler,
  Zap,
} from "lucide-react";
import { serviceGroups } from "./Home";

const whatsappNumber = "254715431391";
const BRIEF_COUNTER_KEY = "milyana-brief-counter";

type Service = (typeof serviceGroups)[number]["items"][number];

type FieldDef =
  | { key: string; label: string; kind: "number" | "text" | "textarea"; placeholder?: string }
  | { key: string; label: string; kind: "chips"; options: string[] };

const serviceFields: Record<string, FieldDef[]> = {
  "Tower & mast construction": [
    { key: "mastCount", label: "Number of masts", kind: "number", placeholder: "e.g. 2" },
    { key: "mastHeight", label: "Approximate height (m)", kind: "number", placeholder: "e.g. 30" },
  ],
  "Building construction": [
    { key: "buildingSize", label: "Approximate size (sqm)", kind: "number", placeholder: "e.g. 250" },
    { key: "buildingType", label: "Property type", kind: "chips", options: ["Residential", "Commercial"] },
  ],
  "Electrical installations": [
    { key: "electricalType", label: "Type of work", kind: "chips", options: ["New installation", "Existing-property rewiring"] },
  ],
  "Foundations & earthworks": [
    { key: "siteSize", label: "Site size", kind: "text", placeholder: "e.g. 0.5 acre / 800 sqm" },
    { key: "soilNotes", label: "Soil / ground notes", kind: "textarea", placeholder: "Anything you know about the ground..." },
  ],
  "Cleaning services": [
    { key: "propertyType", label: "Property type", kind: "text", placeholder: "e.g. office, apartment block" },
    { key: "cleaningFrequency", label: "Frequency", kind: "chips", options: ["One-off", "Recurring"] },
  ],
  Landscaping: [
    { key: "landSize", label: "Property size", kind: "text", placeholder: "e.g. 0.25 acre" },
    { key: "siteStatus", label: "Site status", kind: "chips", options: ["Existing site", "New site"] },
  ],
  "General supplies": [
    { key: "supplyDetails", label: "Materials & quantities", kind: "textarea", placeholder: "What do you need, and how much?" },
  ],
  Waterworks: [
    { key: "waterworksType", label: "Type of work", kind: "chips", options: ["Borehole", "Plumbing", "Drainage"] },
  ],
  "Tents & event services": [
    { key: "eventType", label: "Event type", kind: "text", placeholder: "e.g. wedding, corporate function" },
    { key: "guestCount", label: "Expected guest count", kind: "number", placeholder: "e.g. 150" },
    { key: "eventDays", label: "Number of days", kind: "number", placeholder: "e.g. 1" },
  ],
};

const defaultFields: FieldDef[] = [
  { key: "details", label: "Tell us more", kind: "textarea", placeholder: "Describe what you need..." },
];

const timelineOptions = [
  { key: "urgent", title: "Urgent", desc: "Needs to start this week.", icon: Zap },
  { key: "planned", title: "Planned", desc: "This month or later.", icon: Compass },
  { key: "exploring", title: "Just exploring", desc: "Researching options for now.", icon: Ruler },
];

const stepMeta = [
  { stage: "STAGE 01", label: "Service" },
  { stage: "STAGE 02", label: "Details" },
  { stage: "STAGE 03", label: "Timeline" },
  { stage: "STAGE 04", label: "Contact" },
];

function nextBriefNumber(): number {
  if (typeof window === "undefined") return 2;
  const stored = window.localStorage.getItem(BRIEF_COUNTER_KEY);
  const next = stored ? parseInt(stored, 10) : 2;
  window.localStorage.setItem(BRIEF_COUNTER_KEY, String(next + 1));
  return Number.isFinite(next) ? next : 2;
}

export default function Scope() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeline, setTimeline] = useState<(typeof timelineOptions)[number] | null>(null);
  const [contact, setContact] = useState<{ name: string; phone: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [briefNumber] = useState(() => nextBriefNumber());

  const formattedNumber = String(briefNumber).padStart(3, "0");
  const fields = selectedService ? serviceFields[selectedService.title] ?? defaultFields : defaultFields;

  function setAnswer(key: string, value: string) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function chooseService(service: Service) {
    setSelectedService(service);
    setAnswers({});
    setStep(2);
  }

  function chooseTimeline(option: (typeof timelineOptions)[number]) {
    setTimeline(option);
    setStep(4);
  }

  function handleGenerateBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setContact({
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
    });
  }

  function briefLines(): { label: string; value: string }[] {
    const lines: { label: string; value: string }[] = [];
    lines.push({ label: "Service", value: selectedService?.title ?? "—" });
    fields.forEach((field) => {
      const value = answers[field.key];
      if (value) lines.push({ label: field.label, value });
    });
    lines.push({ label: "Timeline", value: timeline ? `${timeline.title} — ${timeline.desc}` : "—" });
    lines.push({ label: "Name", value: contact?.name ?? "" });
    lines.push({ label: "Phone", value: contact?.phone ?? "" });
    return lines;
  }

  function handleSendBrief() {
    setSending(true);
    const message = [
      `Hello Milyana Tech, here is my project brief (MT/${formattedNumber}).`,
      ...briefLines().map((line) => `${line.label}: ${line.value}`),
    ].join("\n");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="scope-shell">
      <div className="page-width scope-topbar">
        <Link href="/" className="brand-lockup" aria-label="Milyana Tech home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand-name">
            MILYANA<span className="brand-dot">.</span>TECH
          </span>
        </Link>
        <a className="header-cta" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
          <MessageCircle size={16} strokeWidth={2.2} />
          Talk on WhatsApp
          <ArrowUpRight size={15} />
        </a>
      </div>

      <main className="page-width scope-main">
        {!contact && (
          <>
            <div className="scope-head">
              <div className="section-kicker light-kicker"><span className="section-index">MT</span><span>Project brief builder</span><span className="rule" /></div>
              <div className="section-heading-row">
                <h2>Tell us what<br /><span>you’re building.</span></h2>
                <p>Four short steps. We turn it into one clear brief you can send straight to our WhatsApp.</p>
              </div>
            </div>

            <div className="scope-progress" role="list" aria-label="Project brief progress">
              {stepMeta.map((meta, index) => (
                <div
                  className={`scope-progress-step ${index + 1 === step ? "is-current" : ""} ${index + 1 < step ? "is-done" : ""}`}
                  key={meta.stage}
                  role="listitem"
                  aria-current={index + 1 === step ? "step" : undefined}
                >
                  <div className="step-top"><span>{meta.stage}</span><span>0{index + 1}</span></div>
                  <span className="scope-progress-label">{meta.label}</span>
                </div>
              ))}
            </div>

            {step === 1 && (
              <div>
                <h3 className="scope-step-heading">What do you need built?</h3>
                {serviceGroups.map((group) => (
                  <div className="service-group" key={group.group}>
                    <div className="service-group-label">{group.group}</div>
                    <div className="scope-option-grid">
                      {group.items.map((service) => {
                        const Icon = service.icon;
                        const isSelected = selectedService?.title === service.title;
                        return (
                          <button
                            type="button"
                            key={service.number}
                            className={`scope-option-card ${isSelected ? "is-selected" : ""}`}
                            onClick={() => chooseService(service)}
                            aria-pressed={isSelected}
                          >
                            <span className="service-number">{service.number}</span>
                            <Icon className="scope-option-icon" size={22} strokeWidth={1.7} />
                            <span className="scope-option-body">
                              <span className="scope-option-title">{service.title}</span>
                            </span>
                            <Check className="scope-option-check" size={18} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {step === 2 && selectedService && (
              <div>
                <h3 className="scope-step-heading">A bit more about the {selectedService.title.toLowerCase()}.</h3>
                <div className="quote-form">
                  <div className="form-heading"><span>PROJECT DETAILS</span></div>
                  {fields.map((field) =>
                    field.kind === "chips" ? (
                      <label key={field.key}>
                        {field.label}
                        <span className="scope-chip-row">
                          {field.options.map((option) => (
                            <button
                              type="button"
                              key={option}
                              className={`scope-chip ${answers[field.key] === option ? "is-selected" : ""}`}
                              aria-pressed={answers[field.key] === option}
                              onClick={() => setAnswer(field.key, option)}
                            >
                              {option}
                            </button>
                          ))}
                        </span>
                      </label>
                    ) : field.kind === "textarea" ? (
                      <label key={field.key}>
                        {field.label}
                        <textarea
                          rows={4}
                          placeholder={field.placeholder}
                          value={answers[field.key] ?? ""}
                          onChange={(event) => setAnswer(field.key, event.target.value)}
                        />
                      </label>
                    ) : (
                      <label key={field.key}>
                        {field.label}
                        <input
                          type={field.kind}
                          placeholder={field.placeholder}
                          value={answers[field.key] ?? ""}
                          onChange={(event) => setAnswer(field.key, event.target.value)}
                        />
                      </label>
                    )
                  )}
                </div>
                <div className="scope-actions">
                  <button type="button" className="text-link scope-back" onClick={() => setStep(1)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button type="button" className="button button-primary" onClick={() => setStep(3)}>
                    Continue <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="scope-step-heading">When does this need to happen?</h3>
                <div className="scope-option-grid scope-timeline-grid">
                  {timelineOptions.map((option) => {
                    const Icon = option.icon;
                    const isSelected = timeline?.key === option.key;
                    return (
                      <button
                        type="button"
                        key={option.key}
                        className={`scope-option-card ${isSelected ? "is-selected" : ""}`}
                        onClick={() => chooseTimeline(option)}
                        aria-pressed={isSelected}
                      >
                        <Icon className="scope-option-icon" size={22} strokeWidth={1.7} />
                        <span className="scope-option-body">
                          <span className="scope-option-title">{option.title}</span>
                          <span className="scope-option-desc">{option.desc}</span>
                        </span>
                        <Check className="scope-option-check" size={18} />
                      </button>
                    );
                  })}
                </div>
                <div className="scope-actions">
                  <button type="button" className="text-link scope-back" onClick={() => setStep(2)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="scope-step-heading">Last thing — how do we reach you?</h3>
                <button type="button" className="text-link scope-back" onClick={() => setStep(3)} style={{ marginBottom: 20 }}>
                  <ArrowLeft size={16} /> Back
                </button>
                <form className="quote-form" onSubmit={handleGenerateBrief}>
                  <div className="form-heading"><span>YOUR DETAILS</span></div>
                  <label>Full name<input name="name" type="text" placeholder="Your name" required /></label>
                  <label>Phone number<input name="phone" type="tel" placeholder="0715 431 391" required /></label>
                  <button className="button button-primary form-submit" type="submit">
                    Generate my brief <ArrowUpRight size={16} />
                  </button>
                </form>
              </div>
            )}
          </>
        )}

        {contact && (
          <div>
            <div className="scope-brief-tag"><span>PROJECT BRIEF</span><strong>MT / {formattedNumber}</strong></div>
            <h3 className="scope-step-heading">Your brief is ready.</h3>
            <div className="scope-brief-card">
              {briefLines().map((line) => (
                <div className="scope-brief-row" key={line.label}>
                  <span>{line.label}</span>
                  <span>{line.value}</span>
                </div>
              ))}
            </div>
            <div className="scope-result-actions">
              <button className="button button-primary" type="button" onClick={handleSendBrief}>
                <MessageCircle size={17} /> {sending ? "Opening WhatsApp..." : "Send this brief on WhatsApp"} <ArrowUpRight size={16} />
              </button>
              <Link href="/" className="text-link scope-back">Back to milyana.tech</Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
