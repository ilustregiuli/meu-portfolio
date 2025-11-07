import { FiGithub, FiLinkedin, FiInstagram, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer({ settings }) {
  const socialIcons = {
    github: FiGithub,
    linkedin: FiLinkedin,
    instagram: FiInstagram,
    whatsapp: FaWhatsapp
  };

  return (
    <footer 
      className="border-t py-12"
      style={{ 
        backgroundColor: 'var(--color-dark-background)',
        borderColor: 'var(--color-text-dark)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
              {settings.business.brandName}
            </h3>
            <p className="text-sm" style={{ color: 'var(--color-text-dark)' }}>{settings.business.brandTagline}</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--color-text)' }}>Links Rápidos</h4>
            <ul className="space-y-2">
              {['about', 'features', 'projects', 'cta'].map((section) => (
                <li key={section}>
                  <a 
                    href={`#${section}`} 
                    className="transition-colors text-sm"
                    style={{ color: 'var(--color-text-dark)' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
                  >
                    {section === 'about' ? 'Sobre' : 
                     section === 'features' ? 'Habilidades' :
                     section === 'projects' ? 'Projetos' : 'Contato'}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          {settings.theme.footer.showSocial && (
            <div>
              <h4 className="font-semibold mb-4" style={{ color: 'var(--color-text)' }}>Redes Sociais</h4>
              <div className="flex gap-4">
                {Object.entries(settings.business.social).map(([key, url]) => {
                  const Icon = socialIcons[key];
                  if (!Icon || !url) return null;
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors"
                      style={{ color: 'var(--color-text-dark)' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
                      aria-label={key}
                    >
                      <Icon size={24} />
                    </a>
                  );
                })}
              </div>
              <div className="mt-4">
                <a
                  href={`mailto:${settings.business.brandEmail}`}
                  className="flex items-center gap-2 transition-colors text-sm"
                  style={{ color: 'var(--color-text-dark)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
                >
                  <FiMail size={16} />
                  {settings.business.brandEmail}
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="border-t pt-8 text-center" style={{ borderColor: 'var(--color-text-dark)' }}>
          <p className="text-sm" style={{ color: 'var(--color-text-dark)' }}>
            {settings.theme.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}




