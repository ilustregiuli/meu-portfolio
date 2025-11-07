import * as Icons from 'react-icons/fi';

export default function FeatureCard({ icon, title, description }) {
  const IconComponent = Icons[icon] || Icons.FiCode;

  return (
    <div 
      className="p-6 rounded-lg border transition-all duration-300 hover:scale-105 hover:shadow-lg"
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
      <div className="mb-4" style={{ color: 'var(--color-brand)' }}>
        <IconComponent size={32} />
      </div>
      <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>{title}</h3>
      <p style={{ color: 'var(--color-text-dark)' }}>{description}</p>
    </div>
  );
}

