"use client";

import { useState } from "react";
import { PcBuilder } from "@/components/PcBuilder";

// Game tangkap serangga (src/components/BugCatcher.tsx) belum ditampilkan.
// Ganti <PcBuilder /> dengan <BugCatcher /> untuk menampilkannya.
export default function Fun() {
  // Bernilai true setelah proses BIOS selesai.
  const [lit, setLit] = useState(false);

  return (
    <div className="relative mt-8 bg-background min-h-screen">
      <div className="px-6 pt-12 pb-6 max-w-5xl mx-auto">
        {/* Di HP judul rata tengah, di tablet dan desktop rata kiri. */}
        <h1 className="font-caveat text-[clamp(2rem,4vw,2.8rem)] font-bold text-foreground m-0 max-md:text-center">
          Build a PC
        </h1>
        <p
          className={`md:max-w-160 text-muted leading-[1.8] font-poppins-sans tracking-[0.012em] ${lit ? "text-base" : "text-sm sm:text-base"}`}
        >
          {/* Setelah PC menyala, kalimat pembuka diganti ucapan selamat. */}
          {lit
            ? "It's alive! Every part is in place, and the PC you built is up and running. Take a look at it from every angle, or drag to explore it yourself."
            : "I spend my days building software, so here's a chance to build the machine it runs on, one part at a time."}
        </p>
      </div>

      <div className="px-6 pb-8 max-w-5xl mx-auto">
        <PcBuilder onLitChange={setLit} />
      </div>
    </div>
  );
}
