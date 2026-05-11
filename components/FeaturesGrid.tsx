"use client";
import { motion } from "framer-motion";
import { Code2, BrainCircuit, Rocket, Terminal, Users, CalendarCheck } from "lucide-react";

export default function FeaturesGrid() {
  const features = [
    {
      icon: <Code2 size={32} className="text-primary mb-4" />,
      title: "Intensive Hackathons",
      desc: "Full-day competitive coding events to build products from scratch and solve real-world problems."
    },
    {
      icon: <BrainCircuit size={32} className="text-primary mb-4" />,
      title: "Expert Seminars",
      desc: "Learn from industry experts and veterans through interactive 1-2 hour deep-dive sessions."
    },
    {
      icon: <Terminal size={32} className="text-primary mb-4" />,
      title: "Hands-on Workshops",
      desc: "Skill-building workshops where you write code, deploy apps, and build your portfolio."
    },
    {
      icon: <Users size={32} className="text-primary mb-4" />,
      title: "Vibrant Community",
      desc: "Connect with like-minded developers, form teams, and grow your professional network."
    },
    {
      icon: <CalendarCheck size={32} className="text-primary mb-4" />,
      title: "Smart Attendance",
      desc: "Seamless session tracking via dynamic QR codes ensuring verified participation."
    },
    {
      icon: <Rocket size={32} className="text-primary mb-4" />,
      title: "Career Acceleration",
      desc: "Resume reviews, interview prep, and direct connections to tech opportunities."
    }
  ];

  return (
    <section className="py-24 relative" id="features">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">What We Do</h2>
          <p className="text-t-secondary max-w-2xl mx-auto">
            NEXUS provides the perfect environment to elevate your skills and build the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative p-8 rounded-2xl bg-surface border border-border hover:border-border-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                {feature.icon}
                <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-t-secondary text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
