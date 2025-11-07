import { cn } from '@/lib/utils';

export default function CtaButton({ children, variant = "primary", onClick, href, className = "" }) {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-all duration-200 inline-flex items-center justify-center";
  
  const getVariantStyles = (variant) => {
    switch(variant) {
      case 'primary':
        return {
          backgroundColor: 'var(--color-brand)',
          color: 'var(--color-background)'
        };
      case 'outline':
        return {
          border: '2px solid var(--color-brand)',
          color: 'var(--color-brand)',
          backgroundColor: 'transparent'
        };
      case 'secondary':
        return {
          backgroundColor: 'var(--color-accent)',
          color: 'var(--color-background)'
        };
      default:
        return {};
    }
  };

  const buttonClasses = cn(baseClasses, className);
  const buttonStyle = getVariantStyles(variant);

  const hoverStyle = variant === 'primary' 
    ? { '--hover-bg': 'var(--color-brand-dark)' }
    : variant === 'outline'
    ? { '--hover-bg': 'var(--color-brand)', '--hover-color': 'var(--color-background)' }
    : { '--hover-bg': 'var(--color-accent)' };

  if (href) {
    return (
      <a 
        href={href} 
        className={buttonClasses}
        style={buttonStyle}
        onMouseEnter={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = 'var(--color-brand-dark)';
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
          } else if (variant === 'outline') {
            e.currentTarget.style.backgroundColor = 'var(--color-brand)';
            e.currentTarget.style.color = 'var(--color-background)';
          } else {
            e.currentTarget.style.transform = 'scale(1.05)';
          }
        }}
        onMouseLeave={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = 'var(--color-brand)';
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '';
          } else if (variant === 'outline') {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'var(--color-brand)';
          } else {
            e.currentTarget.style.transform = 'scale(1)';
          }
        }}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={buttonClasses}
      style={buttonStyle}
      onMouseEnter={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-brand-dark)';
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
        } else if (variant === 'outline') {
          e.currentTarget.style.backgroundColor = 'var(--color-brand)';
          e.currentTarget.style.color = 'var(--color-background)';
        } else {
          e.currentTarget.style.transform = 'scale(1.05)';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-brand)';
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '';
        } else if (variant === 'outline') {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = 'var(--color-brand)';
        } else {
          e.currentTarget.style.transform = 'scale(1)';
        }
      }}
    >
      {children}
    </button>
  );
}




