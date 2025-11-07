import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import CtaButton from './CtaButton';

export default function Header({ settings }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Início', href: '#hero' },
    { label: 'Sobre', href: '#about' },
    { label: 'Habilidades', href: '#features' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Depoimentos', href: '#testimonials' },
    { label: 'Contato', href: '#cta' }
  ];

  const headerStyle = isScrolled
    ? {
        backgroundColor: 'var(--color-header-bg, rgba(15, 23, 42, 0.95))',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-text-dark)',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
      }
    : { backgroundColor: 'transparent' };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={headerStyle}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          <a
            href="#hero"
            className="text-xl font-bold transition-colors"
            style={{ color: 'var(--color-text)' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text)'}
          >
            {settings.business.brandName}
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors font-medium"
                style={{ color: 'var(--color-text-dark)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
              >
                {item.label}
              </a>
            ))}
            <CtaButton variant="primary" href="#cta">
              Contato
            </CtaButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            style={{ color: 'var(--color-text)' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t"
            style={{ 
              backgroundColor: 'var(--color-dark-background)',
              borderColor: 'var(--color-text-dark)'
            }}
          >
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block transition-colors font-medium py-2"
                  style={{ color: 'var(--color-text-dark)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
                >
                  {item.label}
                </a>
              ))}
              <CtaButton variant="primary" href="#cta" className="w-full">
                Contato
              </CtaButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

