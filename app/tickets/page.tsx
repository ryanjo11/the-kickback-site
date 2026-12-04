import Link from "next/link";
import Image from "next/image";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Community from "../components/Community";

export const metadata = {
  title: "The Kickback Tickets · Atlanta · Dec 11–13",
  description:
    "Ticket tiers and pricing for The Kickback Atlanta, December 11–13, 2026. Free Saturday skate session, free Sunday daytime programming, $5 GA floor + $15 GA balcony seated for the Sunday concert featuring Homixide Gang + Anycia at The Tabernacle.",
};

type Tier = {
  code: string;
  name: string;
  price: string;
  window: string;
  includes: string[];
  accent: "ice" | "hot" | "royal";
  best?: boolean;
  ticketUrl?: string;
};

type Day = {
  label: string;
  code: string;
  day: string;
  date: string;
  venue: string;
  status: string;
  tiers: Tier[];
};

const days: Day[] = [
  {
    label: "Opening Night",
    code: "ATL_DAY.01",
    day: "Fri",
    date: "Dec 11, 2026",
    venue: "LVRN Studios",
    status: "on sale",
    tiers: [
      {
        code: "T-01",
        name: "Creator State of the Union",
        price: "$10",
        window: "6:00 PM – 11:00 PM",
        includes: [
          "Doors + all Opening Night programming",
          "Industry networking",
          "Three panels + networking break",
          "Open mixer 9pm – 11pm",
        ],
        accent: "ice",
        ticketUrl: "https://posh.vip/e/the-kickback-creator-state-of-the-union",
      },
    ],
  },
  {
    label: "Night Two",
    code: "ATL_DAY.02",
    day: "Sat",
    date: "Dec 12, 2026",
    venue: "SkateATL",
    status: "rsvp open",
    tiers: [
      {
        code: "T-02",
        name: "The Kickback Skate Jam",
        price: "FREE",
        window: "6:00 PM – 11:00 PM",
        includes: [
          "Open skate session",
          "Best Trick Competition · $1,000 prize pool",
          "DJ set all night",
          "RSVP required for entry",
        ],
        accent: "royal",
        ticketUrl: "https://posh.vip/e/the-kickback-skate-jam",
      },
    ],
  },
  {
    label: "Night Three",
    code: "ATL_DAY.03",
    day: "Sun",
    date: "Dec 13, 2026",
    venue: "The Tabernacle · Downtown Atlanta",
    status: "in progress",
    tiers: [
      {
        code: "T-03",
        name: "The Kickback Daytime Programming",
        price: "$15",
        window: "11:00 AM – 6:00 PM",
        includes: [
          "All daytime programming",
          "Esports showcases (High School + HBCU)",
          "Creator All-Star Game",
          "Anime Wild 'N Out + Karaoke",
          "All-day gaming lounge, cosplay, vendors, headshots",
        ],
        accent: "ice",
      },
      {
        code: "T-04",
        name: "GA Floor Ticket",
        price: "$5",
        window: "7:00 PM – 11:00 PM",
        includes: [
          "General admission floor access",
          "Headlining: Homixide Gang + Anycia",
          "DJ sets: Trap Sushi, Manni Supreme, DJ Flowers",
          "Gaming lounge access",
          "Creator headshots",
          "Streetwear + sneaker vendors",
          "Ticket fees not included",
        ],
        accent: "hot",
        ticketUrl: "https://www.ticketmaster.com/event/0E0065848B1B513A",
      },
      {
        code: "T-05",
        name: "GA Balcony Seated Ticket",
        price: "$15",
        window: "7:00 PM – 11:00 PM",
        includes: [
          "General admission balcony seated",
          "Headlining: Homixide Gang + Anycia",
          "DJ sets: Trap Sushi, Manni Supreme, DJ Flowers",
          "Gaming lounge access",
          "Creator headshots",
          "Streetwear + sneaker vendors",
          "Ticket fees not included",
        ],
        accent: "hot",
        ticketUrl: "https://www.ticketmaster.com/event/0E0065848B1B513A",
      },
    ],
  },
];

