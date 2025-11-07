export default function ThemeStyles({ theme }) {
  const colors = theme?.colors || {};
  
  // Converte hex para rgba para o header
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };
  
  const bgRgb = hexToRgb(colors.background || '#0f172a');
  const bgRgba = bgRgb ? `rgba(${bgRgb.r}, ${bgRgb.g}, ${bgRgb.b}, 0.95)` : 'rgba(15, 23, 42, 0.95)';
  
  return (
    <style jsx global>{`
      :root {
        --color-brand: ${colors.brand || '#6366f1'};
        --color-brand-dark: ${colors.brandDark || '#4f46e5'};
        --color-background: ${colors.background || '#0f172a'};
        --color-dark-background: ${colors.darkBackground || '#1e293b'};
        --color-text: ${colors.text || '#f1f5f9'};
        --color-text-dark: ${colors.textDark || '#94a3b8'};
        --color-accent: ${colors.accent || '#06b6d4'};
        --color-accent2: ${colors.accent2 || '#10b981'};
        --color-warning: ${colors.warning || '#f59e0b'};
        --color-error: ${colors.error || '#ef4444'};
        --color-header-bg: ${bgRgba};
      }
    `}</style>
  );
}

