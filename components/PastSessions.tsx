"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ExternalLink, Image as ImageIcon, FileText, ChevronRight } from "lucide-react";

import EditableText from "./EditableText";

const sessions = [
  { 
    id: 1, 
    title: "Intro to React", 
    type: "Workshop", 
    date: "Oct 15, 2026", 
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    description: "A comprehensive deep dive into React fundamentals, hooks, and modern state management patterns. We explored concurrent rendering and the transition to Server Components.",
    slidesUrl: "https://slides.com/nexus/intro-to-react",
    gallery: [
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80",
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&q=80"
    ]
  },
  { 
    id: 2, 
    title: "AI Hackathon", 
    type: "Hackathon", 
    date: "Sep 20, 2026", 
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    description: "48 hours of intense building where students leveraged Large Language Models to solve local campus problems. The winners built a real-time cafeteria occupancy tracker.",
    slidesUrl: "https://slides.com/nexus/hackathon-2024",
    gallery: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80",
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80"
    ]
  },
  { 
    id: 3, 
    title: "Cybersecurity 101", 
    type: "Seminar", 
    date: "Aug 05, 2026", 
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    description: "Understanding the modern threat landscape. Topics included social engineering, zero-trust architecture, and the role of AI in both offensive and defensive cybersecurity.",
    slidesUrl: "https://slides.com/nexus/cyber-101",
    gallery: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?w=400&q=80",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80"
    ]
  },
];

export default function PastSessions() {
  const [filter, setFilter] = useState("All");
  const [selectedSession, setSelectedSession] = useState<any>(null);

  const filters = ["All", "Workshop", "Hackathon", "Seminar"];
  const filteredSessions = filter === "All" ? sessions : sessions.filter(s => s.type === filter);

  return (
    <section className="py-24 bg-background relative" id="past-sessions">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <EditableText as="h2" id="sessions_title" initialValue="Past Sessions" className="text-3xl md:text-5xl font-bold font-syne text-foreground block" />
          
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto custom-scrollbar">
            {filters.map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filter === f ? "bg-primary text-white" : "bg-surface text-t-secondary hover:bg-surface-hover border border-border"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSessions.map((session, idx) => (
            <motion.div 
              key={session.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedSession(session)}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-surface hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="h-48 overflow-hidden relative">
                <Image 
                  src={session.image} 
                  alt={session.title} 
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500" 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-overlay/80 backdrop-blur-md rounded-full text-[10px] font-bold text-primary uppercase tracking-widest border border-primary/20">
                  {session.type}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-xs text-t-muted uppercase tracking-widest font-mono">{session.date}</p>
                  <ChevronRight size={14} className="text-t-muted group-hover:text-primary transform group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{session.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedSession && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedSession(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-surface border border-border w-full max-w-5xl rounded-[2rem] overflow-hidden relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedSession(null)}
                className="absolute top-6 right-6 p-3 bg-black/40 hover:bg-primary hover:text-white rounded-full text-white z-50 transition-all backdrop-blur-md border border-white/10"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col lg:flex-row h-full max-h-[90vh] overflow-y-auto custom-scrollbar">
                {/* Left: Hero Image & Gallery */}
                <div className="w-full lg:w-1/2 bg-black/20 flex flex-col">
                  <div className="relative h-64 lg:h-full min-h-[300px]">
                    <Image 
                      src={selectedSession.image} 
                      alt={selectedSession.title} 
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent lg:hidden" />
                  </div>
                </div>

                {/* Right: Content */}
                <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col bg-surface/50 backdrop-blur-xl">
                   <div className="flex items-center gap-3 mb-6">
                     <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-tighter border border-primary/20">
                       {selectedSession.type}
                     </span>
                     <span className="text-t-muted text-xs font-mono">{selectedSession.date}</span>
                   </div>
                   
                   <h3 className="text-4xl lg:text-5xl font-bold font-syne mb-6 text-foreground tracking-tight leading-none">{selectedSession.title}</h3>
                   <p className="text-t-secondary text-lg mb-10 leading-relaxed font-light">{selectedSession.description}</p>
                   
                   <div className="space-y-8 mt-auto">
                      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                        <a 
                          href={selectedSession.slidesUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-5 bg-white/5 border border-border rounded-2xl hover:bg-white/10 hover:border-primary/30 transition-all group"
                        >
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/20 rounded-xl text-primary">
                              <FileText size={24} />
                            </div>
                            <div>
                              <span className="block font-bold text-foreground">Presentation Slides</span>
                              <span className="text-xs text-t-muted">Download or view resources</span>
                            </div>
                          </div>
                          <ExternalLink size={20} className="text-t-muted group-hover:text-primary transform group-hover:scale-110 transition-all" />
                        </a>
                      </div>

                      <div>
                         <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-2">
                           <ImageIcon size={14} /> Experience Gallery
                         </h4>
                         <div className="grid grid-cols-3 gap-3">
                           {selectedSession.gallery?.map((img: string, i: number) => (
                             <div key={i} className="aspect-square rounded-xl overflow-hidden border border-border group/img relative">
                               <Image 
                                 src={img} 
                                 alt="Gallery item" 
                                 fill
                                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 cursor-zoom-in"
                               />
                             </div>
                           ))}
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
