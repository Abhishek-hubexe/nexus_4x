import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import EditableText from "./EditableText";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col items-center text-center">
        
        <motion.div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface backdrop-blur-sm mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <EditableText id="hero_badge" initialValue="Next-Gen Developer Platform" className="text-sm font-medium tracking-wide text-foreground" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-foreground"
          >
            <EditableText id="hero_title_1" initialValue="Empowering the" /> <br />
            <EditableText 
              id="hero_title_2"
              initialValue="Future of Tech." 
              className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-foreground" 
            />
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-t-secondary mb-10 max-w-2xl mx-auto font-light leading-relaxed"
          >
            <EditableText id="hero_description" initialValue="Join an elite community of student developers. Master AI, build cutting-edge products, and shape the future of technology with NEXUS." />
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="/auth" className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary-hover transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 glow-box">
              Join the Club <ArrowRight size={20} />
            </a>
            <a href="/sessions" className="w-full sm:w-auto px-8 py-4 border border-border bg-transparent text-foreground font-semibold rounded-full hover:bg-surface-hover transition-all duration-300 flex items-center justify-center">
              Explore Sessions
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
