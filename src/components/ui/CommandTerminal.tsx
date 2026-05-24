"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, ChevronRight } from "lucide-react";

type CommandLog = {
  type: "input" | "output" | "error" | "system";
  content: string;
};

export function CommandTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<CommandLog[]>([
    { type: "system", content: "SYSTERM v2.4.1 online." },
    { type: "system", content: "Type 'help' to see available commands." },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Auto-focus and scroll to bottom
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    
    if (trimmed === "") return;

    setLogs((prev) => [...prev, { type: "input", content: cmd }]);

    switch (trimmed) {
      case "help":
        setLogs((prev) => [
          ...prev,
          { type: "output", content: "Available commands:" },
          { type: "output", content: "  about    - Initialize About sequence" },
          { type: "output", content: "  projects - Access databanks of engineered systems" },
          { type: "output", content: "  skills   - View technical weapon cache" },
          { type: "output", content: "  contact  - Open communication channel" },
          { type: "output", content: "  clear    - Clear terminal output" },
          { type: "output", content: "  exit     - Close terminal overlay" },
        ]);
        break;
      case "about":
        document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        setLogs((prev) => [...prev, { type: "output", content: "Executing protocol: ABOUT. Routing to sector..." }]);
        setIsOpen(false);
        break;
      case "projects":
        document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
        setLogs((prev) => [...prev, { type: "output", content: "Executing protocol: PROJECTS. Routing to sector..." }]);
        setIsOpen(false);
        break;
      case "skills":
        document.querySelector("#skills")?.scrollIntoView({ behavior: "smooth" });
        setLogs((prev) => [...prev, { type: "output", content: "Executing protocol: SKILLS. Routing to sector..." }]);
        setIsOpen(false);
        break;
      case "contact":
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
        setLogs((prev) => [...prev, { type: "output", content: "Executing protocol: CONTACT. Routing to sector..." }]);
        setIsOpen(false);
        break;
      case "clear":
        setLogs([]);
        break;
      case "exit":
        setIsOpen(false);
        break;
      case "sudo":
        setLogs((prev) => [...prev, { type: "error", content: "PERMISSION DENIED: You do not have root access." }]);
        break;
      default:
        setLogs((prev) => [...prev, { type: "error", content: `Command not found: ${trimmed}. Type 'help' for a list of commands.` }]);
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-3xl rounded-xl border border-cyan-500/30 bg-black/90 shadow-[0_0_50px_rgba(0,240,255,0.1)] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-cyan-500/20 bg-cyan-900/10 px-4 py-2">
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono text-cyan-400">root@arshad-portfolio:~</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Terminal Body */}
            <div 
              ref={scrollRef}
              className="flex-1 p-4 h-[400px] overflow-y-auto font-mono text-sm leading-relaxed"
            >
              <div className="space-y-2">
                {logs.map((log, index) => (
                  <div key={index} className="flex items-start gap-2">
                    {log.type === "input" && <span className="text-cyan-500 shrink-0">{"❯"}</span>}
                    <span className={`
                      ${log.type === "system" ? "text-fuchsia-400" : ""}
                      ${log.type === "error" ? "text-red-400" : ""}
                      ${log.type === "output" ? "text-zinc-300" : ""}
                      ${log.type === "input" ? "text-white" : ""}
                    `}>
                      {log.content}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Input Line */}
              <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2">
                <span className="text-cyan-500 shrink-0">{"❯"}</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent text-white outline-none caret-cyan-500"
                  spellCheck={false}
                  autoComplete="off"
                />
              </form>
            </div>
            
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
