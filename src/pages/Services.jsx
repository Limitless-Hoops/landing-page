import { useEffect } from 'react';
import { useSiteContent } from '../context/SiteContentContext';

export default function Services() {
  const { siteContent, services } = useSiteContent();

  useEffect(() => window.scrollTo(0, 0), []);

  const formatTitle = (titleText) => {
    if (!titleText) return '';
    const words = titleText.trim().split(' ');
    if (words.length <= 1) return titleText;
    const lastWord = words.pop();
    return (
      <>
        {words.join(' ')} <span className="neon-text">{lastWord}</span>
      </>
    );
  };

  return (
    <div className="scroller">
      <section className="content-section text-center">
        <h1 className="section-title">
          {formatTitle(siteContent.services_title || 'WHAT WE OFFER')}
        </h1>
        <p className="section-subtitle" style={{maxWidth: '600px', margin: '0 auto 4rem'}}>
          {siteContent.services_subtitle || 'From 1-on-1 grinds to full-scale battle leagues, we have the programs to elevate your game.'}
        </p>
        {services.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <p style={{ color: '#9ca3af' }}>No services available.</p>
          </div>
        ) : (
          <div className="grid-layout three-cols text-center">
            {services.map((service) => (
              <div key={service.id} className="glass-card" style={{paddingTop: '2.5rem', paddingBottom: '2.5rem'}}>
                <h3 style={{fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--neon-accent)'}}>{service.title}</h3>
                <p style={{marginTop: '1rem', lineHeight: '1.6'}}>{service.summary}</p>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

const styles = {
  // Styles removed since icons were removed
};
