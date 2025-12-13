export const calculatePosition = (
  clientX: number,
  clientY: number,
  dragOffset: { x: number; y: number },
  noteWidth: number,
  noteHeight: number
): { x: number; y: number } => {
  const rawX = clientX - dragOffset.x;
  const rawY = clientY - dragOffset.y;

  const HEADER_HEIGHT = 64;

  const maxX = window.innerWidth - noteWidth;
  const maxY = window.innerHeight - HEADER_HEIGHT - noteHeight;

  return {
    x: Math.max(0, Math.min(rawX, maxX)),
    y: Math.max(0, Math.min(rawY, maxY)),
  };
};

export const updateElementPosition = (
  element: HTMLDivElement | null,
  position: { x: number; y: number }
): void => {
  if (element) {
    element.style.left = `${position.x}px`;
    element.style.top = `${position.y}px`;
  }
};
