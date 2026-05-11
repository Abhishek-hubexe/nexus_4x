"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import EditableText from "./EditableText";

function Counter({ end, suffix = "" }: { end: number, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return <span className="font-syne">{count}{suffix}</span>;
}

export default function AnimatedStats() {
  const stats = [
    { label: "Active Members", value: 500, suffix: "+" },
    { label: "Sessions Held", value: 120, suffix: "+" },
    { label: "Projects Built", value: 85, suffix: "+" },
    { label: "Lines of Code", value: 1, suffix: "M+" },
  ];

  return (
    <section className="py-20 border-y border-border bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2 glow-text">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <EditableText 
                id={`stat_label_${idx}`} 
                initialValue={stat.label} 
                className="text-sm md:text-base text-t-secondary font-medium tracking-wide block" 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
