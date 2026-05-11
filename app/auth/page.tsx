"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Shield, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AuthPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push(data.redirectTo || "/");
        router.refresh();
      } else {
        setError(data.error || "Authentication failed");
      }
    } catch (err) {
      setError("A connection error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-500/10 rounded-full blur-[120px] animate-pulse-slow" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-md w-full bg-surface/80 border border-border/50 p-10 rounded-[2rem] relative z-10 text-center backdrop-blur-xl shadow-2xl"
      >
        {/* Shield Icon with Glow */}
        <div className="relative w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 group">
          <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:blur-2xl transition-all rounded-2xl" />
          <Shield className="text-primary relative z-10" size={40} />
        </div>

        <h1 className="text-3xl font-syne font-bold mb-3 text-foreground tracking-tight">Access NEXUS</h1>
        <p className="text-t-secondary mb-10 font-light">Enter your Student ID and Password to authenticate.</p>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-500/10 border border-red-500/30 text-red-500 p-4 rounded-xl text-sm font-medium"
            >
              {error}
            </motion.div>
          )}

          <div className="relative group">
            <input
              type="text"
              autoFocus
              disabled={isLoading}
              className="w-full bg-surface-strong/50 border border-border rounded-2xl p-5 pl-12 text-foreground focus:border-primary focus:outline-none transition-all duration-300 text-left tracking-wide placeholder:text-t-muted group-hover:border-border-hover"
              placeholder="Student ID (or Master Admin)"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-t-muted group-focus-within:text-primary transition-colors" size={20} />
          </div>

          <div className="relative group">
            <input
              type="password"
              disabled={isLoading}
              className="w-full bg-surface-strong/50 border border-border rounded-2xl p-5 pl-12 text-foreground focus:border-primary focus:outline-none transition-all duration-300 text-left tracking-wide placeholder:text-t-muted group-hover:border-border-hover"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-t-muted group-focus-within:text-primary transition-colors" size={20} />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white font-bold rounded-2xl p-5 hover:bg-primary-hover transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg shadow-primary/20"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={22} />
            ) : (
              <>
                <span className="relative z-10">Authenticate</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={20} />
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </form>

        <div className="mt-8 text-sm text-t-secondary">
          Don't have an account?{" "}
          <Link href="/auth/signup" className="text-primary font-bold hover:underline">
            Register here
          </Link>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6 opacity-40">
          <div className="h-px w-12 bg-border" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-t-muted">Student Developer Club</span>
          <div className="h-px w-12 bg-border" />
        </div>
      </motion.div>
    </div>
  );
}
