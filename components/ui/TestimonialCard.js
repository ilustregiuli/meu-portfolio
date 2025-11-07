import { FiStar } from 'react-icons/fi';

export default function TestimonialCard({ name, role, rating, text }) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div 
      className="p-6 rounded-lg border transition-all duration-300"
      style={{ 
        backgroundColor: 'var(--color-dark-background)',
        borderColor: 'var(--color-text-dark)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-brand)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-text-dark)';
      }}
    >
      <div className="flex items-center mb-4">
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mr-4"
          style={{
            backgroundColor: 'var(--color-brand)',
            color: 'var(--color-background)'
          }}
        >
          {initials}
        </div>
        <div>
          <h4 className="font-bold" style={{ color: 'var(--color-text)' }}>{name}</h4>
          <p className="text-sm" style={{ color: 'var(--color-text-dark)' }}>{role}</p>
        </div>
      </div>
      <div className="flex mb-3" style={{ color: 'var(--color-warning)' }}>
        {[...Array(rating)].map((_, i) => (
          <FiStar key={i} className="fill-current" />
        ))}
      </div>
      <p className="italic relative pl-6" style={{ color: 'var(--color-text)' }}>
        <span className="absolute left-0 text-4xl opacity-30" style={{ color: 'var(--color-brand)' }}>"</span>
        {text}
      </p>
    </div>
  );
}




