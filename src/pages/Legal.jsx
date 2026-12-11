import { useEffect } from 'react';
import { useSiteContent } from '../context/SiteContentContext';

export default function Legal() {
  const { siteContent, legal } = useSiteContent();

  useEffect(() => window.scrollTo(0, 0), []);

  // Dynamically group sections by category
  const categories = {};
  legal.forEach((s) => {
    const cat = s.category || 'terms';
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(s);
  });
  
  // Get unique category names in order they appear, but put 'terms' and 'privacy' first if they exist
  const catNames = Object.keys(categories).sort((a, b) => {
    if (a === 'terms') return -1;
    if (b === 'terms') return 1;
    if (a === 'privacy') return -1;
    if (b === 'privacy') return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="scroller">
      <section className="content-section" style={{maxWidth: '800px'}}>
        <div className="glass-card">
          {legal.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <p style={styles.text}>No legal documents available.</p>
            </div>
          ) : (
            <>
              {catNames.map((catName, index) => {
                const sections = categories[catName];
                const displayTitle = catName === 'terms' ? 'LAW DOCUMENTS' : catName.toUpperCase();
                
                return (
                  <div key={catName}>
                    {index > 0 && <hr style={styles.divider} />}
                    <h2 className="section-title" style={{marginTop: index === 0 ? '0' : '3rem'}}>
                      {displayTitle.split(' ')[0]} {displayTitle.split(' ').slice(1).length > 0 && <span className="neon-text">{displayTitle.split(' ').slice(1).join(' ')}</span>}
                    </h2>
                    {sections.map((section, idx) => (
                      <div key={section.id} style={{ marginBottom: '2rem' }}>
                        <h3 style={styles.heading}>{idx + 1}. {section.title}</h3>
                        {section.description.split('\n\n').map((para, pIdx) => (
                          <p key={pIdx} style={styles.text}>{para}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                );
              })}
            </>
          )}
          
          <div style={{marginTop: '4rem', textAlign: 'center'}}>
            <a href="mailto:legal@limitlesshoops.dev" className="text-link">Contact our Legal Team</a>
          </div>
        </div>
      </section>
    </div>
  );
}


const styles = {
  heading: { marginBottom: '1rem', color: '#fff', fontSize: '1.2rem' },
  text: { marginBottom: '1.5rem', color: '#9ca3af', lineHeight: '1.8' },
  divider: { border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '3rem 0' }
};
