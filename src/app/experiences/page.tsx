"use client";

import { SkillList } from "@/components/SkillList";
import { RING } from "@/components/AboutDoodles";
import { Monitor } from "lucide-react";
import React, { useEffect, useState } from "react";
import ProjectsGrid from "@/components/ProjectsGrid";
import { timeline } from "@/data/experience";
import { projects } from "@/data/projects";

const C = {
  bg: "var(--bg-color)",
  surface: "var(--surface-color)",
  surface2: "var(--surface2-color)",
  border: "var(--border-color)",
  muted: "var(--muted-color)",
  fg: "var(--fg-color)",
  green: "var(--green-color)",
  amber: "var(--amber-color)",
  blue: "var(--blue-color)",
  purple: "var(--purple-color)",
  red: "var(--red-color)",
  teal: "var(--teal-color)",
  orange: "var(--orange-color)",
};

function groupByPlace(rows: typeof timeline) {
  const out: { place: string; roles: typeof timeline }[] = [];
  for (const r of rows) {
    const last = out[out.length - 1];
    if (last && last.place === r.place) last.roles.push(r);
    else out.push({ place: r.place, roles: [r] });
  }
  return out;
}

function placeSpan(roles: typeof timeline) {
  const first = roles[roles.length - 1].year.split(" - ")[0];
  const last = roles[0].year.split(" - ")[1] ?? roles[0].year;
  return `${first} - ${last}`;
}

const PLACE_LOGO: Record<string, string> = {
  "TAN Digital": "/assets/images/logo-tan.webp",
  "Infosys Solusi Terpadu": "/assets/images/ist-logo.png",
  "Media Kreasi Abadi": "/assets/images/logo-mka.png",
  "Geeschool Cendekia Mandiri": "/assets/images/logo-geschool.webp",
  "Forum Asisten — Amikom Yogyakarta University": "/assets/images/forum_asisten_logo.jpeg",
};

