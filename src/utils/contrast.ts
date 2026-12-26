export function parseColorToRgb(color: string): [number, number, number] | null {
  const value = color.trim();

  const hexMatch = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (hexMatch) {
    const hex = hexMatch[1];
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }

  const rgbMatch = value.match(
    /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*[\d.]+)?\s*\)$/i,
  );
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    if (r <= 255 && g <= 255 && b <= 255) {
      return [r, g, b];
    }
  }

  return null;
}

export function relativeLuminance(r: number, g: number, b: number): number {
  const [lr, lg, lb] = [r, g, b].map((channel) => {
    const sRGB = channel / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

export function contrastRatio(fg: string, bg: string): number | null {
  const fgRgb = parseColorToRgb(fg);
  const bgRgb = parseColorToRgb(bg);
  if (!fgRgb || !bgRgb) return null;

  const l1 = relativeLuminance(fgRgb[0], fgRgb[1], fgRgb[2]);
  const l2 = relativeLuminance(bgRgb[0], bgRgb[1], bgRgb[2]);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getAccessibleContrastColor(
  backgroundColor: string,
  light = '#ffffff',
  dark = '#111827',
): string {
  const lightRatio = contrastRatio(light, backgroundColor);
  const darkRatio = contrastRatio(dark, backgroundColor);

  if (lightRatio === null || darkRatio === null) {
    return light;
  }

  return darkRatio >= lightRatio ? dark : light;
}
