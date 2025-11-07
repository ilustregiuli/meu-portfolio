import Head from 'next/head';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';

export default function Layout({ children, settings }) {
  return (
    <>
      <Head>
        <title>{settings.general.seoTitle}</title>
        <meta name="description" content={settings.general.seoDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={settings.general.favicon} />
        
        {/* Open Graph */}
        <meta property="og:title" content={settings.general.seoTitle} />
        <meta property="og:description" content={settings.general.seoDescription} />
        <meta property="og:image" content={settings.general.openGraphImage} />
        <meta property="og:url" content={settings.general.siteUrl} />
        <meta property="og:type" content="website" />
      </Head>

      <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-text)' }}>
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
      </div>
    </>
  );
}