const PLACE_LOCATION: Record<string, string> = {
  "TAN Digital": "Tangerang Selatan, Indonesia",
  "Infosys Solusi Terpadu": "Yogyakarta, Indonesia",
  "Media Kreasi Abadi": "Balikpapan, Indonesia",
  "Geeschool Cendekia Mandiri": "Yogyakarta, Indonesia",
  "Forum Asisten — Amikom Yogyakarta University": "Yogyakarta, Indonesia",
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

const BADGE = 34;
const RAIL_X = BADGE / 2; // Garis timeline sejajar dengan tengah logo perusahaan.
const ROLE_PAD = 29; // Isi jabatan sejajar dengan nama perusahaan di header.

const DOT = 11; // Ukuran penanda di timeline.
const DOT_TOP = 4; // Jarak atas penanda agar sejajar dengan tengah baris jabatan.
const DOT_MID = DOT_TOP + DOT / 2; // Titik tengah penanda, tempat garis timeline dimulai.
const ROLE_GAP = 24; // Jarak antarjabatan, setara `mb-6`.

const skillGroups = [
  {
    label: "Web Development",
    color: C.teal,
    emoji: Monitor,
    items: [
      "Next.js",
      "Vue.js",
      "React.js",
      "Astro.js",
      "TypeScript",
      "Microfrontend",
      "TanStack Start",
      "TanStack Query",
      "Zustand",
      "Pinia",
      "Tailwind CSS",
      "Vuetify",
      "Styled Components",
      "Vanilla CSS",
      "MapLibre GL JS",
      "Google Maps API",
      "Places API",
      "GeoJSON",
    ],
  },
  {
    label: "Backend & Database",
    color: C.green,
    emoji: Monitor,
    items: [
      "Golang",
      "Express.js",
      "Python",
      "Prisma ORM",
      "Drizzle",
      "RESTful API",
      "Google OAuth 2.0",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    label: "DevOps & Tools",
    color: C.purple,
    emoji: Monitor,
    items: ["Docker", "MinIO", "Nginx", "Jenkins", "Git", "GitHub", "GitLab", "Swagger", "Postman"],
  },
  {
    label: "Testing",
    color: C.amber,
    emoji: Monitor,
    items: ["Jest", "Playwright", "Katalon Studio"],
  },
];

const TABS = [
  { key: "work", label: "work" },
  { key: "stack", label: "stack" },
  { key: "projects", label: "projects" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const isTab = (v: string | null): v is TabKey => TABS.some((t) => t.key === v);

export default function Experience() {
  const groups = groupByPlace(timeline);
  const [tab, setTab] = useState<TabKey>("work");
  const counts: Record<TabKey, number> = {
    work: groups.length,
    stack: skillGroups.reduce((n, g) => n + g.items.length, 0),
    projects: projects.length,
  };

  // Tab dibaca dari `?tab=` agar tautan lama ke /projects bisa langsung membuka tab proyek.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tab");
    if (isTab(q)) setTab(q);
  }, []);

  const selectTab = (key: TabKey) => {
    setTab(key);
    const url = new URL(window.location.href);
    if (key === "work") url.searchParams.delete("tab");
    else url.searchParams.set("tab", key);
    window.history.replaceState(window.history.state, "", url);
  };

  return (
    <div className="relative mt-8" style={{ backgroundColor: C.bg, minHeight: "100vh" }}>
      <div className="px-6 pt-12 pb-8 max-w-5xl mx-auto">
        {/* Di HP dan tablet judul dan tab rata tengah. */}
        <div className="max-lg:text-center">
          <h1 className="font-caveat text-[clamp(2rem,4vw,2.8rem)] font-bold text-foreground m-0">
            Experiences
          </h1>
          {/* <p className="font-mono text-[0.7rem] text-muted">
            <span className="text-red">./</span>things i've built · click to expand
          </p> */}
        </div>
        <div
          role="tablist"
          aria-label="Experience sections"
          className="flex items-end gap-6 sm:gap-8 mt-8 mb-8 max-lg:justify-center"
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            const i = TABS.findIndex((t) => t.key === tab);
            const next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
            selectTab(next.key);
            document.getElementById(`tab-${next.key}`)?.focus();
          }}
        >
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                id={`tab-${t.key}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`panel-${t.key}`}
                tabIndex={active ? 0 : -1}
                onClick={() => selectTab(t.key)}
                className={`relative flex items-baseline gap-1.5 pb-2.5 px-0.5 bg-transparent border-none cursor-pointer font-mono text-sm sm:text-base transition-colors duration-150 hover:text-foreground ${active ? "text-foreground font-semibold" : "text-muted font-normal"}`}
              >
                {/* Tab aktif ditandai coretan stabilo kuning di separuh bawah label,
                    melebar 4px di kiri dan kanan. Muncul dari kiri seperti sedang dicoret. */}
                <span className="relative isolate">
                  {active && (
                    <span
                      key={t.key}
                      aria-hidden="true"
                      className="tab-ink absolute -left-1 -right-1 bottom-0 h-[55%] -z-10 -rotate-1"
                      style={{ borderRadius: "2px 4px 3px 5px" }}
                    />
                  )}
                  {t.label}
                </span>
                <sup className="font-mono text-[0.65rem] sm:text-xs font-normal text-muted opacity-80">
                  {counts[t.key]}
                </sup>
              </button>
            );
          })}
        </div>

        {tab === "work" && (
          <div role="tabpanel" id="panel-work" aria-labelledby="tab-work">
            <p className="mb-4 sm:mb-6 lg:max-w-160 text-sm sm:text-base text-muted leading-[1.8] font-poppins-sans tracking-[0.012em]">
              The companies I&apos;ve worked at, the roles I&apos;ve held, and the products
              I&apos;ve helped build along the way.
            </p>

            {groups.map((g, gi) => (
              <section key={g.place} className="mb-11 last:mb-0">
                <div className="flex items-start gap-3 mb-4">
                  <div
                    className="shrink-0 flex items-center justify-center overflow-hidden rounded-[9px] border border-border bg-surface"
                    style={{
                      width: BADGE,
                      height: BADGE,
                    }}
                  >
                    {PLACE_LOGO[g.place] ? (
                      <img
                        className="place-logo"
                        src={PLACE_LOGO[g.place]}
                        alt={g.place}
                        style={{ width: 24, height: 24, objectFit: "contain" }}
                      />
                    ) : (
                      <span
                        className="font-mono font-semibold tracking-[0.04em] text-muted"
                        style={{
                          fontSize: initials(g.place).length > 2 ? "0.62rem" : "0.72rem",
                        }}
                      >
                        {initials(g.place)}
                      </span>
                    )}
                  </div>

                  {/* Lokasi di baris sendiri agar tidak terdesak oleh tanggal. */}
                  <div className="flex flex-col gap-1 w-full min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="m-0 min-w-0 font-poppins-sans text-sm sm:text-base text-foreground">
                        {g.place}
                      </h2>
                      <div className="shrink-0 whitespace-nowrap text-xs sm:text-sm font-poppins-sans text-foreground">
                        {placeSpan(g.roles)}
                      </div>
                    </div>
                    {PLACE_LOCATION[g.place] && (
                      <div className="font-mono text-xs sm:text-sm text-muted leading-[1.4]">
                        {PLACE_LOCATION[g.place]}
                      </div>
                    )}
                  </div>
                </div>

                <div className="relative" style={{ marginLeft: RAIL_X, paddingLeft: ROLE_PAD }}>
                  <span
                    aria-hidden="true"
                    className="absolute bg-border"
                    style={{
                      left: -1,
                      top: DOT_MID,
                      bottom: 0,
                      width: 1,
                    }}
                  />
                  {g.roles.map((t, i) => {
                    const top = gi === 0 && i === 0;

                    return (
                      <div
                        key={t.year}
                        className="relative"
                        style={{ marginBottom: i < g.roles.length - 1 ? ROLE_GAP : 0 }}
                      >
                        <svg
                          className="absolute overflow-visible"
                          style={{
                            left: -(1 + ROLE_PAD + DOT / 2),
                            top: DOT_TOP,
                            width: DOT,
                            height: DOT,
                          }}
                          viewBox="0 0 11 11"
                          fill="none"
                          aria-hidden="true"
                        >
                          {/* Jabatan terbaru memakai lingkaran bulat, lainnya lingkaran coretan. */}
                          {top ? (
                            <circle cx="5.5" cy="5.5" r="3.7" fill={C.green} stroke={C.green} strokeWidth="1.3" />
                          ) : (
                            <path
                              d={RING}
                              stroke={C.muted}
                              strokeWidth="1.3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              fill={C.muted}
                            />
                          )}
                        </svg>

                        <div className="flex items-baseline justify-between gap-3 flex-wrap mb-1">
                          <span className="text-sm sm:text-base text-foreground font-mono leading-tight opacity-90">
                            {t.title}
                          </span>
                          {g.roles.length > 1 && (
                            <span className="shrink-0 font-mono text-xs sm:text-sm text-muted opacity-80">
                              {t.year}
                            </span>
                          )}
                        </div>

                        <p className="m-0 font-poppins-sans text-sm sm:text-base leading-[1.75] tracking-[0.012em] text-muted max-w-155">
                          {t.desc}
                        </p>

                        {t.skills.length > 0 && (
                          <ul className="flex flex-wrap gap-2 m-0 mt-4 p-0 list-none max-w-155">
                            {t.skills.map((s) => (
                              <li
                                key={s}
                                className="py-1.5 px-3 font-mono text-xs sm:text-[0.805rem] leading-none text-muted rounded-md border border-border bg-transparent"
                              >
                                {s}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {tab === "stack" && (
          <div role="tabpanel" id="panel-stack" aria-labelledby="tab-stack">
            <SkillList groups={skillGroups} title={null} />
          </div>
        )}

        {tab === "projects" && (
          <div role="tabpanel" id="panel-projects" aria-labelledby="tab-projects">
            <ProjectsGrid />
          </div>
        )}
      </div>
    </div>
  );
}
