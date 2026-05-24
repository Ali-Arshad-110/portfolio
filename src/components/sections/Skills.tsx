"use client";

import { motion } from "framer-motion";
import { Skills3D } from "@/components/3d/SkillNodes";

export function Skills() {
  return (
    <section id="skills" className="relative w-full py-32 overflow-hidden bg-black">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Technical <span className="text-cyan-500">Arsenal</span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            Interactive visualization of core technologies and frameworks utilized in building high-performance systems.
            Hover over nodes to inspect.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full max-w-5xl mx-auto rounded-3xl border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden"
        >
          <div className="p-4 border-b border-white/10 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="ml-4 text-xs font-mono text-zinc-500">
              skills_matrix_visualizer.exe
            </div>
            <div className="ml-auto flex items-center gap-2 text-xs font-mono text-cyan-500 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-cyan-500" />
              Live Feed
            </div>
          </div>

          {/* 3D Canvas Container */}
          <div className="relative">
            <Skills3D />

            {/* Overlay scanning effect */}
            <div className="absolute inset-0 pointer-events-none border-t border-cyan-500/20 bg-gradient-to-b from-cyan-500/5 to-transparent h-32 animate-[scan_4s_ease-in-out_infinite]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
