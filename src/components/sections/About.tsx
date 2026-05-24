"use client";

import { motion } from "framer-motion";
import { Hologram } from "@/components/3d/Hologram";
import { GlassCard } from "@/components/ui/GlassCard";

const timelineEvents = [
  {
    year: "2026",
    title: "AI/ML development",
    company: "Gen-AI , Agent-AI",
    description: "Fully focus on creating Data Scientist so I has been learn puyhon , sql , NumPy etc",
  },
  {
    year: "2022-2026",
    title: "Complete B.tech in Computer Science",
    company: "Dr. APJ Abdul Kalam Technical University, Lucknow ",
    description: "I am currently completing my B.tech in Computer Science from Dr. APJ Abdul Kalam Technical University, Lucknow with the CGPA of 8.0",
  },
  {
    year: "2025",
    title: "DSA in Python",
    company: "Self",
    description: "Started DSA in Python from the resources like freecodecamp, youtube, and etc.",
  },
  {
    year: "2024",
    title: "MERN DEV",
    company: "Self",
    description: "I started learning MERN development from the resources like freecodecamp, youtube, and etc.",
  },
  {
    year: "2023",
    title: "Start Front-End Development",
    company: "Self",
    description: "I started learning web development from the resources like freecodecamp, youtube, and etc.",
  },
  {
    year: "2022",
    title: "Complete 12th ",
    company: "Jesus and Marry I.C.N",
    description: "I have completed my 12th with the stream of PCM (Physics, Chemistry, and Mathematics) from Jesus and Marry I.C.N.",
  },
];

export function About() {
  return (
    <section id="about" className="relative w-full py-32 overflow-hidden bg-black/95">
      <div className="container mx-auto px-4">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            System <span className="text-cyan-500">Identity</span>
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Hologram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <GlassCard glow className="relative border-cyan-500/20 bg-black/50 overflow-hidden">
              <div className="absolute top-0 left-0 w-full p-4 border-b border-cyan-500/20 bg-cyan-500/5 font-mono text-xs text-cyan-400">
                &gt; USER_PROFILE_RENDER.EXE
              </div>
              <div className="pt-12">
                <Hologram />
              </div>
            </GlassCard>

            <div className="mt-8 text-zinc-400 text-lg leading-relaxed px-4">
              <p className="mb-4">
                I am a futuristic developer bridging the gap between design and functionality.
                My expertise lies in building high-performance, immersive web applications
                using <span className="text-cyan-400">React</span>, <span className="text-cyan-400">Three.js</span>, and <span className="text-cyan-400">AI technologies</span>.
              </p>
              <p>
                When I'm not coding, I'm exploring the latest advancements in artificial intelligence
                and pushing the limits of what's possible on the web.
              </p>
            </div>
          </motion.div>

          {/* Right: Timeline */}
          <div className="relative pl-8 sm:pl-0">
            {/* Timeline vertical line */}
            <div className="absolute left-[39px] sm:left-[50px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-500/80 via-cyan-500/20 to-transparent" />

            <div className="flex flex-col gap-8">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative pl-16 sm:pl-24"
                >
                  {/* Glowing Node */}
                  <div className="absolute left-[31px] sm:left-[42px] top-6 h-4 w-4 rounded-full bg-cyan-500 shadow-[0_0_15px_theme('colors.cyan.500')] z-10" />

                  <GlassCard className="transition-transform hover:-translate-y-1 hover:border-cyan-500/30">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold text-white">{event.title}</h3>
                      <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm font-mono">
                        {event.year}
                      </span>
                    </div>
                    <h4 className="text-zinc-500 mb-4">{event.company}</h4>
                    <p className="text-zinc-400">{event.description}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
