"use client";
import { useEditMode } from "@/components/EditModeContext";
import HeroSection from "@/components/HeroSection";
import ScrollingMarquee from "@/components/ScrollingMarquee";
import FeaturesGrid from "@/components/FeaturesGrid";
import AnimatedStats from "@/components/AnimatedStats";
import CountdownTimer from "@/components/CountdownTimer";
import FutureVision from "@/components/FutureVision";
import PastSessions from "@/components/PastSessions";
import EditableSection from "@/components/EditableSection";
import { AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function SiteEditorPage() {
  const { sections, isEditMode } = useEditMode();

  // Set the next session to 7 days from now
  const nextSessionDate = new Date();
  nextSessionDate.setDate(nextSessionDate.getDate() + 7);

  const sectionMap: Record<string, React.ReactNode> = {
    hero: <HeroSection />,
    countdown: (
      <div className="max-w-7xl mx-auto px-6 w-full relative z-20 my-10">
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
    <div className="space-y-8">
      <div className="bg-primary/10 border border-primary/20 p-6 rounded-2xl flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-syne mb-1 text-foreground">Live Site Editor</h1>
          <p className="text-t-secondary text-sm">Drag, reorder, delete, and edit any text directly on the page sections below.</p>
        </div>
        {!isEditMode && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 px-6 py-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-500 font-bold text-sm backdrop-blur-md"
          >
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-ping" />
            Enable Edit Mode in the sidebar to start customizing
          </motion.div>
        )}
      </div>

      <div className="border border-border rounded-3xl bg-background/50 overflow-hidden shadow-2xl relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
        
        {sections.map((sectionId, index) => (
          <EditableSection key={`${sectionId}-${index}`} id={sectionId} index={index}>
            {sectionMap[sectionId]}
          </EditableSection>
        ))}
      </div>
    </div>
  );
}
