import { FiGithub, FiExternalLink } from 'react-icons/fi';

export default function ProjectCard({ name, description, tech, link, github }) {
  return (
    <div 
      className="rounded-lg border transition-all duration-300 overflow-hidden hover:scale-105 hover:shadow-lg"
      style={{ 
        backgroundColor: 'var(--color-dark-background)',
        borderColor: 'var(--color-text-dark)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-brand)';
        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(99, 102, 241, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-text-dark)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <div 
        className="h-48 bg-gradient-to-br opacity-20"
        style={{
          background: `linear-gradient(to bottom right, var(--color-brand), var(--color-accent))`
        }}
      ></div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>{name}</h3>
        <p className="mb-4" style={{ color: 'var(--color-text-dark)' }}>{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((t, i) => (
            <span 
              key={i} 
              className="px-3 py-1 text-sm rounded-full border"
              style={{
                backgroundColor: 'var(--color-background)',
                color: 'var(--color-brand)',
                borderColor: 'var(--color-text-dark)'
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors"
              style={{ color: 'var(--color-text-dark)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
            >
              <FiGithub /> Código
            </a>
          )}
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors"
              style={{ color: 'var(--color-text-dark)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-brand)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dark)'}
            >
              <FiExternalLink /> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}




