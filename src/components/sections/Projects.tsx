"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Code, Folder } from "lucide-react";
import React, { useRef } from "react";
import { GlassCard } from "@/components/ui/GlassCard";

const projects = [
  {
    title: "Project Alpha",
    description: "A futuristic AI-powered trading terminal with real-time WebSocket data, 3D visualizations, and predictive analytics using machine learning models.",
    tech: ["Next.js", "Python", "FastAPI", "Three.js", "WebSockets"],
    github: "#",
    live: "#",
    image: "bg-gradient-to-br from-cyan-900 to-black",
  },
  {
    title: "Neural Engine",
    description: "Distributed microservices architecture for processing large-scale datasets, featuring an interactive WebGL dashboard for live process monitoring.",
    tech: ["React", "Express.js", "Docker", "PostgreSQL", "Redis"],
    github: "#",
    live: "#",
    image: "bg-gradient-to-tr from-fuchsia-900 to-black",
  },
  {
    title: "Cyber Vault",
    description: "Secure, decentralized file storage system utilizing blockchain technology with an immersive 3D interface for file management and sharing.",
    tech: ["Solidity", "Ethers.js", "React", "Node.js", "IPFS"],
    github: "#",
    live: "#",
    image: "bg-gradient-to-bl from-emerald-900 to-black",
  },
];

function TiltCard({ project }: { project: typeof projects[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useMotionTemplate`calc(${mouseYSpring} * -15deg)`;
  const rotateY = useMotionTemplate`calc(${mouseXSpring} * 15deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full h-full rounded-2xl transition-transform duration-200 ease-out"
    >
      <GlassCard glow className="h-full flex flex-col justify-between overflow-hidden group">
        {/* Abstract Image Background */}
        <div className={`absolute inset-0 ${project.image} opacity-20 transition-opacity duration-300 group-hover:opacity-40`} style={{ transform: "translateZ(20px)" }} />
        
        <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
          <div className="flex justify-between items-start mb-6">
            <Folder className="w-10 h-10 text-cyan-500" />
            <div className="flex gap-4">
              <a href={project.github} className="text-zinc-400 hover:text-cyan-400 transition-colors">
                <Code className="w-6 h-6" />
              </a>
              <a href={project.live} className="text-zinc-400 hover:text-cyan-400 transition-colors">
                <ExternalLink className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
          
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">
            {project.description}
          </p>
        </div>
        
        <div className="relative z-10 mt-auto" style={{ transform: "translateZ(30px)" }}>
          <ul className="flex flex-wrap text-xs font-mono text-zinc-500 gap-3">
            {project.tech.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative w-full py-32 overflow-hidden bg-black/95">
      <div className="container mx-auto px-4">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Project <span className="text-cyan-500">Showcase</span>
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent mt-4" />
          </div>
          <p className="mt-4 text-zinc-400 max-w-2xl">
            Some of the complex systems and secure environments I've engineered. Features interactive 3D tilt effects on hover.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "1000px" }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="h-[400px]"
            >
              <TiltCard project={project} />
            </motion.div>
          ))}
        </div>
        
        {/* Archive Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a href="#" className="inline-flex items-center gap-2 text-sm font-mono text-cyan-400 hover:text-cyan-300 transition-colors border-b border-transparent hover:border-cyan-400 pb-1">
            Access Full Project Archive.exe <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

function ArrowRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
