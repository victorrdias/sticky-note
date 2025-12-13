import { useState, useRef, useEffect } from "react";

interface UseNoteEditProps {
  initialContent: string;
  onSave: (content: string) => void;
}

export const useNoteEdit = ({ initialContent, onSave }: UseNoteEditProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditedContent(initialContent);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedContent(e.target.value);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (editedContent !== null && editedContent !== initialContent) {
      onSave(editedContent);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") {
      setEditedContent(null);
      setIsEditing(false);
    }
  };

  const displayContent =
    editedContent !== null && (isEditing || initialContent !== editedContent)
      ? editedContent
      : initialContent;

  return {
    isEditing,
    content: displayContent,
    textareaRef,
    handleDoubleClick,
    handleChange,
    handleBlur,
    handleKeyDown,
  };
};
