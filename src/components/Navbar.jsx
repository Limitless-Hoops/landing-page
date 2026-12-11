import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header style={styles.topbar}>
        <a href="/" className="logo-hover-container" style={{ ...styles.logo, textDecoration: 'none' }}>
          <img src="/logo.svg" alt="Limitless Hoops Logo" style={{ ...styles.logoImg, filter: "brightness(0) invert(1)", transition: 'filter var(--transition-fast)' }} />
          <span className="logo-text-hover" style={{ ...styles.logoText, transition: 'color var(--transition-fast)' }}>LIMITLESS HOOPS</span>
        </a>
        <nav className="nav-links" style={styles.navLinks}>
          <Link to="/about" className="hover-gray-to-white" style={styles.link}>About</Link>
          <Link to="/staff" className="hover-gray-to-white" style={styles.link}>Staff</Link>
          <Link to="/reviews" className="hover-gray-to-white" style={styles.link}>Reviews</Link>
          <Link to="/services" className="hover-gray-to-white" style={styles.link}>Services</Link>
          <Link to="/legal" className="hover-gray-to-white" style={styles.link}>Legal</Link>
        </nav>
        <div className="nav-actions" style={styles.actions}>
          <a href="https://app.limitlesshoops.dev" target="_blank" rel="noopener noreferrer" className="hover-white-to-red" style={styles.actionLink}>User Site</a>
          <span style={styles.actionDivider}>|</span>
          <a href="https://forums.limitlesshoops.dev" target="_blank" rel="noopener noreferrer" className="hover-white-to-red" style={styles.actionLink}>Forums</a>
        </div>
        <button 
          className="hamburger"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="hamburger-bar" style={{ transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
          <span className="hamburger-bar" style={{ opacity: isOpen ? 0 : 1 }}></span>
          <span className="hamburger-bar" style={{ transform: isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
        </button>
      </header>
 
      {/* Mobile Menu */}
      <div style={{ ...styles.mobileMenu, right: isOpen ? 0 : '-100%' }}>
        <nav style={styles.mobileNav}>
          <Link to="/" onClick={() => setIsOpen(false)} className="hover-white-to-red" style={styles.mobileLink}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="hover-white-to-red" style={styles.mobileLink}>About</Link>
          <Link to="/staff" onClick={() => setIsOpen(false)} className="hover-white-to-red" style={styles.mobileLink}>Staff</Link>
          <Link to="/reviews" onClick={() => setIsOpen(false)} className="hover-white-to-red" style={styles.mobileLink}>Reviews</Link>
          <Link to="/services" onClick={() => setIsOpen(false)} className="hover-white-to-red" style={styles.mobileLink}>Services</Link>
          <Link to="/legal" onClick={() => setIsOpen(false)} className="hover-white-to-red" style={styles.mobileLink}>Legal</Link>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
            <a href="https://app.limitlesshoops.dev" target="_blank" rel="noopener noreferrer" className="hover-white-to-red" style={styles.mobileActionLink} onClick={() => setIsOpen(false)}>User Site</a>
            <span style={styles.mobileActionDivider}>|</span>
            <a href="https://forums.limitlesshoops.dev" target="_blank" rel="noopener noreferrer" className="hover-white-to-red" style={styles.mobileActionLink} onClick={() => setIsOpen(false)}>Forums</a>
          </div>
        </nav>
      </div>
    </>
  );
}
 
const styles = {
  topbar: {
    position: 'fixed',
    top: 0, left: 0, width: '100%', height: '80px',
    background: 'rgba(5, 5, 5, 0.85)',
    backdropFilter: 'blur(10px)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '0 2rem', zIndex: 1000,
    borderBottom: '1px solid rgba(255,255,255,0.08)'
  },
  logo: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  logoImg: { height: '40px' },
  logoText: { fontWeight: 900, fontSize: '1.25rem', letterSpacing: '2px', color: '#fff' },
  navLinks: { display: 'flex', gap: '1.5rem' },
  link: { fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' },
  actions: { display: 'flex', alignItems: 'center' },
  actionLink: { fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#fff', textDecoration: 'none' },
  actionDivider: { margin: '0 0.5rem', color: 'rgba(255, 255, 255, 0.3)', fontWeight: 300 },
  mobileMenu: { position: 'fixed', top: 0, width: '100%', height: '100vh', background: '#050505', zIndex: 999, display: 'flex', justifyContent: 'center', alignItems: 'center', transition: '0.4s ease' },
  mobileNav: { display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'center' },
  mobileLink: { fontSize: '1.5rem', fontWeight: 800, textTransform: 'uppercase' },
  mobileActionLink: { fontSize: '1.5rem', fontWeight: 800, textTransform: 'uppercase', color: '#fff', textDecoration: 'none' },
  mobileActionDivider: { fontSize: '1.5rem', color: 'rgba(255, 255, 255, 0.3)', fontWeight: 300 }
};


