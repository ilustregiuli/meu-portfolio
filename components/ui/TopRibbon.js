import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';

export default function TopRibbon({ message, closeable = true }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (closeable) {
      const closed = localStorage.getItem('topRibbonClosed');
      if (closed === 'true') {
        setIsVisible(false);
      }
    }
  }, [closeable]);

  const handleClose = () => {
    setIsVisible(false);
    if (closeable) {
      localStorage.setItem('topRibbonClosed', 'true');
    }
  };

  if (!isVisible) return null;

  return (
    <div 
      className="py-2 px-4 relative"
      style={{
        backgroundColor: 'var(--color-brand)',
        color: 'var(--color-background)'
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <p className="text-sm font-medium">{message}</p>
        {closeable && (
          <button
            onClick={handleClose}
            className="absolute right-4 hover:opacity-70 transition-opacity"
            aria-label="Fechar"
          >
            <FiX />
          </button>
        )}
      </div>
    </div>
  );
}

