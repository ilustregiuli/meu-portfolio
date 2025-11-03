import { FiStar } from 'react-icons/fi';

export default function TestimonialCard({ name, role, rating, text }) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="bg-[#1e1f29] p-6 rounded-lg border border-[#44475a] hover:border-[#bd93f9] transition-all duration-300">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 rounded-full bg-[#bd93f9] flex items-center justify-center text-[#282a36] font-bold text-lg mr-4">
          {initials}
        </div>
        <div>
          <h4 className="font-bold text-[#f8f8f2]">{name}</h4>
          <p className="text-sm text-[#6272a4]">{role}</p>
        </div>
      </div>
      <div className="flex mb-3 text-[#ffb86c]">
        {[...Array(rating)].map((_, i) => (
          <FiStar key={i} className="fill-current" />
        ))}
      </div>
      <p className="text-[#f8f8f2] italic relative pl-6">
        <span className="absolute left-0 text-4xl text-[#bd93f9] opacity-30">"</span>
        {text}
      </p>
    </div>
  );
}


