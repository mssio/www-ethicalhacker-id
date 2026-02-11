"use client";

import { useState, useEffect } from "react";

export default function ComingSoon() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030303] text-white">
      {/* Animated gradient background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(56, 189, 248, 0.15), transparent 40%)`,
        }}
      />

      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Floating orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 motion-safe:animate-pulse motion-reduce:animate-none rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 motion-safe:animate-pulse motion-reduce:animate-none rounded-full bg-violet-500/10 blur-3xl [animation-delay:1s]" />
        <div className="absolute right-1/3 top-1/2 h-48 w-48 motion-safe:animate-pulse motion-reduce:animate-none rounded-full bg-emerald-500/10 blur-3xl [animation-delay:2s]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        {/* Logo / Brand */}
        <div className="mb-8 flex items-center gap-2">
          <div className="relative flex h-10 w-10 items-center justify-center">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 opacity-80" />
            <span className="relative font-mono text-lg font-bold text-white">
              {"</>"}
            </span>
          </div>
          <span className="font-mono text-xl font-semibold tracking-tight">
            Ethical <span className="text-cyan-400">Hacker</span>
          </span>
        </div>

        {/* Main heading with glitch effect */}
        <h1 className="group relative mb-4 text-center text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
              COMING
            </span>
            <span className="absolute -inset-x-2 -inset-y-4 bg-gradient-to-r from-cyan-400/0 via-cyan-400/30 to-cyan-400/0 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100" />
          </span>
          <br />
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              SOON
            </span>
            <span className="absolute -inset-x-2 -inset-y-4 bg-gradient-to-r from-violet-400/0 via-violet-400/30 to-violet-400/0 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100" />
          </span>
        </h1>

        {/* Tagline */}
        <p className="mb-12 max-w-lg text-center text-lg text-zinc-400 sm:text-xl">
          Exploring the future of technology, one line of code at a time.
        </p>

        {/* Tech stack badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {["AI/ML", "Web Dev", "Cloud", "Security", "DevOps"].map((tech) => (
            <span
              key={tech}
              className="group relative overflow-hidden rounded-full border border-zinc-800 bg-zinc-950/50 px-4 py-1.5 text-sm text-zinc-400 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/50 hover:text-cyan-400"
            >
              <span className="relative z-10">{tech}</span>
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </span>
          ))}
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-cyan-500/30" />
      <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-cyan-500/30" />
      <div className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-cyan-500/30" />
      <div className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-cyan-500/30" />
    </div>
  );
}
