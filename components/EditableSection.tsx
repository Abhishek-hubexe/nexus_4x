"use client";
import { useEditMode } from "./EditModeContext";
import { ChevronUp, ChevronDown, Trash2, Plus, GripVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

interface EditableSectionProps {
  id: string;
  index: number;
  children: React.ReactNode;
}

export default function EditableSection({ id, index, children }: EditableSectionProps) {
  const { isEditMode, reorderSection, removeSection, addSection, sections } = useEditMode();
  const pathname = usePathname();
  const isAdminPortal = pathname?.startsWith('/admin');

  if (!isEditMode) {
    return <>{children}</>;
  }

  return (
    <div className="group relative border-2 border-transparent hover:border-primary/50 transition-all duration-300 rounded-xl my-4 mx-2 overflow-hidden">
      {/* Section Toolbar */}
      <div className="absolute top-4 right-4 z-[50] flex items-center gap-2 bg-surface-strong/90 backdrop-blur-md border border-border p-2 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={() => reorderSection(index, 'up')}
          disabled={index === 0}
          className="p-1.5 hover:bg-surface-hover rounded-full disabled:opacity-30 disabled:cursor-not-allowed text-foreground"
          title="Move Up"
        >
          <ChevronUp size={16} />
        </button>
        <button 
          onClick={() => reorderSection(index, 'down')}
          disabled={index === sections.length - 1}
          className="p-1.5 hover:bg-surface-hover rounded-full disabled:opacity-30 disabled:cursor-not-allowed text-foreground"
          title="Move Down"
        >
          <ChevronDown size={16} />
        </button>
        <div className="w-px h-4 bg-border mx-1" />
        <button 
          onClick={() => removeSection(id)}
          className="p-1.5 hover:bg-red-500/20 text-red-400 rounded-full transition-colors"
          title="Delete Section"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Insert Before Button */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[51] opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => addSection('features', index)} // Default to adding features for now
          className="bg-primary text-white p-1 rounded-full shadow-lg hover:scale-110 transition-transform"
          title="Add Section Above"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Label */}
      <div className="absolute top-4 left-4 z-[50] bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
        <GripVertical size={12} />
        {id.replace(/([A-Z])/g, ' $1').trim()}
      </div>

      {/* Children Content */}
      <div className="relative pointer-events-none">
        {/* We use pointer-events-none on the content so clicks go to the wrapper or specific interactive elements we handle */}
        {/* BUT we want interactive elements INSIDE to work. This is tricky. */}
        {/* For now, let's keep it simple and just let the children be interactive. */}
        <div className="pointer-events-auto">
          {children}
        </div>
      </div>

      {/* Overlay to indicate editability */}
      <div className="absolute inset-0 bg-primary/5 pointer-events-none border-2 border-dotted border-primary/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
    </div>
  );
}
