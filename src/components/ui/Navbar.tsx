"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

const navLinks = [
  { name: "// About", href: "#about" },
  { name: "// Skills", href: "#skills" },
  { name: "// Projects", href: "#projects" },
  { name: "// Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-black/60 backdrop-blur-md border-b border-cyan-500/20 py-4 shadow-[0_4px_30px_rgba(0,240,255,0.1)]" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 rounded bg-cyan-500/10 border border-cyan-500/50 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-cyan-500/20 animate-pulse" />
              <Terminal className="w-4 h-4 text-cyan-400 relative z-10" />
            </div>
            <span className="font-bold text-white tracking-wider font-mono">
              SYS<span className="text-cyan-500">.</span>OP
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-mono text-zinc-400 hover:text-cyan-400 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyan-400 transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action / Init Button */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-500 bg-white/5 border border-white/10 rounded-md px-2 py-1">
              <kbd className="font-sans px-1 bg-black rounded border border-white/20">Ctrl</kbd> + <kbd className="font-sans px-1 bg-black rounded border border-white/20">K</kbd> to open terminal
            </div>
            
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")} 
              className="relative inline-flex h-9 items-center justify-center overflow-hidden rounded-md bg-cyan-500/10 px-4 py-2 font-mono text-sm font-medium text-cyan-500 text-shadow-sm border border-cyan-500/50 hover:bg-cyan-500 hover:text-black transition-all"
            >
              INITIALIZE_
            </a>
          </div>

        </div>
      </div>
    </motion.header>
  );
}
