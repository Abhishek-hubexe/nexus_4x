"use client";
import { useEffect, useState, use } from "react";
import { CheckCircle2, XCircle, ShieldCheck, User, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function VerifyPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const studentId = params.id;

  useEffect(() => {
    async function fetchMember() {
      try {
        const res = await fetch(`/api/members`);
        if (res.ok) {
          const members = await res.json();
          const found = members.find((m: any) => m.studentId === studentId);
          setMember(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMember();
  }, [studentId]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <Navbar />
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-surface/80 border border-border/50 p-8 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl relative z-10 text-center"
      >
        {loading ? (
          <div className="py-20 flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-t-secondary font-medium">Verifying Credentials...</p>
          </div>
        ) : member ? (
          <>
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 bg-green-500/20 blur-2xl rounded-full" />
              <div className="relative z-10 w-full h-full bg-green-500/10 border-2 border-green-500/30 rounded-full flex items-center justify-center text-green-500">
                <ShieldCheck size={48} />
              </div>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute bottom-0 right-0 bg-green-500 text-white p-1 rounded-full border-4 border-background"
              >
                <CheckCircle2 size={20} />
              </motion.div>
            </div>

            <h1 className="text-3xl font-syne font-bold mb-2 text-foreground">Verified Member</h1>
            <p className="text-t-secondary mb-8">This digital credential is authentic and active.</p>

            <div className="space-y-4 text-left bg-surface-strong/50 p-6 rounded-3xl border border-border">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-t-muted font-bold">Full Name</p>
                  <p className="text-foreground font-bold">{member.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-t-muted font-bold">Student ID</p>
                  <p className="text-foreground font-mono">{member.studentId}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-t-muted font-bold">Club Role</p>
                  <p className="text-primary font-black uppercase tracking-tighter">{member.role}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/50">
              <p className="text-[10px] uppercase tracking-[0.3em] font-black text-t-muted">NEXUS Security Protocol v2.6</p>
            </div>
          </>
        ) : (
          <>
            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
              <XCircle size={40} />
            </div>
            <h1 className="text-2xl font-bold mb-2 text-foreground">Verification Failed</h1>
            <p className="text-t-secondary mb-6">The scanned ID does not match any registered member in our database.</p>
            <button 
              onClick={() => window.location.href = "/"}
              className="w-full py-3 bg-surface border border-border rounded-xl text-foreground font-bold hover:bg-surface-hover transition-colors"
            >
              Return to Home
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}
