/*
 * Site Ledger direction: an editorial construction-tech landing page with warm concrete neutrals,
 * graphite anchors, Kiln Orange signals, asymmetric project-brief layouts, and purposeful motion.
 */
import { FormEvent, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Check,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  Compass,
  Crosshair,
  Droplets,
  HardHat,
  Layers3,
  MapPin,
  Menu,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Tent,
  Trees,
  X,
  Zap,
} from "lucide-react";

const whatsappNumber = "254715431391";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello Milyana Tech, I would like to discuss a construction project."
)}`;

const serviceGroups = [
  {
    group: "Structure & Systems",
    items: [
      {
        number: "01",
        label: "STRUCTURE",
        title: "Tower & mast construction",
        body: "Steel, concrete and foundations planned as one coordinated build — from first survey to final bolt check.",
        icon: HardHat,
      },
      {
        number: "02",
        label: "BUILDINGS",
        title: "Building construction",
        body: "Shell, core and site coordination for commercial and residential structures that need a clear handover path.",
        icon: Building2,
      },
      {
        number: "03",
        label: "SYSTEMS",
        title: "Electrical installations",
        body: "Power, lighting, earthing and protection systems fitted alongside the build — not after the fact.",
        icon: Zap,
      },
      {
        number: "04",
        label: "WATER",
        title: "Waterworks",
        body: "Water supply lines, storage tanks, pumps and drainage installed and pressure-tested as part of the build.",
        icon: Droplets,
      },
      {
        number: "05",
        label: "GROUNDWORKS",
        title: "Foundations & earthworks",
        body: "Site survey, excavation, piling and reinforced concrete foundations sized to the structure and the soil report.",
        icon: Layers3,
      },
      {
        number: "06",
        label: "CARE",
        title: "Structural maintenance",
        body: "Inspection, corrosion protection and repair planning to help active assets stay safe and serviceable.",
        icon: ShieldCheck,
      },
      {
        number: "07",
        label: "CONTROL",
        title: "Design & project management",
        body: "Drawings, permitting support and one accountable site manager keeping cost, schedule and quality visible.",
        icon: ClipboardCheck,
      },
    ],
  },
  {
    group: "Site Support",
    items: [
      {
        number: "08",
        label: "CLEANING",
        title: "Cleaning services",
        body: "Site clearance, post-construction cleaning and handover-ready finishing before a building is occupied.",
        icon: Sparkles,
      },
      {
        number: "09",
        label: "LANDSCAPE",
        title: "Landscaping",
        body: "Grading, planting and hard surfaces that finish a site once the structural work is done.",
        icon: Trees,
      },
      {
        number: "10",
        label: "SUPPLIES",
        title: "General supplies",
        body: "Materials, fittings and site consumables sourced and delivered so work doesn't stall waiting on stock.",
        icon: Boxes,
      },
    ],
  },
  {
    group: "Events",
    items: [
      {
        number: "11",
        label: "EVENTS",
        title: "Tents & event services",
        body: "Tents, seating and site setup handled with the same coordination as a build, for functions and gatherings.",
        icon: Tent,
      },
    ],
  },
];

const process = [
  {
    stage: "STAGE 01",
    title: "Survey the site",
    body: "We establish the ground conditions, access, constraints and the actual brief before anything is ordered.",
  },
  {
    stage: "STAGE 02",
    title: "Set the plan",
    body: "Structural drawings, coordinated scope and a practical schedule turn an idea into a buildable sequence.",
  },
  {
    stage: "STAGE 03",
    title: "Raise the work",
    body: "Foundations, structure and systems move forward with clear checkpoints and fewer hand-off gaps.",
  },
  {
    stage: "STAGE 04",
    title: "Close the loop",
    body: "Inspection, snag-list close-out and site documentation leave the next team with a clean handover.",
  },
];

const projects = [
  {
    id: "A01",
    type: "COMMERCIAL / SHELL & CORE",
    title: "Structure that reads clearly on site.",
    caption: "Concrete frame and formwork",
    image: "https://picsum.photos/id/1080/1200/900",
    alt: "Concrete frame and formwork on an active construction site",
    size: "project-card project-card-large",
  },
  {
    id: "B02",
    type: "SITE COORDINATION",
    title: "Decisions made closer to the work.",
    caption: "Survey and site engineering",
    image: "https://picsum.photos/id/1076/1200/900",
    alt: "Site engineers reviewing drawings beside a building under construction",
    size: "project-card",
  },
  {
    id: "C03",
    type: "VERTICAL WORKS",
    title: "Progress you can measure.",
    caption: "Stair core and concrete frame",
    image: "https://picsum.photos/id/1067/1200/900",
    alt: "Unfinished stair core inside a building under construction",
    size: "project-card",
  },
];

function scrollToId(id: string, closeMenu?: () => void) {
  closeMenu?.();
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleQuoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello Milyana Tech, I would like to discuss a construction project.",
      `Name: ${String(form.get("name") || "")}`,
      `Phone: ${String(form.get("phone") || "")}`,
      `Project type: ${String(form.get("service") || "")}`,
      `Details: ${String(form.get("details") || "")}`,
    ].join("\n");
    setSubmitted(true);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="site-shell" id="top">
      <header className={`site-header ${menuOpen ? "menu-is-open" : ""}`}>
        <div className="header-inner">
          <button
            className="brand-lockup"
            onClick={() => scrollToId("top", closeMenu)}
            aria-label="Milyana Tech home"
          >
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="brand-name">
              MILYANA<span className="brand-dot">.</span>TECH
            </span>
          </button>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <button onClick={() => scrollToId("services")}>Services</button>
            <button onClick={() => scrollToId("process")}>Process</button>
            <button onClick={() => scrollToId("projects")}>Projects</button>
            <button onClick={() => scrollToId("about")}>About</button>
          </nav>

          <a
            className="header-cta"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} strokeWidth={2.2} />
            Talk on WhatsApp
            <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className="mobile-nav" aria-hidden={!menuOpen}>
          {[
            ["services", "Services"],
            ["process", "Process"],
            ["projects", "Projects"],
            ["about", "About"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <button key={id} onClick={() => scrollToId(id, closeMenu)}>
              {label}
            </button>
          ))}
          <a
            className="mobile-nav-cta"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <MessageCircle size={17} /> WhatsApp 0715 431 391{" "}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-image-wrap">
            <img
              src="https://picsum.photos/id/1071/1600/1200"
              alt="Active multi-storey building construction site with crane and scaffolding"
            />
            <div className="hero-image-shade" />
          </div>
          <div
            className="hero-gridline hero-gridline-left"
            aria-hidden="true"
          />
          <div
            className="hero-gridline hero-gridline-bottom"
            aria-hidden="true"
          />
          <div className="hero-content page-width">
            <div className="eyebrow light-eyebrow">
              <Crosshair size={13} /> Construction technology / Nairobi
            </div>
            <h1 id="hero-title">
              Make the
              <br />
              <em>build</em> visible.
            </h1>
            <p className="hero-lede">
              Construction, structures and electrical systems coordinated by one
              team — so the work moves with fewer blind spots.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} /> Start a WhatsApp chat{" "}
                <ArrowUpRight size={16} />
              </a>
              <button
                className="text-link light-link"
                onClick={() => scrollToId("projects")}
              >
                See selected work <ArrowDownRight size={16} />
              </button>
            </div>
            <div className="hero-meta">
              <div>
                <span className="meta-key">01</span>
                <span>Site-first thinking</span>
              </div>
              <div>
                <span className="meta-key">02</span>
                <span>One accountable team</span>
              </div>
              <div>
                <span className="meta-key">03</span>
                <span>Clear handover path</span>
              </div>
            </div>
          </div>
          <div className="hero-note">
            <span>PROJECT BRIEF</span>
            <strong>MT / 001</strong>
          </div>
          <div className="scroll-cue">
            <span>Scroll to explore</span>
            <span className="scroll-line" />
          </div>
        </section>

        <section
          className="intro-section page-width"
          id="about"
          aria-labelledby="intro-title"
        >
          <div className="section-kicker">
            <span className="section-index">01</span>
            <span>Why Milyana Tech</span>
            <span className="rule" />
          </div>
          <div className="intro-layout">
            <div>
              <h2 id="intro-title">
                Good construction starts with a clearer <span>brief.</span>
              </h2>
            </div>
            <div className="intro-copy">
              <p className="lead-copy">
                The site is where the decisions become real. Milyana Tech brings
                the structure, systems and management around the same table —
                before the gaps become expensive.
              </p>
              <div className="intro-points">
                <div>
                  <Check size={16} />
                  <span>Drawings and site conditions read together.</span>
                </div>
                <div>
                  <Check size={16} />
                  <span>
                    Scope, schedule and accountability in one line of sight.
                  </span>
                </div>
                <div>
                  <Check size={16} />
                  <span>
                    Practical updates for owners, teams and contractors.
                  </span>
                </div>
              </div>
              <button
                className="text-link dark-link"
                onClick={() => scrollToId("contact")}
              >
                Talk through your build <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
          <div className="brief-strip">
            <div>
              <span className="strip-label">FIELD NOTE</span>
              <span className="strip-value">
                Make the next decision on evidence, not assumption.
              </span>
            </div>
            <div className="strip-location">
              <MapPin size={15} /> Industrial Area / Nairobi
            </div>
          </div>
        </section>

        <section
          className="services-section dark-section"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="page-width">
            <div className="section-kicker light-kicker">
              <span className="section-index">02</span>
              <span>What we build</span>
              <span className="rule" />
            </div>
            <div className="section-heading-row">
              <h2 id="services-title">
                From groundworks
                <br />
                <span>to handover.</span>
              </h2>
              <p>
                One construction partner across the moments where detail matters
                most.
              </p>
            </div>
            <div className="services-list">
              {serviceGroups.map(group => (
                <div className="service-group" key={group.group}>
                  <div className="service-group-label">{group.group}</div>
                  {group.items.map(service => {
                    const Icon = service.icon;
                    return (
                      <article className="service-row" key={service.number}>
                        <div className="service-number">{service.number}</div>
                        <div className="service-icon">
                          <Icon size={23} strokeWidth={1.7} />
                        </div>
                        <div className="service-title-block">
                          <span>{service.label}</span>
                          <h3>{service.title}</h3>
                        </div>
                        <p>{service.body}</p>
                        <ArrowUpRight className="service-arrow" size={18} />
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="process-section page-width"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="section-kicker">
            <span className="section-index">03</span>
            <span>How a build runs</span>
            <span className="rule" />
          </div>
          <div className="process-layout">
            <div className="process-intro">
              <h2 id="process-title">
                A steady sequence
                <br />
                <span>beats a scramble.</span>
              </h2>
              <p>
                We keep the work legible from the first site walk to the final
                inspection. Every stage has a next action, an owner and a
                reason.
              </p>
              <div className="process-mark" aria-hidden="true">
                <Ruler size={22} />
                <span>FIELD / READY</span>
              </div>
            </div>
            <div className="process-steps">
              {process.map((item, index) => (
                <div className="process-step" key={item.stage}>
                  <div className="step-top">
                    <span>{item.stage}</span>
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="projects-section"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="page-width">
            <div className="section-kicker">
              <span className="section-index">04</span>
              <span>Selected work / visual index</span>
              <span className="rule" />
            </div>
            <div className="section-heading-row projects-heading">
              <h2 id="projects-title">
                The work is
                <br />
                <span>the proof.</span>
              </h2>
              <p>
                Active sites, unfinished structures and the details that move a
                project forward.
              </p>
            </div>
            <div className="projects-grid">
              {projects.map(project => (
                <button
                  className={project.size}
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open project image: ${project.caption}`}
                >
                  <img src={project.image} alt={project.alt} />
                  <span className="project-overlay" />
                  <span className="project-meta">
                    <span>
                      {project.id} / {project.type}
                    </span>
                    <ArrowUpRight size={18} />
                  </span>
                  <span className="project-caption">{project.caption}</span>
                </button>
              ))}
            </div>
            <div className="projects-footer">
              <span>All imagery represents construction in progress.</span>
              <span>
                Scroll / click to inspect <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </section>

        <section
          className="contact-section dark-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="page-width contact-layout">
            <div className="contact-copy">
              <div className="section-kicker light-kicker">
                <span className="section-index">05</span>
                <span>Start a project</span>
                <span className="rule" />
              </div>
              <h2 id="contact-title">
                Tell us what
                <br />
                <span>you’re building.</span>
              </h2>
              <p>
                Send the basics. We’ll pick up the conversation on WhatsApp and
                help shape the next practical step.
              </p>
              <a
                className="whatsapp-line"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> <span>0715 431 391</span>{" "}
                <ArrowUpRight size={16} />
              </a>
              <div className="contact-details">
                <div>
                  <span>Site office</span>
                  <strong>Industrial Area, Nairobi, Kenya</strong>
                </div>
                <div>
                  <span>Response</span>
                  <strong>Usually within two working days</strong>
                </div>
              </div>
            </div>
            <form className="quote-form" onSubmit={handleQuoteSubmit}>
              <div className="form-heading">
                <span>PROJECT INTAKE</span>
                <CircleDot size={17} />
              </div>
              <label>
                Full name
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Phone number
                <input
                  name="phone"
                  type="tel"
                  placeholder="0715 431 391"
                  required
                />
              </label>
              <label>
                Project type
                <select name="service" defaultValue="Building construction">
                  <option>Building construction</option>
                  <option>Tower / mast construction</option>
                  <option>Electrical installation</option>
                  <option>Foundations & earthworks</option>
                  <option>Maintenance contract</option>
                  <option>Other</option>
                </select>
                <ChevronDown size={16} />
              </label>
              <label>
                Project details
                <textarea
                  name="details"
                  placeholder="Location, rough size, timeline..."
                  rows={4}
                />
              </label>
              <button
                className="button button-primary form-submit"
                type="submit"
              >
                <MessageCircle size={17} />{" "}
                {submitted ? "Opening WhatsApp..." : "Send via WhatsApp"}{" "}
                <ArrowUpRight size={16} />
              </button>
              <p className="form-note">
                This opens a WhatsApp message addressed to the Milyana Tech
                team.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-top">
          <button
            className="brand-lockup footer-brand"
            onClick={() => scrollToId("top")}
            aria-label="Back to top"
          >
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="brand-name">
              MILYANA<span className="brand-dot">.</span>TECH
            </span>
          </button>
          <div className="footer-phrase">
            Structures with a clearer line of sight.
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="footer-contact"
          >
            Contact on WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Milyana Tech</span>
          <span>Construction / structures / systems</span>
          <span>MT / 001</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Milyana Tech on WhatsApp"
      >
        <MessageCircle size={21} />
        <span>WhatsApp</span>
      </a>

      {selectedProject && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.caption}
          onClick={() => setSelectedProject(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedProject(null)}
            aria-label="Close project image"
          >
            <X size={22} />
          </button>
          <div
            className="lightbox-card"
            onClick={event => event.stopPropagation()}
          >
            <img src={selectedProject.image} alt={selectedProject.alt} />
            <div>
              <span>
                {selectedProject.id} / {selectedProject.type}
              </span>
              <strong>{selectedProject.caption}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
