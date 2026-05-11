"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Edit3, CheckCircle2 } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";
import { useEditMode } from "./EditModeContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { isEditMode, toggleEditMode, canEdit } = useEditMode();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-overlay backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold tracking-wider font-syne flex items-center gap-2 text-foreground hover:text-primary transition-colors">
          <span className="w-3 h-3 bg-primary rounded-full glow-box"></span>
          NEXUS
        </a>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="/" className="hover:text-primary transition-colors text-t-secondary">Home</a>
          <a href="/journey" className="hover:text-primary transition-colors text-t-secondary">Journey</a>
          <a href="/members" className="hover:text-primary transition-colors text-t-secondary">Directory</a>
          <a href="/id-cards" className="hover:text-primary transition-colors text-t-secondary">ID Cards</a>
          <a href="/sessions" className="hover:text-primary transition-colors text-t-secondary">Sessions</a>
          
          <ThemeSwitcher />

          <a href="/auth" className="px-5 py-2.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-hover transition-all duration-300 transform hover:scale-105 inline-block text-center shadow-lg shadow-primary/20">
            Portal
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
