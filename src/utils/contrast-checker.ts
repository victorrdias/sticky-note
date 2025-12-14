/**
 * Calculates the relative luminance of an RGB color
 * Formula from WCAG 2.0: https://www.w3.org/TR/WCAG20/#relativeluminancedef
 */
const getLuminance = (r: number, g: number, b: number): number => {
  // Normalize RGB values to 0-1 range
  const [rs, gs, bs] = [r, g, b].map((val) => {
    const normalized = val / 255;
    // Apply the sRGB gamma correction
    return normalized <= 0.03928
      ? normalized / 12.92
      : Math.pow((normalized + 0.055) / 1.055, 2.4);
  });

  // Calculate relative luminance
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const cleanHex = hex.replace("#", "");

  const fullHex =
    cleanHex.length === 3
      ? cleanHex
          .split("")
          .map((char) => char + char)
          .join("")
      : cleanHex;

  const result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);

  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

export const getContrastTextColor = (
  backgroundColor: string
): "white" | "black" => {
  const rgb = hexToRgb(backgroundColor);

  if (!rgb) {
    return "black";
  }

  const luminance = getLuminance(rgb.r, rgb.g, rgb.b);

  return luminance > 0.5 ? "black" : "white";
};

export const getTextColorClass = (backgroundColor: string): string => {
  const textColor = getContrastTextColor(backgroundColor);
  return textColor === "white" ? "text-white" : "text-gray-800";
};
