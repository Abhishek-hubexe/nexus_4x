"use client";
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Palette, Sun, Moon, Monitor, Sparkles, Crown } from 'lucide-react';

const themes = [
  { id: 'light', label: 'Light', icon: Sun, dot: '#f8f9fa' },
  { id: 'dark', label: 'Dark', icon: Moon, dot: '#000000' },
  { id: 'midnight-aurora', label: 'Midnight Aurora', icon: Sparkles, dot: '#22d3ee' },
  { id: 'royal-obsidian', label: 'Royal Obsidian', icon: Crown, dot: '#c9a24f' },
  { id: 'emerald-cyber', label: 'Emerald Cyber', icon: Sparkles, dot: '#10b981' },
  { id: 'sunset-gold', label: 'Sunset Gold', icon: Palette, dot: '#f59e0b' },
  { id: 'system', label: 'System', icon: Monitor, dot: 'linear-gradient(135deg, #f8f9fa 50%, #000 50%)' },
];

const ThemeSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Load saved theme on mount
  useEffect(() => {
    const saved = localStorage.getItem('nexus-theme');
    if (saved) {
      setTheme(saved);
      applyTheme(saved);
    }
  }, []);

  // Helper: resolve and apply the data-theme attribute
  const applyTheme = (themeId: string) => {
    const root = document.documentElement;
    if (themeId === 'system') {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    } else {
      root.setAttribute('data-theme', themeId);
    }
  };

  // Cinematic breathing transition
  const handleThemeChange = useCallback((newTheme: string) => {
    if (newTheme === theme || isTransitioning) return;

    setIsOpen(false);
    setIsTransitioning(true);

    const body = document.body;

    // 1. Start the 800ms breathing animation
    body.classList.add('theme-transitioning');

    // 2. At the 400ms midpoint (peak blur), swap the CSS variables
    setTimeout(() => {
      applyTheme(newTheme);
      setTheme(newTheme);
      localStorage.setItem('nexus-theme', newTheme);
    }, 400);

    // 3. At 800ms, animation completes — clean up
    setTimeout(() => {
      body.classList.remove('theme-transitioning');
      setIsTransitioning(false);
    }, 820); // small buffer past 800ms to ensure animation finishes
  }, [theme, isTransitioning]);

  return (
    <div className="theme-switcher-wrapper" ref={menuRef}>
      <button 
        className="theme-trigger-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change theme"
        disabled={isTransitioning}
      >
        <Palette size={22} className={isTransitioning ? 'animate-spin' : ''} />
      </button>

      <div className={`theme-dropdown ${isOpen ? 'open' : ''}`}>
        {themes.map((t) => {
          const Icon = t.icon;
          return (
            <button 
              key={t.id}
              className={`theme-option ${theme === t.id ? 'active' : ''}`}
              onClick={() => handleThemeChange(t.id)}
              disabled={isTransitioning}
            >
              <span
                className="theme-dot"
                style={{ 
                  background: t.dot,
                  border: theme === t.id ? '2px solid #fff' : undefined
                }}
              />
              <Icon size={16} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSwitcher;
