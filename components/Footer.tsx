import { Github, Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-footer-bg border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left">
          <div className="text-2xl font-syne font-bold text-primary tracking-widest mb-2">NEXUS</div>
          <p className="text-t-muted text-sm">Empowering the Future of Tech.</p>
        </div>

        <div className="flex gap-6">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface rounded-full text-foreground hover:bg-primary hover:text-white transition-all transform hover:scale-110">
            <Instagram size={20} />
          </a>
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface rounded-full text-foreground hover:bg-primary hover:text-white transition-all transform hover:scale-110">
            <MessageCircle size={20} />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface rounded-full text-foreground hover:bg-primary hover:text-white transition-all transform hover:scale-110">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface rounded-full text-foreground hover:bg-primary hover:text-white transition-all transform hover:scale-110">
            <Linkedin size={20} />
          </a>
        </div>
        
      </div>
    </footer>
  );
}
