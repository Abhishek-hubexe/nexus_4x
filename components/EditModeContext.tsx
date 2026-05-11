"use client";
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type SectionId = 'hero' | 'countdown' | 'marquee' | 'features' | 'vision' | 'sessions' | 'stats' | 'footer';

type EditModeContextType = {
  isEditMode: boolean;
  canEdit: boolean;
  toggleEditMode: () => void;
  sections: string[];
  reorderSection: (index: number, direction: 'up' | 'down') => void;
  removeSection: (id: string) => void;
  addSection: (id: string, index: number) => void;
  content: Record<string, string>;
  updateContent: (id: string, value: string) => void;
};

const DEFAULT_SECTIONS = ['hero', 'countdown', 'marquee', 'features', 'vision', 'sessions', 'stats'];

const EditModeContext = createContext<EditModeContextType | undefined>(undefined);

export function EditModeProvider({ children }: { children: ReactNode }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [canEdit, setCanEdit] = useState(false);
  const [sections, setSections] = useState<string[]>(DEFAULT_SECTIONS);
  const [content, setContent] = useState<Record<string, string>>({});
  const [isInitialized, setIsInitialized] = useState(false);

  // Helper to get cookie value
  const getCookie = (name: string) => {
    if (typeof document === 'undefined') return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
    return null;
  };

  // Load from localStorage and Check Permissions
  useEffect(() => {
    const role = getCookie('user_role');
    setCanEdit(role === 'ADMIN');

    const savedSections = localStorage.getItem('nexus_sections');
    const savedContent = localStorage.getItem('nexus_content');
    
    if (savedSections) {
      try {
        setSections(JSON.parse(savedSections));
      } catch (e) {
        console.error("Failed to parse saved sections", e);
      }
    }
    
    if (savedContent) {
      try {
        setContent(JSON.parse(savedContent));
      } catch (e) {
        console.error("Failed to parse saved content", e);
      }
    }
    
    setIsInitialized(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('nexus_sections', JSON.stringify(sections));
      localStorage.setItem('nexus_content', JSON.stringify(content));
    }
  }, [sections, content, isInitialized]);

  const toggleEditMode = () => {
    if (!canEdit) {
      console.warn("Unauthorized: Only ADMIN or LEAD can enable Edit Mode");
      return;
    }
    setIsEditMode(prev => !prev);
  };

  const reorderSection = (index: number, direction: 'up' | 'down') => {
    if (!canEdit) return;
    const newSections = [...sections];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < newSections.length) {
      [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
      setSections(newSections);
    }
  };

  const removeSection = (id: string) => {
    if (!canEdit) return;
    setSections(prev => prev.filter(s => s !== id));
  };

  const addSection = (id: string, index: number) => {
    if (!canEdit) return;
    const newSections = [...sections];
    newSections.splice(index, 0, id);
    setSections(newSections);
  };

  const updateContent = (id: string, value: string) => {
    if (!canEdit) return;
    setContent(prev => ({ ...prev, [id]: value }));
  };

  return (
    <EditModeContext.Provider value={{ 
      isEditMode, 
      canEdit,
      toggleEditMode, 
      sections, 
      reorderSection, 
      removeSection, 
      addSection,
      content,
      updateContent
    }}>
      {children}
      
      {/* Global Edit Mode Indicator */}
      {isEditMode && canEdit && (
        <div className="fixed bottom-4 left-4 bg-primary text-white px-4 py-2 rounded-full font-bold shadow-lg shadow-primary/30 z-[9999] flex items-center gap-2 animate-pulse">
          <span className="w-2 h-2 bg-white rounded-full" />
          Edit Mode Active
        </div>
      )}
    </EditModeContext.Provider>
  );
}

export function useEditMode() {
  const context = useContext(EditModeContext);
  if (context === undefined) {
    throw new Error('useEditMode must be used within an EditModeProvider');
  }
  return context;
}
