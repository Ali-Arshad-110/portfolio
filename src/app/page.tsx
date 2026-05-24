import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { DevToolsProtection } from "devtools-guardian";
export default function Home() {
  return (
    <DevToolsProtection>
      <main className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500/30">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </DevToolsProtection>
  );
}
