"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STATUS_MESSAGES = [
  "INITIALIZING CORE KERNEL...",
  "ESTABLISHING SECURE PROTOCOLS...",
  "SYNCING HOLOGRAPHIC ASSETS...",
  "CALIBRATING NEURAL INTERFACE...",
  "OPTIMIZING TECH STACK...",
  "READY FOR DEPLOYMENT."
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 1000); 
          return 100;
        }
        return prev + 1; // Slower, more deliberate boot
      });
    }, 30); // ~3 seconds total

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const interval = Math.floor(100 / STATUS_MESSAGES.length);
    const newIdx = Math.min(Math.floor(progress / interval), STATUS_MESSAGES.length - 1);
    if (newIdx !== statusIdx) setStatusIdx(newIdx);
  }, [progress, statusIdx]);

  return (
    <AnimatePresence>
      <motion.div 
        key="boot"
        initial={{ opacity: 1 }}
        exit={{ 
          opacity: 0, 
          scale: 1.1,
          filter: "blur(20px)",
          transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
        }}
        className="fixed inset-0 z-[10000] bg-background flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Futuristic Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.1)_0%,transparent_70%)]" />
        <div className="absolute inset-0 grid-overlay opacity-20" />
        
        {/* Animated Scanning Line */}
        <motion.div 
          initial={{ top: "-10%" }}
          animate={{ top: "110%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent z-10 opacity-50 shadow-[0_0_15px_var(--primary)]"
        />

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-20 flex flex-col items-center"
        >
          {/* Logo with Glitch & Glow */}
          <div className="relative mb-12">
            <motion.div 
              animate={{ 
                textShadow: [
                  "0 0 10px rgba(var(--primary-rgb),0.5)",
                  "0 0 20px rgba(var(--primary-rgb),0.8)",
                  "0 0 10px rgba(var(--primary-rgb),0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl md:text-8xl font-syne font-black tracking-[0.2em] text-foreground flex items-center justify-center gap-6"
            >
              NEXUS
            </motion.div>
            <motion.div 
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 3 }}
              className="absolute inset-0 text-6xl md:text-8xl font-syne font-black tracking-[0.2em] text-primary/30 mix-blend-screen translate-x-1"
            >
              NEXUS
            </motion.div>
          </div>
          
          {/* Progress Section */}
          <div className="w-80 space-y-6">
            <div className="flex justify-between items-end font-mono text-[10px] uppercase tracking-widest text-t-muted">
              <span>{STATUS_MESSAGES[statusIdx]}</span>
              <span className="text-primary font-black">{progress}%</span>
            </div>
            
            <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[2px]">
              <motion.div 
                className="h-full bg-primary rounded-full relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-white/30 blur-sm" />
              </motion.div>
            </div>

            <div className="flex justify-center gap-1">
              {[...Array(20)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-1 h-3 rounded-sm transition-all duration-300 ${
                    i / 20 < progress / 100 ? "bg-primary glow-box" : "bg-white/5"
                  }`} 
                />
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 text-[10px] uppercase tracking-[0.5em] font-bold text-t-muted opacity-40"
          >
            Digital Identity System v2.6
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
