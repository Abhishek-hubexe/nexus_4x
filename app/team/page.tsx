import Navbar from "@/components/Navbar";

export default function TeamPage() {
  const team = [
    { name: "Alex Chen", role: "President", image: "https://i.pravatar.cc/150?u=alex" },
    { name: "Sarah Jenkins", role: "Vice President", image: "https://i.pravatar.cc/150?u=sarah" },
    { name: "Michael Chang", role: "Tech Lead", image: "https://i.pravatar.cc/150?u=michael" },
    { name: "Jessica Taylor", role: "Event Coordinator", image: "https://i.pravatar.cc/150?u=jessica" },
  ];

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-syne font-bold mb-4">Meet the Team</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The passionate minds behind NEXUS, dedicated to fostering innovation and building the developer community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-primary/50 transition-colors group">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border-2 border-transparent group-hover:border-primary transition-colors">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-primary font-medium text-sm mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
