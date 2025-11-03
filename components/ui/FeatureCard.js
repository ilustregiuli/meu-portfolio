import * as Icons from 'react-icons/fi';

export default function FeatureCard({ icon, title, description }) {
  const IconComponent = Icons[icon] || Icons.FiCode;

  return (
    <div className="bg-[#1e1f29] p-6 rounded-lg border border-[#44475a] hover:border-[#bd93f9] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#bd93f9]/20">
      <div className="mb-4 text-[#bd93f9]">
        <IconComponent size={32} />
      </div>
      <h3 className="text-xl font-bold mb-2 text-[#f8f8f2]">{title}</h3>
      <p className="text-[#6272a4]">{description}</p>
    </div>
  );
}

