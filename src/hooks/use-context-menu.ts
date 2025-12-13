import { useState, useEffect } from "react";

interface Position {
  x: number;
  y: number;
}

export const useContextMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setPosition({ x: e.clientX, y: e.clientY });
    setIsOpen(true);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Close menu when clicking anywhere
  useEffect(() => {
    if (!isOpen) return;

    const handleClick = () => closeMenu();
    const handleContextMenuGlobal = () => closeMenu();

    document.addEventListener("click", handleClick);
    document.addEventListener("contextmenu", handleContextMenuGlobal);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("contextmenu", handleContextMenuGlobal);
    };
  }, [isOpen]);

  return {
    isOpen,
    position,
    handleContextMenu,
    closeMenu,
  };
};

