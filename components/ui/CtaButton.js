import { cn } from '@/lib/utils';

export default function CtaButton({ children, variant = "primary", onClick, href, className = "" }) {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-all duration-200 inline-flex items-center justify-center";
  
  const variants = {
    primary: "bg-[#bd93f9] text-[#282a36] hover:bg-[#8b5cf6] hover:scale-105 shadow-lg",
    outline: "border-2 border-[#bd93f9] text-[#bd93f9] hover:bg-[#bd93f9] hover:text-[#282a36]",
    secondary: "bg-[#ff79c6] text-[#282a36] hover:bg-[#ff5ab0] hover:scale-105"
  };

  const buttonClasses = cn(baseClasses, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={buttonClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={buttonClasses}>
      {children}
    </button>
  );
}


