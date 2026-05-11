"use client";
import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { QRCodeSVG } from "qrcode.react";
import EditableText from "@/components/EditableText";

function IDCard({ member }: { member: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const rotateY = -1 * ((x / rect.width) * 30 - 15);
    const rotateX = (y / rect.height) * 30 - 15;

    setRotation({ x: rotateX, y: rotateY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setGlare(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-[1000px] w-[320px] h-[480px] cursor-pointer"
    >
      <div 
        className="w-full h-full relative preserve-3d transition-transform duration-100 ease-out rounded-2xl"
        style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black border-2 border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center pt-8 pb-6">
          
          {/* Glare Effect */}
          <div 
            className="absolute inset-0 z-50 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: glare.opacity,
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 95, 31, 0.4) 0%, transparent 50%)`,
              mixBlendMode: "screen"
            }}
          />

          <div className="text-2xl font-syne font-bold tracking-widest text-primary mb-6 glow-text">NEXUS</div>
          
          <div className="w-32 h-32 bg-white rounded-xl p-2 mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500">
            <QRCodeSVG 
              value={`${typeof window !== 'undefined' ? window.location.origin : ''}/verify/${member.studentId}`} 
              size={112} 
              level="H"
              fgColor="#1a1a1a"
              includeMargin={false}
            />
          </div>

          <h2 className="text-2xl font-bold text-white mb-1">{member.name}</h2>
          <p className="text-gray-400 tracking-widest mb-6 font-mono text-sm">{member.studentId}</p>

          <div className="mt-auto w-full px-6 flex justify-between items-center">
            <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${member.role === 'ADMIN' ? 'bg-red-500/20 text-red-500 border border-red-500/50' : member.role === 'LEAD' ? 'bg-primary/20 text-primary border border-primary/50' : 'bg-white/10 text-gray-300 border border-white/20'}`}>
              {member.role}
            </span>
            <EditableText as="span" id="id_card_year" initialValue="2024-2025" className="text-[10px] text-gray-600 font-mono inline-block" />
          </div>

          {/* Holographic overlay texture */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
      </div>
    </div>
  );
}

export default function IDCardsPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMembers() {
      try {
        const res = await fetch("/api/members");
        if (res.ok) {
          const data = await res.json();
          // Only show Admin and Lead (Coordinators)
          const filtered = data.filter((m: any) => m.role === 'ADMIN' || m.role === 'LEAD');
          setMembers(filtered);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMembers();
  }, []);

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 flex flex-col overflow-hidden">
      <Navbar />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 flex-1 w-full relative z-10">
        <div className="text-center mb-16">
          <EditableText as="h1" id="id_cards_title" initialValue="Executive Credentials" className="text-4xl md:text-5xl font-syne font-bold mb-4 inline-block" />
          <div className="flex justify-center">
            <EditableText as="p" id="id_cards_subtitle" initialValue="Official holographic identities for NEXUS Admin and Coordinators." className="text-t-secondary" />
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-t-secondary font-bold tracking-widest uppercase text-xs">Loading Executive Database...</p>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-12">
            {members.map(member => (
              <IDCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
