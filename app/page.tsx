"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ScrollingMarquee from "@/components/ScrollingMarquee";
import FeaturesGrid from "@/components/FeaturesGrid";
import AnimatedStats from "@/components/AnimatedStats";
import FloatingBackground from "@/components/FloatingBackground";
import CustomCursor from "@/components/CustomCursor";
import ChatWidget from "@/components/ChatWidget";
import BootSequence from "@/components/BootSequence";
import CountdownTimer from "@/components/CountdownTimer";
import FutureVision from "@/components/FutureVision";
import PastSessions from "@/components/PastSessions";
import Footer from "@/components/Footer";
import EditableSection from "@/components/EditableSection";
import { useEditMode } from "@/components/EditModeContext";

export default function Home() {
  const [bootComplete, setBootComplete] = useState(false);
  const { sections } = useEditMode();

  // Set the next session to 7 days from now
  const nextSessionDate = new Date();
  nextSessionDate.setDate(nextSessionDate.getDate() + 7);

  const sectionMap: Record<string, React.ReactNode> = {
    hero: <HeroSection />,
    countdown: (
      <div className="max-w-7xl mx-auto px-6 w-full -mt-10 relative z-20 mb-20">
        <CountdownTimer targetDate={nextSessionDate.toISOString()} />
      </div>
    ),
    marquee: <ScrollingMarquee />,
    features: <FeaturesGrid />,
    vision: <FutureVision />,
    sessions: <PastSessions />,
    stats: <AnimatedStats />,
  };

  return (
    <main className="min-h-screen relative flex flex-col bg-background overflow-x-hidden">
      <AnimatePresence>
        {!bootComplete && (
          <BootSequence onComplete={() => setBootComplete(true)} />
        )}
      </AnimatePresence>
      
      <CustomCursor />
      <FloatingBackground />
      <Navbar />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: bootComplete ? 1 : 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {sections.map((sectionId, index) => (
          <EditableSection key={`${sectionId}-${index}`} id={sectionId} index={index}>
            {sectionMap[sectionId]}
          </EditableSection>
        ))}
        
        <Footer />
        <ChatWidget />
      </motion.div>
    </main>
  );
}
