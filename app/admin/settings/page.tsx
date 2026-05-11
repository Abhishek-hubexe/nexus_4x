"use client";
import { useState } from "react";

export default function AdminSettings() {
  const [clubName, setClubName] = useState("NEXUS Developer Club");
  const [branch, setBranch] = useState("Spectrum Branch");
  const [contactEmail, setContactEmail] = useState("devclub@college.edu");
  const [adminEmail, setAdminEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dynamicQR, setDynamicQR] = useState(true);
  const [saveMsg, setSaveMsg] = useState("");
  const [credMsg, setCredMsg] = useState("");

  const handleSaveClub = () => {
    setSaveMsg("✅ Club information saved successfully!");
    setTimeout(() => setSaveMsg(""), 3000);
  };

  const handleUpdateCreds = () => {
    if (!newPassword || !confirmPassword) {
      setCredMsg("❌ Please fill in both password fields.");
      setTimeout(() => setCredMsg(""), 3000);
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredMsg("❌ Passwords do not match.");
      setTimeout(() => setCredMsg(""), 3000);
      return;
    }
    setCredMsg("✅ Credentials updated successfully!");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setCredMsg(""), 3000);
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-syne font-bold mb-8 text-foreground">Platform Settings</h1>
      
      <div className="space-y-8">
        
        {/* Club Information */}
        <section className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold font-syne mb-6 border-b border-border pb-4 text-foreground">🏛️ Club Information</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-t-secondary mb-1">Club Name</label>
                <input type="text" value={clubName} onChange={e => setClubName(e.target.value)} className="w-full bg-input-bg border border-border rounded-lg p-2.5 text-foreground focus:border-primary focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-t-secondary mb-1">Branch/Affiliation</label>
                <input type="text" value={branch} onChange={e => setBranch(e.target.value)} className="w-full bg-input-bg border border-border rounded-lg p-2.5 text-foreground focus:border-primary focus:outline-none transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-t-secondary mb-1">Contact Email</label>
              <input type="email" value={contactEmail} onChange={e => setContactEmail(e.target.value)} className="w-full bg-input-bg border border-border rounded-lg p-2.5 text-foreground focus:border-primary focus:outline-none transition-colors" />
            </div>
          </div>
          {saveMsg && <div className="mt-4 text-sm text-green-400 bg-green-500/10 border border-green-500/20 p-3 rounded-lg">{saveMsg}</div>}
          <button onClick={handleSaveClub} className="mt-4 bg-surface-hover hover:bg-primary hover:text-white px-4 py-2 rounded-lg transition-all text-sm font-bold text-foreground">Save Changes</button>
        </section>

        {/* Admin Credentials */}
        <section className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold font-syne mb-6 border-b border-border pb-4 text-foreground">🔐 Admin Credentials</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-t-secondary mb-1">Update Admin Email</label>
              <input type="email" placeholder="admin@nexus.com" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} className="w-full bg-input-bg border border-border rounded-lg p-2.5 text-foreground focus:border-primary focus:outline-none transition-colors placeholder:text-t-muted" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-t-secondary mb-1">New Password</label>
                <input type="password" placeholder="••••••••" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full bg-input-bg border border-border rounded-lg p-2.5 text-foreground focus:border-primary focus:outline-none transition-colors placeholder:text-t-muted" />
              </div>
              <div>
                <label className="block text-sm text-t-secondary mb-1">Confirm Password</label>
                <input type="password" placeholder="••••••••" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full bg-input-bg border border-border rounded-lg p-2.5 text-foreground focus:border-primary focus:outline-none transition-colors placeholder:text-t-muted" />
              </div>
            </div>
          </div>
          {credMsg && <div className={`mt-4 text-sm p-3 rounded-lg border ${credMsg.includes("✅") ? "text-green-400 bg-green-500/10 border-green-500/20" : "text-red-400 bg-red-500/10 border-red-500/20"}`}>{credMsg}</div>}
          <button onClick={handleUpdateCreds} className="mt-4 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg transition-colors text-sm font-bold">Update Credentials</button>
        </section>

        {/* Appearance */}
        <section className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold font-syne mb-6 border-b border-border pb-4 text-foreground">🎨 Appearance</h2>
          <p className="text-t-secondary text-sm mb-4">Theme switching is available globally via the palette icon in the navigation bar.</p>
          <div className="flex gap-4">
            <div className="w-1/2 p-4 border border-primary bg-primary/10 rounded-lg cursor-pointer text-center">
              <div className="w-8 h-8 rounded-full bg-primary mx-auto mb-2" />
              <p className="font-bold text-foreground">Active Theme</p>
            </div>
            <a href="/" className="w-1/2 p-4 border border-border bg-surface rounded-lg cursor-pointer text-center opacity-70 hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
              <p className="font-bold text-foreground text-sm">Use Palette Icon ↗</p>
              <p className="text-t-muted text-xs mt-1">in the navbar</p>
            </a>
          </div>
        </section>

        {/* QR Settings */}
        <section className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold font-syne mb-6 border-b border-border pb-4 text-foreground">📱 QR Settings</h2>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-foreground">Dynamic QR Codes</h3>
              <p className="text-sm text-t-secondary">QR codes will expire and refresh every 30 seconds</p>
            </div>
            <button 
              onClick={() => setDynamicQR(!dynamicQR)}
              className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${dynamicQR ? 'bg-primary' : 'bg-surface-hover'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all duration-300 ${dynamicQR ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>
          <p className="text-xs text-t-muted">Status: {dynamicQR ? "Enabled — QR codes auto-refresh" : "Disabled — Static QR codes"}</p>
        </section>

      </div>
    </div>
  );
}
