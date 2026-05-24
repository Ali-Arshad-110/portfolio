"use client";

import { motion } from "framer-motion";
import { Send, Mail, MapPin, TerminalSquare } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
  };

  return (
    <section id="contact" className="relative w-full py-32 overflow-hidden bg-black text-white">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-black to-black opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Establish <span className="text-cyan-500">Connection</span>
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          </div>
          <p className="mt-4 text-zinc-400 max-w-xl mx-auto">
            System ready to receive inbound transmissions. Reach out to initialize a new project, request databanks, or just verify network ping.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <GlassCard glow className="p-8 border-cyan-500/30">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <TerminalSquare className="text-cyan-500" /> Comm Protocol
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-sm text-zinc-500 font-mono">PRIMARY_EMAIL</h4>
                    <p className="text-lg text-white">arshad@futuretech.dev</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-fuchsia-400" />
                  </div>
                  <div>
                    <h4 className="text-sm text-zinc-500 font-mono">LOCATION_COORDS</h4>
                    <p className="text-lg text-white">San Francisco, CA / Global Mesh</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            <div className="grid grid-cols-2 gap-4">
               {["GitHub", "LinkedIn", "Twitter", "Discord"].map((social, i) => (
                 <a key={i} href="#" className="flex items-center justify-center py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all group">
                   <span className="text-sm font-mono text-zinc-400 group-hover:text-cyan-400 transition-colors">/{social.toLowerCase()}</span>
                 </a>
               ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassCard className="p-8 border-white/10 relative overflow-hidden">
               <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
               
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="space-y-2">
                   <label htmlFor="name" className="text-sm font-mono text-zinc-400">{'<identifier>'}</label>
                   <input 
                     type="text" 
                     id="name" 
                     placeholder="Enter name"
                     className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all font-sans"
                     required
                   />
                 </div>

                 <div className="space-y-2">
                   <label htmlFor="email" className="text-sm font-mono text-zinc-400">{'<reply_address>'}</label>
                   <input 
                     type="email" 
                     id="email" 
                     placeholder="Enter email"
                     className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all font-sans"
                     required
                   />
                 </div>

                 <div className="space-y-2">
                   <label htmlFor="message" className="text-sm font-mono text-zinc-400">{'<payload>'}</label>
                   <textarea 
                     id="message" 
                     rows={5}
                     placeholder="Enter message content"
                     className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all font-sans resize-none"
                     required
                   />
                 </div>

                 <button 
                   type="submit"
                   className="w-full group relative flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-cyan-500/10 border border-cyan-500/50 px-8 py-4 text-sm font-bold text-cyan-400 transition-all hover:bg-cyan-500 hover:text-black"
                 >
                   <span className="relative z-10 flex items-center gap-2">
                     Transmit Data <Send className="h-4 w-4" />
                   </span>
                 </button>
               </form>
            </GlassCard>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
