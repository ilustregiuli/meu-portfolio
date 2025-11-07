import Layout from '@/components/layout/Layout';
import PageSection from '@/components/ui/PageSection';
import TopRibbon from '@/components/ui/TopRibbon';
import CtaButton from '@/components/ui/CtaButton';
import FeatureCard from '@/components/ui/FeatureCard';
import TestimonialCard from '@/components/ui/TestimonialCard';
import ProjectCard from '@/components/ui/ProjectCard';
import { motion } from 'framer-motion';
import { FiCode } from 'react-icons/fi';

export default function Home({ settings }) {
  return (
    <Layout settings={settings}>
      {settings.sections.topRibbon.enabled && (
        <TopRibbon 
          message={settings.sections.topRibbon.message}
          closeable={settings.sections.topRibbon.closeable}
        />
      )}

      {/* HERO */}
      <PageSection 
        id="hero" 
        vPadding="py-32 md:py-40"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 
            className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent"
            style={{
              background: `linear-gradient(to right, var(--color-brand), var(--color-accent), var(--color-accent2))`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            {settings.sections.hero.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: 'var(--color-text-dark)' }}>
            {settings.sections.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <CtaButton variant="primary" href="#projects">
              {settings.sections.hero.ctaPrimary}
            </CtaButton>
            <CtaButton variant="outline" href="#cta">
              {settings.sections.hero.ctaSecondary}
            </CtaButton>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16">
            {settings.sections.hero.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: 'var(--color-brand)' }}>
                  {stat.number}
                </div>
                <div className="text-sm md:text-base" style={{ color: 'var(--color-text-dark)' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageSection>

      {/* ABOUT */}
      <PageSection id="about" title={settings.sections.about.title}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="prose prose-invert max-w-none">
              {settings.sections.about.content.split('\n\n').map((paragraph, i) => (
                <p key={i} className="mb-4 text-lg leading-relaxed" style={{ color: 'var(--color-text-dark)' }}>
                  {paragraph}
                </p>
              ))}
            </div>
            
            {/* Skills */}
            <div className="mt-8">
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Principais Skills</h3>
              <div className="flex flex-wrap gap-3">
                {settings.sections.about.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 border rounded-lg transition-colors"
                    style={{
                      backgroundColor: 'var(--color-dark-background)',
                      borderColor: 'var(--color-text-dark)',
                      color: 'var(--color-brand)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-brand)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-text-dark)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div 
              className="w-full h-96 opacity-20 rounded-lg flex items-center justify-center"
              style={{
                background: `linear-gradient(to bottom right, var(--color-brand), var(--color-accent), var(--color-accent2))`
              }}
            >
              <FiCode size={120} style={{ color: 'var(--color-brand)', opacity: 0.5 }} />
            </div>
          </motion.div>
        </div>
      </PageSection>

      {/* FEATURES */}
      <PageSection 
        id="features" 
        title={settings.sections.features.title}
        subtitle={settings.sections.features.subtitle}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {settings.sections.features.items.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </PageSection>

      {/* PROJECTS */}
      <PageSection 
        id="projects"
        title={settings.sections.projects.title}
        subtitle={settings.sections.projects.subtitle}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {settings.sections.projects.items.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </PageSection>

      {/* TESTIMONIALS */}
      <PageSection 
        id="testimonials" 
        title={settings.sections.testimonials.title}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {settings.sections.testimonials.items.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </PageSection>

      {/* CTA FINAL */}
      <PageSection 
        id="cta" 
        vPadding="py-20 md:py-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 
            className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent"
            style={{
              background: `linear-gradient(to right, var(--color-brand), var(--color-accent))`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            {settings.sections.cta.title}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: 'var(--color-text-dark)' }}>
            {settings.sections.cta.subtitle}
          </p>
          <CtaButton variant="primary" href={`mailto:${settings.business.brandEmail}`}>
            {settings.sections.cta.button}
          </CtaButton>
          <p className="text-sm mt-6" style={{ color: 'var(--color-text-dark)' }}>
            {settings.sections.cta.secondaryText}
          </p>
        </motion.div>
      </PageSection>
    </Layout>
  );
}

export async function getStaticProps() {
  const business = require('../content/settings/business.json');
  const general = require('../content/settings/general.json');
  const theme = require('../content/settings/theme.json');
  const sections = require('../content/settings/sections.json');

  const settings = {
    business,
    general,
    theme,
    sections
  };

  return { props: { settings } };
}
