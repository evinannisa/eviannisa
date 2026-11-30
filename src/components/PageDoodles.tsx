"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Mark = {
  top: string;
  left?: string;
  right?: string;
  w: number;
  box: string;
  paths: string[];
  ink?: string;
  sw?: number;
  hide?: string;
  className?: string;
};

// Bintang ungu.
const STAR = "M20.0,6.0 L23.5,15.3 L33.3,15.8 L25.6,22.0 L28.2,31.3 L20.0,25.9 L11.8,31.3 L14.4,22.0 L6.7,15.8 L16.5,15.3 Z";
// Ungu di mode gelap. Di mode terang memakai --star-bottom-ink (lihat index.css).
const STAR_INK = "var(--star-bottom-ink, var(--purple-color))";

const MARKS: Mark[] = [
  // Pita atas. Bintang abu-abu di kanan atas.
  {
    top: "26%",
    right: "10%",
    w: 22,
    box: "0 0 40 40",
    paths: [
      "M20.0,5.0 L23.7,14.9 L34.3,15.4 L26.0,21.9 L28.8,32.1 L20.0,26.3 L11.2,32.1 L14.0,21.9 L5.7,15.4 L16.3,14.9 Z",
    ],
    // Abu-abu di mode gelap. Di mode terang memakai --star-top-ink (lihat index.css).
    ink: "var(--star-top-ink, var(--muted-color))",
    // Di tablet sedikit lebih tinggi.
    className: "sm:max-lg:!top-[18%]",
  },
  // Sisi kiri
  // Sisi kanan
  {
    top: "84%",
    right: "12%",
    w: 34,
    box: "0 0 40 40",
    paths: [STAR],
    ink: STAR_INK,
    // Disembunyikan di HP.
    hide: "hidden sm:block",
    // Di tablet digeser lebih ke kiri.
    className: "sm:max-lg:!right-[22%]",
  },
  // Pita bawah. Titik tengahnya di tengah halaman (lebar 30px, jadi digeser 15px).
  {
    top: "90%",
    left: "calc(50% - 15px)",
    w: 30,
    box: "0 0 40 20",
    paths: ["M6,10 L8,10", "M18,14 L20,14", "M30,10 L32,10"],
    sw: 2.6,
    hide: "hidden sm:block",
    className: "md:max-lg:!left-[15%] md:max-lg:!top-[84%]",
  },
];

export function PageDoodles() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context((self) => {
      const paths = self.selector!(".pd-draw") as SVGPathElement[];

      paths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(paths, { strokeDashoffset: 0 });
        return;
      }

      gsap
        .timeline({ delay: 0.5 })
        .to(paths, {
          strokeDashoffset: 0,
          duration: 0.45,
          ease: "power1.inOut",
          stagger: 0.04,
        })
        .add(() => {
          gsap.to(self.selector!(".pd-mark"), {
            y: -6,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: { each: 0.28, from: "random" },
          });
        });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
      {MARKS.map((m, i) => (
        <svg
          key={i}
          className={`pd-mark absolute ${m.hide ?? ""} ${m.className ?? ""}`}
          style={{ top: m.top, left: m.left, right: m.right, width: m.w }}
          viewBox={m.box}
          fill="none"
          stroke={m.ink ?? "var(--muted-color)"}
          strokeWidth={m.sw ?? 1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
        >
          {m.paths.map((d, j) => (
            <path key={j} className="pd-draw" d={d} />
          ))}
        </svg>
      ))}
    </div>
  );
}
