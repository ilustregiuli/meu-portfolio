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
    <footer className="bg-[#1e1f29] border-t border-[#44475a] py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-[#f8f8f2] mb-2">
              {settings.business.brandName}
            </h3>
            <p className="text-[#6272a4] text-sm">{settings.business.brandTagline}</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-[#f8f8f2] mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-[#6272a4] hover:text-[#bd93f9] transition-colors text-sm">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#features" className="text-[#6272a4] hover:text-[#bd93f9] transition-colors text-sm">
                  Habilidades
                </a>
              </li>
              <li>
                <a href="#projects" className="text-[#6272a4] hover:text-[#bd93f9] transition-colors text-sm">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#cta" className="text-[#6272a4] hover:text-[#bd93f9] transition-colors text-sm">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          {settings.theme.footer.showSocial && (
            <div>
              <h4 className="font-semibold text-[#f8f8f2] mb-4">Redes Sociais</h4>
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
                      className="text-[#6272a4] hover:text-[#bd93f9] transition-colors"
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
                  className="flex items-center gap-2 text-[#6272a4] hover:text-[#bd93f9] transition-colors text-sm"
                >
                  <FiMail size={16} />
                  {settings.business.brandEmail}
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-[#44475a] pt-8 text-center">
          <p className="text-[#6272a4] text-sm">
            {settings.theme.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}