function accentMeta(a: Tier["accent"]) {
  if (a === "hot")
    return {
      hex: "#D9252A",
      text: "text-[#D9252A]",
      border: "border-[#D9252A]/60",
      bg: "bg-[#D9252A]/10",
    };
  if (a === "royal")
    return {
      hex: "#8FCCF5",
      text: "text-ice",
      border: "border-ice/60",
      bg: "bg-ice/10",
    };
  return {
    hex: "#4DD8F0",
    text: "text-ice",
    border: "border-ice/60",
    bg: "bg-ice/10",
  };
}

function DayPanel({ d, wide = false }: { d: Day; wide?: boolean }) {
  return (
    <div
      className="relative border-2 border-ice/70 rounded-none p-5 md:p-7 overflow-hidden bg-ink"
      style={{
        background: "linear-gradient(135deg, #050813 0%, #000 100%)",
      }}
    >
      {/* Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #4DD8F0 0px, #4DD8F0 1px, transparent 1px, transparent 3px)",
        }}
      />
      {/* Corner brackets */}
      <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-ice pointer-events-none" />
      <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-ice pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-ice pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-ice pointer-events-none" />

      {/* HUD Header */}
      <div className="relative z-10 flex items-start justify-between gap-4 mb-5 border-b border-ice/30 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-ice animate-pulse" />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ice">
              ● {d.label} · TICKET TIERS
            </div>
            <div className="font-display text-2xl md:text-3xl uppercase text-frost mt-0.5 leading-none">
              {d.day} · {d.date.split(",")[0]}
            </div>
            <div className="font-mono text-[10px] text-frost/60 uppercase tracking-[0.25em] mt-1">
              &gt; {d.venue}
            </div>
          </div>
        </div>
        <div className="text-right font-mono text-[10px] uppercase tracking-[0.25em]">
          <div className="text-frost/40">SLOT</div>
          <div className="text-ice">{d.code}</div>
          <div className="text-[#D9252A] mt-2">● {d.status}</div>
        </div>
      </div>

      {/* Tier list */}
      <div
        className={
          wide
            ? "relative z-10 grid md:grid-cols-2 gap-3"
            : "relative z-10 space-y-3"
        }
      >
        {d.tiers.map((t) => {
          const a = accentMeta(t.accent);
          const clip =
            "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";
          return (
            <div
              key={t.code}
              className={`relative border ${a.border} ${a.bg} p-4 md:p-5 group hover:bg-white/[0.03] transition-colors ${
                wide && t.best ? "md:col-span-2" : ""
              }`}
              style={{ clipPath: clip }}
            >
              {t.best && (
                <div
                  className="absolute -top-0 right-4 font-mono text-[9px] uppercase tracking-[0.3em] px-2 py-1 bg-ice text-ink font-bold"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 100%, 8px 100%, 0 calc(100% - 6px))",
                  }}
                >
                  ★ BEST VALUE
                </div>
              )}

              <div className="grid grid-cols-12 gap-3 items-start">
                {/* Left: tier code + name + window */}
                <div className="col-span-12 md:col-span-6">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="font-mono text-[9px] uppercase tracking-[0.3em]"
                      style={{ color: a.hex }}
                    >
                      {t.code}
                    </span>
                    <span className="font-mono text-[9px] text-frost/40 uppercase tracking-[0.25em]">
                      · {t.window}
                    </span>
                  </div>
                  <div className="font-display text-2xl md:text-3xl uppercase leading-none">
                    {t.name}
                  </div>
                </div>

                {/* Right: price */}
                <div className="col-span-12 md:col-span-6 flex md:justify-end items-baseline gap-2">
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.3em]"
                    style={{ color: a.hex }}
                  >
                    price
                  </span>
                  <span
                    className="font-display text-4xl md:text-5xl leading-none"
                    style={{ color: a.hex, letterSpacing: "-0.02em" }}
                  >
                    {t.price}
                  </span>
                </div>
              </div>

              {/* Includes */}
              <div className="mt-4 pt-3 border-t border-white/10">
                <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-frost/40 mb-2">
                  includes
                </div>
                <ul className="space-y-1">
                  {t.includes.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-xs md:text-sm text-frost/80 font-mono leading-snug"
                    >
                      <span style={{ color: a.hex }} className="shrink-0">
                        ▸
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Per-tier CTA */}
              {t.ticketUrl && (
                <div className="mt-4 pt-3 border-t border-white/10">
                  <a
                    href={t.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 font-mono text-[11px] uppercase tracking-[0.3em] font-bold text-ink transition-opacity hover:opacity-90"
                    style={{ background: a.hex }}
                  >
                    {t.price.includes("Free") ? "RSVP" : "Buy Tickets"} →
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer HUD */}
      <div className="relative z-10 mt-5 pt-3 border-t border-ice/30 flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.3em]">
        <div className="flex items-center gap-4 text-frost/50">
          <span>
            <span className="text-ice">[▲▼]</span> compare tiers
          </span>
          <span>
            <span className="text-ice">[A]</span> select
          </span>
        </div>
        {d.tiers.some((t) => t.ticketUrl) ? (
          <div className="text-ice flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-ice animate-pulse" />
            {d.status.toUpperCase()}
          </div>
        ) : (
          <div className="text-[#D9252A] flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#D9252A] animate-pulse" />
            ON SALE SOON
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------- TICKET MATRIX -------------------- */

type MatrixTier = {
  code: string;
  day: "FRI" | "SAT" | "SUN";
  dayDate: string;
  name: string;
  subtitle?: string;
  price: string;
  window: string;
  accent: "ice" | "hot" | "royal";
  best?: boolean;
  features: Record<string, boolean>;
  ticketUrl?: string;
  disclaimer?: string;
};

const matrixTiers: MatrixTier[] = [
  {
    code: "T-01", day: "FRI", dayDate: "12.11", name: "Creator State of the Union", price: "$10",
    window: "6p–11p", accent: "ice",
    features: { lvrn: true },
    ticketUrl: "https://posh.vip/e/the-kickback-creator-state-of-the-union",
  },
  {
    code: "T-02", day: "SAT", dayDate: "12.12", name: "The Kickback Skate Jam", price: "Free with RSVP",
    window: "6p–11p", accent: "royal",
    features: { skate: true },
    ticketUrl: "https://posh.vip/e/the-kickback-skate-jam",
  },
  {
    code: "T-03", day: "SUN", dayDate: "12.13", name: "The Kickback Daytime Programming", price: "Free with RSVP",
    window: "11a–6p", accent: "ice",
    features: { daytime: true, gamingLounge: true, headshots: true, vendors: true },
    ticketUrl: "https://www.universe.com/events/the-kickback-tickets-VGF36Z",
  },
  {
    code: "T-04", day: "SUN", dayDate: "12.13", name: "GA Floor Ticket",
    subtitle: "Homixide Gang + Anycia", price: "$5",
    window: "7p–11p", accent: "hot",
    features: { gamingLounge: true, headshots: true, vendors: true, concertGA: true },
    ticketUrl: "https://www.ticketmaster.com/event/0E0065848B1B513A",
    disclaimer: "Ticket fees not included",
  },
  {
    code: "T-05", day: "SUN", dayDate: "12.13", name: "GA Balcony Seated Ticket",
    subtitle: "Homixide Gang + Anycia", price: "$15",
    window: "7p–11p", accent: "hot",
    features: { gamingLounge: true, headshots: true, vendors: true, concertVIP: true },
    ticketUrl: "https://www.ticketmaster.com/event/0E0065848B1B513A",
    disclaimer: "Ticket fees not included",
  },
];

const matrixFeatures: { key: string; label: string; note?: string }[] = [
  { key: "lvrn", label: "Opening Night · LVRN Studios", note: "Fri · Panels + Industry Mixer" },
  { key: "skate", label: "Skate Park Session · SkateATL", note: "Sat · Best Trick $1K + DJ" },
  { key: "daytime", label: "Sun Daytime Programming", note: "DJ sets · Creator All-Star · Anime Debates · Cosplay · Bae Brigade" },
  { key: "gamingLounge", label: "Gaming Lounge Access", note: "All-day open play" },
  { key: "headshots", label: "Creator Headshots" },
  { key: "vendors", label: "Streetwear + Sneaker Vendors" },
  { key: "concertGA", label: "GA Floor Ticket", note: "Sun · Homixide Gang + Anycia headlining" },
  { key: "concertVIP", label: "GA Balcony Seated Ticket", note: "Sun · Homixide Gang + Anycia headlining" },
];

function tierColor(t: MatrixTier) {
  if (t.accent === "hot") return "#D9252A";
  return "#4DD8F0";
}

function TicketMatrixMobile() {
  return (
    <div className="md:hidden space-y-8">
      {matrixTiers.map((t) => {
        const color = tierColor(t);
        const isRed = t.accent === "hot";
        const includedFeatures = matrixFeatures.filter((f) => t.features[f.key]);
        return (
          <div
            key={t.code}
            className={`relative ${isRed ? "paper-cyan-shadow" : "paper-red-shadow"} bg-cream text-ink p-5`}
          >
            {/* Tape sticker */}
            <div
              className={`${isRed ? "tape-cyan" : "tape-red"} absolute -top-3 left-6 rotate-2`}
              aria-hidden
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-ink/20">
              <div>
                <div
                  className="font-mono text-[9px] uppercase tracking-widest mb-1 font-bold"
                  style={{ color }}
                >
                  ● {t.day} · {t.dayDate} · {t.code}
                </div>
                <div className="font-chunk text-xl uppercase leading-[1.1] text-ink">
                  {t.name}
                </div>
                {t.subtitle && (
                  <div
                    className="font-mono text-[10px] uppercase tracking-widest font-bold leading-tight mt-1"
                    style={{ color }}
                  >
                    ▸ {t.subtitle}
                  </div>
                )}
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink/55 mt-1">
                  {t.window}
                </div>
              </div>
              <div
                className={`font-chunk leading-[1.05] shrink-0 text-right ${
                  t.price.includes("Free") ? "text-lg max-w-[7.5rem]" : "text-3xl"
                }`}
                style={{ color }}
              >
                {t.price}
              </div>
            </div>

            {/* Best value tag */}
            {t.best && (
              <div
                className="pt-3 font-mono text-[9px] uppercase tracking-widest font-bold"
                style={{ color }}
              >
                ★ BEST VALUE
              </div>
            )}

            {/* Includes */}
            <div className="pt-3">
              <div className="font-mono text-[9px] uppercase tracking-widest text-ink/50 mb-2">
                includes
              </div>
              <ul className="space-y-1.5">
                {includedFeatures.map((f) => (
                  <li
                    key={f.key}
                    className="flex items-start gap-2 text-xs text-ink/80 font-mono leading-snug"
                  >
                    <span style={{ color }} className="shrink-0 font-bold">
                      ✓
                    </span>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Status / CTA */}
            <div className="pt-3 mt-3 border-t border-ink/20">
              {t.ticketUrl ? (
                <a
                  href={t.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-4 py-3 font-mono text-[11px] uppercase tracking-[0.3em] font-bold text-cream"
                  style={{ background: color }}
                >
                  {t.price.includes("Free") ? "RSVP" : "Buy Tickets"} →
                </a>
              ) : t.price.includes("Free") ? (
                <span
                  className="font-mono text-[9px] uppercase tracking-widest font-bold"
                  style={{ color }}
                >
                  ● RSVP SOON
                </span>
              ) : (
                <span className="font-mono text-[9px] uppercase tracking-widest text-red font-bold">
                  ● ON SALE SOON
                </span>
              )}
              {t.disclaimer && (
                <div className="mt-2 font-mono text-[9px] uppercase tracking-widest text-ink/50 text-center">
                  * {t.disclaimer}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TicketMatrix() {
  return (
    <div className="hidden md:block border-2 border-ice/40 overflow-x-auto bg-black">
      <table className="w-full border-collapse" style={{ minWidth: "860px" }}>
        <thead>
          {/* Day row (grouping header) */}
          <tr className="bg-ink-soft">
            <th className="p-3 border-r border-ice/40 sticky left-0 bg-ink-soft text-left align-bottom min-w-[220px]">
              <div className="font-mono text-[10px] uppercase tracking-widest text-frost/50">
                feature / tier
              </div>
            </th>
            {matrixTiers.map((t) => {
              const color = tierColor(t);
              return (
                <th
                  key={t.code}
                  className={`p-3 border-r border-white/10 align-top text-center ${
                    t.best ? "bg-ice/[0.07]" : ""
                  }`}
                  style={{ minWidth: "110px" }}
                >
                  {/* Day tag */}
                  <div
                    className="font-mono text-[9px] uppercase tracking-widest mb-2"
                    style={{ color }}
                  >
                    ● {t.day} · {t.dayDate}
                  </div>
                  {/* Tier code */}
                  <div className="font-mono text-[9px] uppercase tracking-widest text-frost/40">
                    {t.code}
                  </div>
                  {/* Name */}
                  <div className="font-display text-sm uppercase mt-1 leading-tight text-frost">
                    {t.name}
                  </div>
                  {/* Subtitle (headliner) */}
                  {t.subtitle && (
                    <div
                      className="font-mono text-[9px] uppercase tracking-widest font-bold mt-1 leading-tight"
                      style={{ color }}
                    >
                      ▸ {t.subtitle}
                    </div>
                  )}
                  {/* Window */}
                  <div className="font-mono text-[9px] uppercase tracking-widest text-frost/50 mt-1">
                    {t.window}
                  </div>
                  {/* Price */}
                  <div
                    className={`font-display leading-[1.05] mt-2 ${
                      t.price.includes("Free")
                        ? "text-sm md:text-base"
                        : "text-3xl md:text-4xl"
                    }`}
                    style={{ color, letterSpacing: "-0.02em" }}
                  >
                    {t.price}
                  </div>
                  {t.best && (
                    <div className="font-mono text-[9px] uppercase tracking-widest text-ice mt-2 font-bold">
                      ★ BEST VALUE
                    </div>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {matrixFeatures.map((f, i) => (
            <tr key={f.key} className="border-t border-white/5">
              <td className="p-3 border-r border-ice/40 sticky left-0 bg-black align-top">
                <div className="font-display text-sm uppercase leading-tight text-frost">
                  {f.label}
                </div>
                {f.note && (
                  <div className="font-mono text-[10px] uppercase tracking-wider text-frost/40 mt-0.5">
                    ▸ {f.note}
                  </div>
                )}
              </td>
              {matrixTiers.map((t) => {
                const color = tierColor(t);
                const has = t.features[f.key];
                return (
                  <td
                    key={t.code}
                    className={`p-3 border-r border-white/10 text-center ${
                      t.best ? "bg-ice/[0.03]" : ""
                    }`}
                  >
                    {has ? (
                      <span
                        className="font-mono text-base"
                        style={{ color }}
                      >
                        ✓
                      </span>
                    ) : (
                      <span className="font-mono text-sm text-frost/15">·</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
          {/* Bottom row — RSVP / On Sale status */}
          <tr className="border-t-2 border-ice/30 bg-ink-soft">
            <td className="p-3 border-r border-ice/40 sticky left-0 bg-ink-soft">
              <div className="font-mono text-[10px] uppercase tracking-widest text-frost/60">
                status
              </div>
            </td>
            {matrixTiers.map((t) => {
              const color = tierColor(t);
              return (
                <td
                  key={t.code}
                  className={`p-3 border-r border-white/10 text-center ${
                    t.best ? "bg-ice/[0.07]" : ""
                  }`}
                >
                  {t.ticketUrl ? (
                    <a
                      href={t.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-3 py-2 font-mono text-[9px] uppercase tracking-[0.25em] font-bold text-ink whitespace-nowrap"
                      style={{ background: color }}
                    >
                      {t.price.includes("Free") ? "RSVP" : "Buy"} →
                    </a>
                  ) : t.price.includes("Free") ? (
                    <span className="font-mono text-[9px] uppercase tracking-widest text-ice">
                      ● RSVP SOON
                    </span>
                  ) : (
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#D9252A]">
                      ● ON SALE SOON
                    </span>
                  )}
                  {t.disclaimer && (
                    <div className="mt-1.5 font-mono text-[8px] uppercase tracking-widest text-frost/45">
                      * {t.disclaimer}
                    </div>
                  )}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function TicketsPage() {
  return (
    <>
      <Nav />
      <main className="bg-ink text-frost">
        {/* Page intro — photo-led */}
        <section className="relative pt-32 pb-16 md:pt-52 md:pb-28 overflow-hidden grain min-h-[55vh] md:min-h-[65vh] flex items-center">
          <Image
            src="/past-events/gherbo.jpg"
            alt="G Herbo performing at a past Kickback"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink" />
          <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 w-full">
            <div className="flex items-center gap-3 mb-4 font-mono text-[10px] uppercase tracking-[0.3em] flex-wrap">
              <span className="text-ice">● REC</span>
              <span className="text-frost/50">/</span>
              <span className="text-frost/70">atlanta · dec 11–13</span>
              <span className="text-frost/50">/</span>
              <span className="text-ice">● on sale · fri + sat</span>
            </div>
            <h1 className="font-chunk cyan-glow text-6xl md:text-8xl uppercase leading-[0.9]">
              The <span className="text-cyan">tickets.</span>
            </h1>
            <p className="mt-6 max-w-xl text-frost/70 leading-relaxed">
              Three nights. Seven ways to pull up. Friday + Saturday are live
              now. Sunday drops soon.
            </p>
          </div>
        </section>

        {/* Comparison matrix */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex items-center gap-3 mb-4 font-mono text-[10px] uppercase tracking-[0.3em]">
              <span className="w-1.5 h-1.5 bg-ice rounded-full animate-pulse" />
              <span className="text-ice">compare all tiers</span>
              <span className="text-frost/40">·</span>
              <span className="text-frost/60">5 ways in · 3 nights</span>
            </div>

            <TicketMatrixMobile />
            <TicketMatrix />

            {/* Concert lineup poster — makes the Sunday headliners unmissable */}
            <div className="mt-12 md:mt-16 relative">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ice">
                  ● sunday concert · lineup
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-frost/50">
                  Dec 13 · The Tabernacle ATL
                </div>
              </div>
              <div className="relative mx-auto max-w-xl">
                <div className="paper-red-shadow relative -rotate-1 bg-cream p-3 pb-5">
                  <div
                    className="tape-cyan absolute -top-3 left-1/2 -translate-x-1/2 rotate-2"
                    aria-hidden
                  />
                  <div className="relative aspect-[3/4] overflow-hidden border-2 border-red grain-heavy">
                    <Image
                      src="/ConcertLineUp.PNG"
                      alt="The Kickback Concert · Dec 13 · Homixide Gang + Anycia · Trap Sushi, Manni Supreme, DJ Flowers"
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 576px, 100vw"
                    />
                  </div>
                  <div className="mt-3 px-1 flex items-center justify-between">
                    <div className="font-mono text-[10px] text-ink/60 uppercase tracking-[0.25em]">
                      ▸ doors 7pm
                    </div>
                    <div className="font-chunk text-base md:text-lg uppercase leading-none text-ink">
                      Homixide Gang + Anycia
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.25em] px-2 py-1 text-cream bg-red">
                      Sun Night
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Past concert performers — social proof for ticket buyers */}
            <div className="mt-12 md:mt-16 paper-red-shadow bg-cream text-ink p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
                <div className="relative w-full md:w-48 aspect-[4/5] md:aspect-[3/4] overflow-hidden shrink-0 border-2 border-ink/80 grain-heavy">
                  <Image
                    src="/past-events/gherbo.jpg"
                    alt="G Herbo performing at a past Kickback"
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 192px, 100vw"
                  />
                </div>
                <div className="flex-1">
                  <div
                    className="font-mono text-[10px] uppercase tracking-[0.3em] mb-3 font-bold"
                    style={{ color: "#D9252A" }}
                  >
                    ● Past Kickback Concert Performers
                  </div>
                  <div className="font-chunk text-2xl md:text-4xl uppercase leading-[1.05] text-ink">
                    Pusha T · JID · Baby Tate
                    <br />
                    G Herbo · NLE Choppa · Kenny Mason
                  </div>
                  <p className="mt-4 text-sm md:text-base text-ink/70 leading-relaxed max-w-xl">
                    A snapshot of who&rsquo;s taken the Kickback stage before.
                    Headlining this year on Sunday Dec 13:{" "}
                    <span className="font-bold text-ink">
                      Homixide Gang + Anycia
                    </span>
                    , with DJ sets by Trap Sushi, Manni Supreme, and DJ Flowers.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA row */}
            <div className="text-center mt-12 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/schedule"
                className="btn-ghost inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold uppercase tracking-wide"
              >
                See the schedule
              </Link>
              <Link
                href="/atlanta"
                className="btn-ghost inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold uppercase tracking-wide"
              >
                ← Back to Atlanta
              </Link>
            </div>
          </div>
        </section>

        {/* Waitlist / community */}
        <Community />
      </main>
      <Footer />
    </>
  );
}
