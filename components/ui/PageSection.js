export default function PageSection({ 
  id, 
  title, 
  subtitle, 
  bgColor,
  vPadding = "py-16 md:py-24",
  hPadding = "px-4 md:px-8",
  children 
}) {
  const defaultBg = { backgroundColor: 'var(--color-background)' };
  
  const sectionStyle = bgColor 
    ? undefined 
    : defaultBg;
  
  const sectionClass = bgColor ? bgColor : '';
  
  return (
    <section 
      id={id} 
      className={`${sectionClass} ${vPadding}`}
      style={sectionStyle}
    >
      <div className={`max-w-7xl mx-auto ${hPadding}`}>
        {title && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>{title}</h2>
            {subtitle && <p className="text-lg" style={{ color: 'var(--color-text-dark)' }}>{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}




