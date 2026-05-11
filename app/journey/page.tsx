"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

import EditableText from "@/components/EditableText";

export default function JourneyPage() {
  const milestones = [
    { id: "m1", year: "2023", title: "Club Founded", desc: "Started with just 10 passionate developers in a dorm room." },
    { id: "m2", year: "2024", title: "First Hackathon", desc: "Hosted a 24-hour hackathon with over 150 participants." },
    { id: "m3", year: "2025", title: "Industry Partnerships", desc: "Partnered with top tech firms for mentorship and placement." },
    { id: "m4", year: "2026", title: "NEXUS Platform Launch", desc: "Launched this comprehensive platform to manage our growing community." },
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 flex flex-col">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 flex-1 w-full">
        <div className="text-center mb-16">
          <EditableText as="h1" id="journey_title" initialValue="Our Journey" className="text-4xl md:text-6xl font-syne font-bold mb-4 block" />
          <EditableText as="p" id="journey_subtitle" initialValue="The story of how NEXUS evolved into a premier developer community." className="text-t-secondary block" />
        </div>

        <div className="relative">
          {/* Glowing Animated Path */}
          <div className="absolute left-[-2px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-border/30 rounded-full overflow-hidden">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-primary via-primary/50 to-primary/20 shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]" 
            />
          </div>

          {milestones.map((m, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`mb-16 relative flex flex-col ${idx % 2 === 0 ? "md:items-end md:text-right md:pr-20" : "md:items-start md:text-left md:pl-20"} md:w-1/2 ${idx % 2 === 0 ? "" : "md:ml-auto"} ml-10`}
            >
              {/* Dot on the timeline */}
              <div className={`absolute top-0 w-6 h-6 rounded-full bg-background border-4 border-primary z-10 
                -left-[45px] md:left-auto 
                ${idx % 2 === 0 ? "md:-right-[12px]" : "md:-left-[12px]"} 
                shadow-[0_0_15px_rgba(var(--primary-rgb),0.4)] transition-transform hover:scale-125`} />

              <div className="p-8 bg-surface/50 backdrop-blur-md border border-border rounded-3xl hover:border-primary/50 transition-all duration-300 group max-w-full">
                <EditableText as="span" id={`${m.id}_year`} initialValue={m.year} className="text-primary font-black text-xl font-syne mb-3 block tracking-tighter" />
                <EditableText as="h3" id={`${m.id}_title`} initialValue={m.title} className="text-2xl md:text-3xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors block" />
                <EditableText as="p" id={`${m.id}_desc`} initialValue={m.desc} className="text-t-secondary text-sm md:text-base leading-relaxed block" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
