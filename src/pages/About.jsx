import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import StaffCard from '../components/StaffCard';
import { useSiteContent } from '../context/SiteContentContext';

export default function About() {
  const { siteContent, staff } = useSiteContent();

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

  // Split about_text by double newlines to render multiple paragraphs
  const paragraphs = siteContent.about_text
    ? siteContent.about_text.split('\n\n')
    : [];

  const featuredStaff = siteContent.featured_employees || [];

  return (
    <div className="scroller">
      <section className="content-section">
        <div className="split-layout">
          <div className="split-content glass-card" style={{border: 'none'}}>
            <h1 className="section-title">ABOUT <span className="neon-text">US</span></h1>
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div 
            className="split-image" 
            style={{
              backgroundImage: `url('${siteContent.about_image_url || 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=1000'}')`
            }}
          ></div>
        </div>
      </section>

      <section className="content-section dark-bg">
        <h2 className="section-title text-center">OUR <span className="neon-text">STAFF</span></h2>
        <p className="section-subtitle text-center">Meet the experts pushing you to your limits.</p>
        {featuredStaff.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
            <p>No featured staff.</p>
          </div>
        ) : (
          <>
            <div className="grid-layout three-cols" style={{ marginBottom: '3rem' }}>
              {featuredStaff.map((member) => (
                <StaffCard key={member.id} member={member} />
              ))}
            </div>
            <div style={{ textAlign: 'center' }}>
              <Link to="/staff" className="btn btn-outline hover-white-to-red btn-large">See All Staff</Link>
            </div>
          </>
        )}
      </section>

    </div>
  );
}
