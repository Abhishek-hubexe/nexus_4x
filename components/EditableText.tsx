"use client";
import { useEditMode } from "./EditModeContext";
import React, { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";

interface EditableTextProps {
  id: string;
  initialValue: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export default function EditableText({ id, initialValue, className = "", as: Tag = "span" }: EditableTextProps) {
  const { isEditMode, content, updateContent, canEdit } = useEditMode();
  const pathname = usePathname();
  const isAdminPortal = pathname?.startsWith('/admin');
  const [localText, setLocalText] = useState(content[id] || initialValue);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (content[id]) {
      setLocalText(content[id]);
    }
  }, [content, id]);

  const handleBlur = () => {
    if (elementRef.current) {
      const newText = elementRef.current.innerText;
      setLocalText(newText);
      updateContent(id, newText);
    }
  };

  if (!isEditMode || !canEdit) {
    return <Tag className={className}>{localText}</Tag>;
  }

  const Component = Tag as any;

  return (
    <Component
      ref={elementRef}
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      className={`${className} outline-none border-b border-dashed border-primary/50 hover:border-primary transition-all bg-primary/5 px-1 rounded cursor-text`}
      title="Click to edit text"
    >
      {localText}
    </Component>
  );
}
