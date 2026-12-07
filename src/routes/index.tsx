import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BatteryCharging,
  Radio,
  Network,
  Cpu,
  ShieldCheck,
  Gauge,
  Waypoints,
  Circle,
} from "lucide-react";

import heroImg from "@/assets/hero-drone-pad.jpg";
import padImg from "@/assets/tech-charging-pad.jpg";
import uavImg from "@/assets/tech-uav.jpg";
import networkImg from "@/assets/tech-network.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <MissionStrip />
      <About />
      <Technology />
      <Roadmap />
      <Trust />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------------- NAV ---------------- */

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <LogoMark />
          <span className="font-display text-sm font-bold tracking-[0.25em]">ZAPAERO</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {[
            ["Mission", "#mission"],
            ["Technology", "#technology"],
            ["Roadmap", "#roadmap"],
            ["Partners", "#partners"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="mono hair-strong inline-flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Request Demo <ArrowRight className="h-3 w-3" />
        </a>
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2 L22 8 V16 L12 22 L2 16 V8 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        className="text-primary"
      />
      <path d="M8 12 L11 15 L16 9" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
    </svg>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  const coords = useLiveCoords();

  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-14">
      <img
        src={heroImg}
        alt=""
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      <div className="grid-bg radial-fade absolute inset-0 opacity-40" />

      <TelemetryReadout
        className="left-4 top-20 sm:left-8 sm:top-24"
        lines={[
          { color: "signal", label: "SYSTEM", value: "ONLINE" },
          { label: "NODE", value: "AGR-001 / BLR" },
        ]}
      />
      <TelemetryReadout
        className="right-4 top-20 sm:right-8 sm:top-24"
        align="right"
        lines={[
          { label: "LAT", value: coords.lat },
          { label: "LON", value: coords.lon },
          { label: "UTC", value: coords.utc },
        ]}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-[1400px] flex-col justify-end px-4 pb-16 pt-24 sm:px-8 sm:pb-24">
        <div className="mono mb-6 inline-flex w-fit items-center gap-2 border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary">
          <Circle className="h-1.5 w-1.5 animate-pulse fill-primary text-primary" />
          Aerogrid Technologies · Stealth
        </div>
        <h1 className="font-display max-w-5xl text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-[7.5rem]">
          Extending the range
          <br />
          <span className="text-primary">of autonomous flight.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Zapaero is building the physical layer for long-endurance UAV operations —
          autonomous charging pads, hop-mode routing, and mission-grade telemetry
          designed to unlock continuous flight beyond the battery.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="mono glow-primary inline-flex items-center gap-2 bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Request a demo <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#technology"
            className="mono hair-strong inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-surface"
          >
            View technology
          </a>
        </div>
      </div>
    </section>
  );
}

function TelemetryReadout({
  className = "",
  align = "left",
  lines,
}: {
  className?: string;
  align?: "left" | "right";
  lines: { label: string; value: string; color?: "signal" }[];
}) {
  return (
    <div
      className={`mono absolute z-10 hidden border border-border/60 bg-background/60 px-3 py-2 text-[10px] backdrop-blur sm:block ${align === "right" ? "text-right" : ""} ${className}`}
    >
      {lines.map((l) => (
        <div key={l.label} className="flex items-center gap-3 whitespace-nowrap">
          <span className="text-muted-foreground/70">{l.label}</span>
          <span
            className={
              l.color === "signal"
                ? "text-signal"
                : l.value === "ONLINE"
                  ? "text-signal"
                  : "text-foreground"
            }
          >
            {l.color === "signal" && (
              <Circle className="mr-1 inline h-1.5 w-1.5 animate-pulse fill-signal text-signal" />
            )}
            {l.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function useLiveCoords() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return {
    lat: "12.9716° N",
    lon: "77.5946° E",
    utc: now.toISOString().slice(11, 19),
  };
}

/* ---------------- MISSION STRIP ---------------- */

function MissionStrip() {
  const items = [
    { label: "CHARGE CYCLE", value: "ACTIVE", tone: "signal" as const },
    { label: "RANGE EXTENSION", value: "+312%" },
    { label: "PAD UPTIME", value: "99.94%" },
    { label: "SWAP TIME", value: "< 90s" },
    { label: "NETWORK NODES", value: "PROTO / 4" },
  ];
  return (
    <section id="mission" className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-border sm:grid-cols-3 md:grid-cols-5 md:divide-x">
        {items.map((it) => (
          <div key={it.label} className="border-b border-border px-6 py-6 md:border-b-0">
            <div className="mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {it.label}
            </div>
            <div
              className={`mono mt-2 text-2xl font-medium ${it.tone === "signal" ? "text-signal" : "text-foreground"}`}
            >
              {it.tone === "signal" && (
                <Circle className="mr-2 inline h-2 w-2 animate-pulse fill-signal text-signal" />
              )}
              {it.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */

function About() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="grid-bg radial-fade absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionLabel index="01" title="Mission" />
        <div className="mt-10 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
              Batteries end missions.
              <br />
              <span className="text-primary">Infrastructure ends batteries.</span>
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Every autonomous drone flying today is limited by the same
                twenty-minute constraint: a lithium cell. The result is a global
                UAV fleet that inspects, surveys, and delivers only within a thin
                radius of a human operator.
              </p>
              <p>
                <span className="text-foreground">Aerogrid Technologies</span> is
                building Zapaero — a network of autonomous charging pads and
                hop-mode routing systems that let UAVs land, charge, and continue
                without human intervention. The goal is direct: transform drones
                from short-range tools into continuous, long-range infrastructure.
              </p>
              <p className="text-foreground">
                We believe autonomous flight becomes economically inevitable the
                moment range stops being a constraint.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="hair bg-surface p-6">
              <div className="mono mb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>Founder Note</span>
                <span className="text-signal">
                  <Circle className="mr-1 inline h-1.5 w-1.5 animate-pulse fill-signal text-signal" />
                  LIVE
                </span>
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">
                "We started Aerogrid after watching agricultural and
                infrastructure-inspection teams abandon promising drone deployments
                because of one problem: nobody wanted to babysit a battery swap
                every twenty minutes. Autonomous flight doesn't scale until the
                ground scales with it."
              </p>
              <div className="mono mt-6 flex items-center gap-3 border-t border-border pt-4 text-[11px]">
                <div className="hair grid h-9 w-9 place-items-center bg-background text-primary">
                  AG
                </div>
                <div>
                  <div className="text-foreground">Founding Team</div>
                  <div className="text-muted-foreground">Aerogrid Technologies</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="mono flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
      <span className="text-primary">/ {index}</span>
      <span className="h-px w-12 bg-border" />
      <span>{title}</span>
    </div>
  );
}

/* ---------------- TECHNOLOGY ---------------- */

function Technology() {
  const products = [
    {
      icon: BatteryCharging,
      code: "ZAP-01",
      name: "Autonomous Charging Pad",
      status: "IN DEVELOPMENT",
      statusTone: "warn" as const,
      img: padImg,
      desc: "Weatherproof landing platform with contact-based fast charging, computer-vision aided precision landing, and remote fleet management.",
      specs: [
        ["Charge time", "18–24 min"],
        ["Landing accuracy", "± 3 cm"],
        ["IP rating", "IP66"],
        ["Payload compat.", "≤ 25 kg MTOW"],
      ] as [string, string][],
    },
    {
      icon: Cpu,
      code: "ZAP-02",
      name: "UAV Integration Kit",
      status: "IN TESTING",
      statusTone: "signal" as const,
      img: uavImg,
      desc: "Retrofit module for third-party UAVs — precision-landing beacon, contact array, and Zapaero flight-stack SDK for autonomous docking.",
      specs: [
        ["Weight", "< 180 g"],
        ["Protocols", "MAVLink / ROS2"],
        ["Dock success", "99.2% (n=412)"],
        ["Firmware", "OTA"],
      ] as [string, string][],
    },
    {
      icon: Waypoints,
      code: "ZAP-03",
      name: "Hop-Mode Range Network",
      status: "R&D",
      statusTone: "muted" as const,
      img: networkImg,
      desc: "Distributed pad network with routing algorithms that plan multi-hop missions across pads, extending single-flight range by 3–8x.",
      specs: [
        ["Route planning", "< 400 ms"],
        ["Range extension", "+312%"],
        ["Node spacing", "8–25 km"],
        ["Handoff", "Zero-touch"],
      ] as [string, string][],
    },
  ];

  return (
    <section id="technology" className="relative border-t border-border bg-surface/30 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionLabel index="02" title="Technology" />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display max-w-2xl text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
            A full stack for continuous flight.
          </h2>
          <p className="mono max-w-md text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Three integrated systems — pad, aircraft, network — engineered to
            operate together as a single autonomous fleet.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductTile key={p.code} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductTile({
  icon: Icon,
  code,
  name,
  status,
  statusTone,
  img,
  desc,
  specs,
}: {
  icon: typeof BatteryCharging;
  code: string;
  name: string;
  status: string;
  statusTone: "signal" | "warn" | "muted";
  img: string;
  desc: string;
  specs: [string, string][];
}) {
  const toneClass =
    statusTone === "signal"
      ? "text-signal border-signal/40"
      : statusTone === "warn"
        ? "text-warn border-warn/40"
        : "text-muted-foreground border-border-strong";

  return (
    <article className="group hair relative flex flex-col bg-background transition-colors hover:border-primary/60">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div
          className={`mono absolute right-3 top-3 border ${toneClass} bg-background/70 px-2 py-1 text-[9px] uppercase tracking-[0.2em] backdrop-blur`}
        >
          <Circle
            className={`mr-1 inline h-1.5 w-1.5 fill-current ${statusTone !== "muted" ? "animate-pulse" : ""}`}
          />
          {status}
        </div>
        <div className="mono absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {code}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-primary" />
          <h3 className="font-display text-xl font-bold uppercase tracking-tight">{name}</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
        <dl className="mono mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-5 text-[11px]">
          {specs.map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className="uppercase tracking-[0.15em] text-muted-foreground/80">{k}</dt>
              <dd className="mt-0.5 truncate text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

/* ---------------- ROADMAP ---------------- */

function Roadmap() {
  const phases = [
    {
      code: "P0",
      status: "COMPLETE",
      tone: "signal" as const,
      title: "Bench Prototype",
      period: "Q2 2025",
      body: "Contact-charging bench rig validated. Precision-landing algorithm demonstrated to ± 3 cm across 400+ trials.",
    },
    {
      code: "P1",
      status: "ACTIVE",
      tone: "signal" as const,
      title: "Field Prototype",
      period: "Q4 2025",
      body: "Weatherproof ZAP-01 pad in outdoor testing with a partner UAV platform. Continuous 12-hour autonomous cycle target.",
    },
    {
      code: "P2",
      status: "SCHEDULED",
      tone: "warn" as const,
      title: "Pilot Deployment",
      period: "H1 2026",
      body: "Two-pad hop-mode corridor with a pilot enterprise customer. Live range-extension metrics and fleet dashboard.",
    },
    {
      code: "P3",
      status: "PLANNED",
      tone: "muted" as const,
      title: "Network Scale",
      period: "2026 →",
      body: "Regional pad network across inspection and logistics corridors. Third-party UAV certification program.",
    },
  ];
  return (
    <section id="roadmap" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionLabel index="03" title="Roadmap" />
        <h2 className="font-display mt-6 max-w-3xl text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
          From bench to network.
        </h2>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {phases.map((p) => (
            <div key={p.code} className="hair relative bg-surface p-6">
              <div className="mono flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <span className="text-primary">{p.code} · {p.period}</span>
                <span
                  className={
                    p.tone === "signal"
                      ? "text-signal"
                      : p.tone === "warn"
                        ? "text-warn"
                        : "text-muted-foreground"
                  }
                >
                  <Circle
                    className={`mr-1 inline h-1.5 w-1.5 fill-current ${p.tone !== "muted" ? "animate-pulse" : ""}`}
                  />
                  {p.status}
                </span>
              </div>
              <h3 className="font-display mt-6 text-xl font-bold uppercase">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <div className="mono mt-6 h-1 w-full bg-border">
                <div
                  className={`h-full ${p.tone === "signal" ? "bg-signal" : p.tone === "warn" ? "bg-warn" : "bg-border-strong"}`}
                  style={{
                    width:
                      p.status === "COMPLETE"
                        ? "100%"
                        : p.status === "ACTIVE"
                          ? "55%"
                          : p.status === "SCHEDULED"
                            ? "20%"
                            : "5%",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TRUST ---------------- */

function Trust() {
  const partners = ["INCUBATOR / TBD", "RESEARCH PARTNER / TBD", "PILOT CUSTOMER / TBD", "GRANT / TBD"];
  const creds = [
    { icon: ShieldCheck, label: "Aerospace-grade engineering discipline" },
    { icon: Gauge, label: "Instrumented testing across 400+ landings" },
    { icon: Radio, label: "Open MAVLink / ROS2 integration surface" },
    { icon: Network, label: "Fleet-ready telemetry from day one" },
  ];
  return (
    <section id="partners" className="relative border-t border-border bg-surface/30 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionLabel index="04" title="Trust" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
              Built by engineers, backed by discipline.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              We're early — and we say so. Zapaero is a stealth-stage program at
              Aerogrid Technologies. Below are the operating principles that
              guide every build cycle, and the partner slots we're actively
              filling.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="hair divide-y divide-border bg-background">
              {creds.map((c) => (
                <li key={c.label} className="flex items-center gap-4 px-5 py-4">
                  <c.icon className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm text-foreground/90">{c.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16">
          <div className="mono mb-4 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Partner Slots — Open
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border md:grid-cols-4">
            {partners.map((p) => (
              <div
                key={p}
                className="mono flex h-24 items-center justify-center bg-background px-4 text-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="grid-bg radial-fade absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <SectionLabel index="05" title="Engage" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl">
              Request a demo.
              <br />
              <span className="text-primary">Partner with us.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              We're onboarding a limited number of pilot customers,
              research partners, and UAV OEMs for field deployment in 2026.
              Reach out with a clear requirement and we'll respond within 72 hours.
            </p>
            <dl className="mono mt-10 space-y-4 text-xs">
              <div>
                <dt className="uppercase tracking-[0.2em] text-muted-foreground">Email</dt>
                <dd className="mt-1 text-foreground">contact@aerogrid.tech</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.2em] text-muted-foreground">HQ</dt>
                <dd className="mt-1 text-foreground">Bengaluru · IN</dd>
              </div>
            </dl>
          </div>

          <form
            onSubmit={onSubmit}
            className="hair space-y-5 bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mono flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span>Secure Channel · FORM-001</span>
              <span className="text-signal">
                <Circle className="mr-1 inline h-1.5 w-1.5 animate-pulse fill-signal text-signal" />
                READY
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Organization" name="org" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Role" name="role" placeholder="e.g. Head of Ops" />
            </div>
            <Field
              label="Requirement"
              name="requirement"
              as="textarea"
              placeholder="Mission profile, fleet size, target range, timelines…"
              required
            />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                No sales blasts. Signal only.
              </p>
              <button
                type="submit"
                className="mono glow-primary inline-flex items-center gap-2 bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                {submitted ? "Transmitted" : "Transmit Request"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  as = "input",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  as?: "input" | "textarea";
  placeholder?: string;
  required?: boolean;
}) {
  const cls =
    "hair mono w-full bg-background px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary";
  return (
    <label className="block">
      <span className="mono mb-2 block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {as === "textarea" ? (
        <textarea name={name} rows={4} placeholder={placeholder} required={required} className={cls} />
      ) : (
        <input name={name} type={type} placeholder={placeholder} required={required} className={cls} />
      )}
    </label>
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  const cols = [
    { title: "Company", links: ["About Aerogrid", "Careers", "Press", "Legal"] },
    { title: "Technology", links: ["ZAP-01 Pad", "ZAP-02 UAV Kit", "ZAP-03 Network", "SDK Docs"] },
    { title: "Engage", links: ["Request Demo", "Partner Program", "Research", "Contact"] },
    { title: "Signal", links: ["Twitter / X", "LinkedIn", "GitHub", "Newsletter"] },
  ];
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <LogoMark />
              <span className="font-display text-sm font-bold tracking-[0.25em]">ZAPAERO</span>
            </div>
            <p className="mono mt-4 max-w-xs text-[11px] uppercase leading-relaxed tracking-[0.15em] text-muted-foreground">
              A program of Aerogrid Technologies. Autonomous charging infrastructure for the next generation of unmanned flight.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="mono mb-4 text-[10px] uppercase tracking-[0.25em] text-primary">
                  {c.title}
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="transition-colors hover:text-foreground">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mono mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Aerogrid Technologies. All rights reserved.</div>
          <div className="flex items-center gap-2 text-signal">
            <Circle className="h-1.5 w-1.5 animate-pulse fill-signal text-signal" />
            All systems nominal
          </div>
        </div>
      </div>
    </footer>
  );
}
