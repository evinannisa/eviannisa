"use client";

import { useTheme } from "@/components/ThemeProvider";
import SkillConstellation from "@/components/SkillConstellation";
import { PageDoodles } from "@/components/PageDoodles";
import { Mail } from "lucide-react";
import { BehanceIcon, GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { useEffect, useRef } from "react";
import { EMAIL_HREF } from "@/components/FloatingContacts";

// Jarak garis buku (lihat .notebook di index.css) dan jarak garis dari baseline teks.
const LINE = 32;
const LINE_GAP = 11;
// Jarak garis buku paling atas dari bawah navbar di desktop.
const NAV_LINE_GAP = 0;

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

export default function Home() {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const baseRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Konten diletakkan di tengah layar, jadi posisi paragraf ikut berubah. Garis buku
  // digeser agar selalu tepat di bawah baris teks.
  //
  // Di desktop navbar punya latar, sehingga garis paling atas bisa jatuh di balik navbar dan
  // navbar tampak terlalu tinggi. Karena itu di desktop garis dikunci tepat di bawah navbar,
  // lalu konten yang digeser sedikit (paling jauh setengah jarak garis) agar teks tetap di atas garis.
  useEffect(() => {
    const section = sectionRef.current;
    const base = baseRef.current;
    const content = contentRef.current;
    if (!section || !base || !content) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    // Posisi baseline tanpa geseran yang sedang dipakai.
    let shift = 0;

    const align = () => {
      const sectionTop = section.getBoundingClientRect().top;
      const y = base.getBoundingClientRect().top - sectionTop - shift;
      const nav = document.querySelector("nav");

      if (desktop.matches && nav) {
        const navBottom = nav.getBoundingClientRect().bottom - (sectionTop + window.scrollY);
        const lineAt = navBottom + NAV_LINE_GAP;
        const off = (((lineAt - (LINE - 1)) % LINE) + LINE) % LINE;
        let next = (((lineAt - LINE_GAP - y) % LINE) + LINE) % LINE;
        if (next > LINE / 2) next -= LINE;
        shift = next;
        section.style.backgroundPositionY = `${off}px`;
      } else {
        shift = 0;
        const off = (((y + LINE_GAP - (LINE - 1)) % LINE) + LINE) % LINE;
        section.style.backgroundPositionY = `${off}px`;
      }
      content.style.translate = shift ? `0 ${shift}px` : "";
    };

    align();
    const ro = new ResizeObserver(align);
    ro.observe(section);
    desktop.addEventListener("change", align);
    document.fonts?.ready.then(align);
    return () => {
      ro.disconnect();
      desktop.removeEventListener("change", align);
    };
  }, []);

  // Satu tautan media sosial berbentuk tombol ikon kecil bergaris. Nama tautan tetap dipakai
  // untuk aria-label dan tooltip karena tidak ada teks yang terlihat.
  const socialLink = ({
    label,
    href,
    icon,
  }: {
    label: string;
    href: string;
    icon: React.ReactNode;
  }) => (
    <a
      key={label}
      href={href}
      aria-label={label}
      title={label}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6px",
        border: `1px solid ${C.border}`,
        borderRadius: "9999px",
        color: C.muted,
        textDecoration: "none",
        transition: "all 0.15s",
        height: "fit-content",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#3B82F6";
        e.currentTarget.style.borderColor = "#3B82F6";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = C.muted;
        e.currentTarget.style.borderColor = C.border;
      }}
    >
      {icon}
    </a>
  );

  return (
    <div className="mt-1 lg:mt-0">
      <section
        ref={sectionRef}
        className="min-h-svh flex items-center relative overflow-hidden px-6 pt-20 pb-15 md:px-10 md:pb-20 lg:px-20 lg:pt-30 lg:pb-30 notebook"
        style={{ backgroundColor: C.bg }}
      >
        {/* Doodle yang tersebar di seluruh halaman, di belakang konten */}
        <PageDoodles />

        {/* Garis margin */}
        <div
          className="absolute top-0 bottom-0 left-4 md:left-8 lg:left-16 xl:left-18 w-px bg-blue/15"
          style={{ pointerEvents: "none" }}
        />

        {/* Doodle melayang */}
        <svg
          className="hero-doodle float hidden"
          style={{ top: "4rem", right: "3rem" }}
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M28,4 L30,22 L48,18 L33,29 L43,46 L28,35 L13,46 L23,29 L8,18 L26,22 Z"
            stroke="#e8a838"
            strokeWidth="1.5"
            fill="rgba(232,168,56,0.12)"
            strokeLinejoin="round"
          />
          <path
            d="M49,6 L50,12 L56,10 L51,14 L54,20 L49,15 L44,20 L47,14 L42,10 L48,12 Z"
            stroke="#e05c4a"
            strokeWidth="1.2"
            fill="rgba(224,92,74,0.12)"
            strokeLinejoin="round"
          />
          <path
            d="M6,38 L7,44 L13,42 L9,46 L12,52 L7,47 L2,52 L5,46 L0,42 L6,44 Z"
            stroke="#4a8fa8"
            strokeWidth="1.2"
            fill="rgba(74,143,168,0.12)"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          className="hero-doodle wiggle hidden"
          style={{ bottom: "6rem", right: "7rem", opacity: 0.4 }}
          width="90"
          height="90"
          viewBox="0 0 90 90"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M45,8 C65,6 84,22 84,45 C84,68 67,83 45,83 C23,83 6,67 6,45 C6,24 22,9 45,8 Z"
            stroke="#e05c4a"
            strokeWidth="2"
            strokeDasharray="6 3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        <svg
          className="hero-doodle hidden"
          style={{ top: "33.333%", right: "1.5rem", opacity: 0.3 }}
          width="100"
          height="14"
          viewBox="0 0 100 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2,7 Q12,2 22,7 Q32,12 42,7 Q32,2 42,7 Q52,12 62,7 Q52,2 62,7 Q72,12 82,7 Q72,2 82,7 Q92,12 102,7 Q92,2 102,7 Q112,12 122,7"
            stroke="#4a8fa8"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <svg
          className="hero-doodle hidden"
          style={{ bottom: "18rem", left: "6.5rem", opacity: 0.3 }}
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M28,4 L30,22 L48,18 L33,29 L43,46 L28,35 L13,46 L23,29 L8,18 L26,22 Z"
            stroke="#e8a838"
            strokeWidth="1.5"
            fill="rgba(232,168,56,0.12)"
            strokeLinejoin="round"
          />
          <path
            d="M49,6 L50,12 L56,10 L51,14 L54,20 L49,15 L44,20 L47,14 L42,10 L48,12 Z"
            stroke="#e05c4a"
            strokeWidth="1.2"
            fill="rgba(224,92,74,0.12)"
            strokeLinejoin="round"
          />
          <path
            d="M6,38 L7,44 L13,42 L9,46 L12,52 L7,47 L2,52 L5,46 L0,42 L6,44 Z"
            stroke="#4a8fa8"
            strokeWidth="1.2"
            fill="rgba(74,143,168,0.12)"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          style={{ opacity: 0.3 }}
          // Hanya tampil di HP.
          className="hero-doodle sm:hidden mb-35 bottom-0 right-160"
          width="80"
          height="14"
          viewBox="0 0 80 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2,7 Q12,2 22,7 Q32,12 42,7 Q32,2 42,7 Q52,12 62,7 Q52,2 62,7 Q72,12 82,7 Q72,2 82,7 Q92,12 102,7"
            stroke={theme === "dark" ? C.green : "#B4A899"}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <div className="scroll-hint">
          <span className="hidden">scroll</span>
          <i></i>
        </div>

        {/* `lg:px-4` menyamakan sisi kiri dan kanan konten dengan isi navbar (tombol resume dan
            tombol tema), yang juga memakai max-w-5xl dengan padding 16px. */}
        <div
          ref={contentRef}
          className="max-w-5xl mx-auto w-full lg:px-4 grid-cols-1 grid min-[850px]:max-lg:grid-cols-[3fr_2fr] min-[850px]:max-lg:gap-10 lg:grid-cols-[1fr_auto] items-center relative z-10"
        >
          {/* Mulai 850px profil dan rasi bintang bersebelahan: 60:40 di 850–1023px,
              layout desktop mulai 1024px. */}
          {/* ── kiri ── */}
          <div className="mb-14 min-[850px]:mb-0">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative shrink-0" style={{ width: 72, height: 72 }}>
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 72 72"
                  fill="none"
                >
                  <path
                    d="M36,3 C54,2 69,15 69,36 C69,57 55,69 36,69 C17,69 3,56 3,36 C3,16 18,3 36,3 Z"
                    stroke={C.green}
                    strokeWidth="1.5"
                    strokeDasharray="5 3"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                <img
                  src="/assets/images/foto.jpg"
                  alt="Profile"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    objectFit: "cover",
                    filter: "grayscale(15%)",
                  }}
                />
              </div>
              <div className="relative">
                <div
                  className="text-xl sm:text-2xl"
                  style={{
                    fontFamily: "'Caveat', cursive",
                    fontWeight: 700,
                    color: C.fg,
                  }}
                >
                  Evi Nur Annisa
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.785rem",
                    color: C.muted,
                  }}
                >
                  {/* Coretan stabilo, pink di HP dan ungu di tablet serta desktop. Di mode terang
                      warnanya sama dengan tombol game (--teal-color). Posisinya
                      di bekas garis gelombang (mulai 48px dari kiri, lebar 40px) dan menutupi
                      separuh bawah teks. */}
                  <span className="relative inline-block isolate">
                    <span
                      aria-hidden="true"
                      className="absolute left-12 w-10 bottom-0 h-[55%] -z-10 -rotate-2 bg-[#f778ba] sm:bg-purple sm:[.light_&]:bg-teal"
                      style={{
                        opacity: 0.3,
                        borderRadius: "2px 4px 3px 5px",
                      }}
                    />
                    Software Engineer
                  </span>
                </div>
              </div>
            </div>

            {/* Headline */}
            <p
              style={{
                fontFamily: "var(--font-poppins-sans)",
                // Tinggi baris sama dengan jarak garis buku agar setiap baris teks
                // jatuh di atas garis, berapa pun ukuran font-nya.
                lineHeight: `${LINE}px`,
                letterSpacing: "0.012em",
                color: C.muted,
              }}
              className="mb-7 lg:max-w-150 text-sm sm:text-base"
            >
              {/* Penanda baseline baris pertama untuk menyelaraskan garis buku. */}
              <span ref={baseRef} aria-hidden="true" className="inline-block h-0 w-0" />
              I build things, learn new stuff, and turn little ideas into something real.{" "}
              <br className="hidden lg:block" />
              I’m always curious and always trying something new.{" "}
              <br className="hidden lg:block" />
              This is my own space for the things I’ve been working on.
            </p>

            {/* Status di atas media sosial. Di 640–849px keduanya sejajar dalam satu baris. */}
            <div className="flex flex-col items-start gap-6 sm:max-[850px]:flex-row sm:max-[850px]:items-center sm:max-[850px]:justify-between">
              {/* Ikon media sosial dalam satu baris. */}
              <div className="flex gap-1.5 flex-wrap items-center">
                <svg
                  className="block shrink-0 -my-2"
                  style={{ opacity: 0.4 }}
                  width="48"
                  height="38"
                  viewBox="0 0 48 38"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4,19 Q19,5 36,17"
                    stroke={C.fg}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M31,11 L36,17 L29,19"
                    stroke={C.fg}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
                {[
                  {
                    label: "Behance",
                    href: "https://www.behance.net/evinurannisa",
                    icon: <BehanceIcon />,
                  },
                  { label: "GitHub", href: "https://github.com/eviannisaa", icon: <GitHubIcon /> },
                  {
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/evinannisa",
                    icon: <LinkedInIcon />,
                  },
                  {
                    label: "Email",
                    href: EMAIL_HREF,
                    icon: <Mail size={16} strokeWidth={2} aria-hidden="true" />,
                  },
                ].map(socialLink)}
              </div>
              {/* Status selalu di urutan pertama. */}
              <div
                className="order-first inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600/[6%] border border-blue-600/5 rounded text-blue-500 [.light_&]:bg-teal/3 [.light_&]:border-teal/3 [.light_&]:text-[#a07a2c]"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.805rem",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 [.light_&]:bg-purple animate-pulse inline-block" />
                Available for New Opportunities
              </div>
            </div>
          </div>

          {/* ── kanan ── */}
          {/* Rasi bintang Orion berisi skill. Mulai 1024px dibuat absolute agar tidak
              memengaruhi tinggi baris, dan sejajar dengan tengah kolom kiri. */}
          <div className="hidden sm:flex justify-center lg:justify-end lg:relative lg:self-stretch">
            <div className="lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
              <SkillConstellation />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
