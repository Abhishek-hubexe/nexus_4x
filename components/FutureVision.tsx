"use client";
import { motion } from "framer-motion";
import { Target, Zap, Globe2 } from "lucide-react";

import EditableText from "./EditableText";

export default function FutureVision() {
  const pillars = [
    { id: "pillar_1", title: "Empower Leaders", desc: "Creating the next generation of tech leaders through intense mentorship.", icon: <Target size={32} /> },
    { id: "pillar_2", title: "Innovate Rapidly", desc: "Building solutions that address real-world challenges at lightning speed.", icon: <Zap size={32} /> },
    { id: "pillar_3", title: "Global Impact", desc: "Expanding our developer community to create tech solutions for the world.", icon: <Globe2 size={32} /> },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden border-t border-border" id="vision">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <EditableText as="h2" id="vision_title" initialValue="Our Future Vision" className="text-3xl md:text-5xl font-bold mb-4 font-syne text-foreground block" />
          <EditableText as="p" id="vision_desc" initialValue="We are not just learning to code. We are preparing to define the technological landscape of tomorrow." className="text-t-secondary max-w-2xl mx-auto block" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="p-8 rounded-2xl bg-surface border border-border hover:bg-surface-hover transition-colors"
            >
              <div className="text-primary mb-6">{pillar.icon}</div>
              <EditableText as="h3" id={`${pillar.id}_title`} initialValue={pillar.title} className="text-xl font-bold mb-3 text-foreground block" />
              <EditableText as="p" id={`${pillar.id}_desc`} initialValue={pillar.desc} className="text-t-secondary leading-relaxed block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
