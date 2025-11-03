import { FiGithub, FiExternalLink } from 'react-icons/fi';

export default function ProjectCard({ name, description, tech, link, github }) {
  return (
    <div className="bg-[#1e1f29] rounded-lg border border-[#44475a] hover:border-[#bd93f9] transition-all duration-300 overflow-hidden hover:scale-105 hover:shadow-lg hover:shadow-[#bd93f9]/20">
      <div className="h-48 bg-gradient-to-br from-[#bd93f9] to-[#ff79c6] opacity-20"></div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-[#f8f8f2]">{name}</h3>
        <p className="text-[#6272a4] mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((t, i) => (
            <span key={i} className="px-3 py-1 bg-[#282a36] text-[#bd93f9] text-sm rounded-full border border-[#44475a]">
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
              className="flex items-center gap-2 text-[#6272a4] hover:text-[#bd93f9] transition-colors"
            >
              <FiGithub /> Código
            </a>
          )}
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#6272a4] hover:text-[#bd93f9] transition-colors"
            >
              <FiExternalLink /> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}


