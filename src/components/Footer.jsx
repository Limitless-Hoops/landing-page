import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';

export default function Footer() {
  const { siteContent } = useSiteContent();

  return (
    <footer style={styles.footer}>
      <div style={styles.content}>
        <div
          className="logo-hover-container"
          style={{
            ...styles.logoBlock,
            margin: 0,
            padding: 0
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img
            src="/logo.svg"
            alt="Limitless Hoops Logo"
            style={{
              ...styles.logoImg,
              filter: "brightness(0) invert(1)",
              transition: 'filter var(--transition-fast)'
            }}
          />

          <span className="logo-text-hover" style={{ ...styles.logoText, transition: 'color var(--transition-fast)' }}>LIMITLESS HOOPS</span>
        </div>
        <div style={styles.linksBlock}>
          <Link to="/about" className="hover-gray-to-white" style={styles.link}>About</Link>
          <Link to="/staff" className="hover-gray-to-white" style={styles.link}>Staff</Link>
          <Link to="/reviews" className="hover-gray-to-white" style={styles.link}>Reviews</Link>
          <Link to="/services" className="hover-gray-to-white" style={styles.link}>Services</Link>
          <Link to="/legal" className="hover-gray-to-white" style={styles.link}>Legal & Privacy</Link>
        </div>
        <div style={styles.socialsBlock}>
          {siteContent.social_youtube && (
            <a href={siteContent.social_youtube} target="_blank" rel="noopener noreferrer" className="hover-gray-to-white" style={styles.socialIcon}>
              <i className="fa-brands fa-youtube"></i>
            </a>
          )}
          {siteContent.social_facebook && (
            <a href={siteContent.social_facebook} target="_blank" rel="noopener noreferrer" className="hover-gray-to-white" style={styles.socialIcon}>
              <i className="fa-brands fa-facebook-f"></i>
            </a>
          )}
          {siteContent.social_instagram && (
            <a href={siteContent.social_instagram} target="_blank" rel="noopener noreferrer" className="hover-gray-to-white" style={styles.socialIcon}>
              <i className="fa-brands fa-instagram"></i>
            </a>
          )}
          {siteContent.social_twitter && (
            <a href={siteContent.social_twitter} target="_blank" rel="noopener noreferrer" className="hover-gray-to-white" style={styles.socialIcon}>
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          )}
          {siteContent.social_tiktok && (
            <a href={siteContent.social_tiktok} target="_blank" rel="noopener noreferrer" className="hover-gray-to-white" style={styles.socialIcon}>
              <i className="fa-brands fa-tiktok"></i>
            </a>
          )}
        </div>
      </div>
      <div style={styles.bottom}>
        <p>&copy; 2026 Limitless Hoops. All rights reserved.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: '#050505',
    borderTop: '1px solid rgba(255,255,255,0.08)',
    padding: '4rem 2rem 2rem',
    marginTop: 'auto'
  },
  content: {
    maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '3rem', marginBottom: '3rem'
  },
  logoBlock: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  logoImg: { height: '30px' },
  logoText: { fontWeight: 900, fontSize: '1.2rem', color: '#fff' },
  linksBlock: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  link: { fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem' },
  socialsBlock: { display: 'flex', gap: '1rem', fontSize: '1.5rem' },
  socialIcon: { transition: 'color 0.2s' },
  bottom: { textAlign: 'center', color: '#555', fontSize: '0.9rem', paddingTop: '2rem', borderTop: '1px solid #111' }
};
