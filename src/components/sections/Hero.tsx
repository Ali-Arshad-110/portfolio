"use client";

import { motion } from "framer-motion";
import { Background } from "@/components/3d/Background";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowRight, Code, Terminal, Cpu } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Background />

      {/* Content Overlay */}
      <div className="z-10 container mx-auto flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Status Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-400 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
            </span>
            System Online
          </div>

          <h1 className="mb-4 bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl">
            Ali Arshad <span className="text-cyan-500">.</span>
          </h1>
          <h2 className="mb-8 max-w-2xl text-lg font-medium text-zinc-400 sm:text-2xl">
            Futuristic Full-Stack Developer & AI Innovator building the next generation of web applications.
          </h2>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="group relative flex items-center gap-2 overflow-hidden rounded-lg bg-cyan-500 px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-cyan-400">
              <span className="relative z-10 flex items-center gap-2">
                Deploy System <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer" />
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-black/50 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10">
              View Databanks
            </button>
          </div>
        </motion.div>

        {/* Feature Cards below hero */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-20 grid w-full max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3"
        >
          <GlassCard glow className="flex flex-col items-center justify-center p-6 text-center group hover:border-cyan-500/50">
            <Terminal className="mb-4 h-8 w-8 text-cyan-400 opacity-70 group-hover:opacity-100 transition-opacity" />
            <h3 className="mb-2 font-semibold text-white">Frontend Architecture</h3>
            <p className="text-sm text-zinc-400">High-performance applications with React, Next.js & WebGL.</p>
          </GlassCard>
          <GlassCard glow className="flex flex-col items-center justify-center p-6 text-center group hover:border-fuchsia-500/50">
            <Code className="mb-4 h-8 w-8 text-fuchsia-400 opacity-70 group-hover:opacity-100 transition-opacity" />
            <h3 className="mb-2 font-semibold text-white">Backend Systems</h3>
            <p className="text-sm text-zinc-400">Scalable APIs and real-time microservices architecture.</p>
          </GlassCard>
          <GlassCard glow className="flex flex-col items-center justify-center p-6 text-center group hover:border-emerald-500/50">
            <Cpu className="mb-4 h-8 w-8 text-emerald-400 opacity-70 group-hover:opacity-100 transition-opacity" />
            <h3 className="mb-2 font-semibold text-white">AI Integration</h3>
            <p className="text-sm text-zinc-400">LLM implementations and intelligent automated workflows.</p>
          </GlassCard>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="mb-2 text-xs font-mono text-zinc-500 uppercase tracking-widest">Scroll</span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-cyan-500/50 to-transparent" />
      </motion.div>
    </section>
  );
}
