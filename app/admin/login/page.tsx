"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("An error occurred");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative">
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 pointer-events-none" />
      
      <div className="max-w-md w-full bg-surface border border-border p-8 rounded-2xl relative z-10 text-center backdrop-blur-lg">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="text-primary" size={32} />
        </div>
        <h1 className="text-2xl font-syne font-bold mb-2 text-foreground">Admin Portal</h1>
        <p className="text-t-secondary mb-8">Enter your master password to access the NEXUS dashboard.</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <input
            type="password"
            className="w-full bg-input-bg border border-border rounded-lg p-4 text-foreground focus:border-primary focus:outline-none transition-colors mb-4 text-center tracking-widest"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-primary text-white font-bold rounded-lg p-4 hover:bg-primary-hover transition-colors"
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
}
