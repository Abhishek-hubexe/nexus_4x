export default function ScrollingMarquee() {
  const items = [
    "ARTIFICIAL INTELLIGENCE", "•", "WEB DEVELOPMENT", "•",
    "CYBERSECURITY", "•", "BLOCKCHAIN", "•",
    "MACHINE LEARNING", "•", "CLOUD COMPUTING", "•",
    "UI/UX DESIGN", "•", "ROBOTICS", "•"
  ];

  return (
    <div className="w-full overflow-hidden bg-primary/10 border-y border-primary/20 py-4 flex whitespace-nowrap">
      <div className="animate-marquee inline-flex gap-8 items-center min-w-full pl-8">
        {[...items, ...items, ...items].map((item, i) => (
          <span 
            key={i} 
            className={`font-syne font-bold text-xl tracking-widest ${
              item === "•" ? "text-primary" : "text-foreground/80"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
