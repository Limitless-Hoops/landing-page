import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';

export default function Home() {
  const { siteContent, featuredReviews } = useSiteContent();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  const getEmbedUrl = (url) => {
    if (!url) return 'https://www.youtube.com/embed/dQw4w9WgXcQ?controls=0';
    if (url.includes('youtube.com/embed/')) return url;
    
    let videoId = '';
    try {
      if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1].split(/[?#]/)[0];
      } else if (url.includes('youtube.com/watch')) {
        const urlParams = new URLSearchParams(url.split('?')[1]);
        videoId = urlParams.get('v');
      } else if (url.includes('youtube.com/shorts/')) {
        videoId = url.split('youtube.com/shorts/')[1].split(/[?#]/)[0];
      }
    } catch (e) {
      console.error('Error parsing youtube url', e);
    }
    
    // Validate video ID is alphanumeric + hyphens/underscores only (standard YouTube ID format)
    if (videoId && /^[a-zA-Z0-9_-]{1,20}$/.test(videoId)) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  return (
    <div className="scroller">
      {/* Hero Section */}
      <section className="hero wrapper" style={styles.heroWrapper}>
        <div 
          className="hero-background layer" 
          style={{
            ...styles.heroBackground,
            backgroundImage: `linear-gradient(to bottom, rgba(5,5,5,0.4), #141414), url('${siteContent.hero_background_image || 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1920&q=80'}')`
          }}
        ></div>
        <div className="hero-overlay layer" style={styles.heroOverlay}></div>
        <div className="hero-content layer" style={styles.heroContent}>
          <h1 className="animate-enter hero-title" style={styles.heroTitle}>
            {formatTitle(siteContent.hero_title || 'BE YOUR OWN HERO.')}
          </h1>
          <p className="subtitle animate-enter-delay" style={styles.subtitle}>
            {siteContent.hero_subtitle}
          </p>
          <div className="hero-actions animate-enter-delay-2" style={styles.actions}>
            <a href="https://app.limitlesshoops.dev" target="_blank" rel="noopener noreferrer" className="btn btn-outline hover-white-to-red btn-large">Get Started</a>
            <a href="#video-intro" className="btn btn-outline hover-white-to-red btn-large">Watch Video <i className="fa-solid fa-play"></i></a>
          </div>
          
          <div className="social-strip animate-enter-delay-3" style={styles.socialStrip}>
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
      </section>

      {/* Video Intro Section */}
      <section id="video-intro" className="content-section full-width">
        <div className="section-header text-center">
          <h2 className="section-title">
            {formatTitle(siteContent.video_section_title || 'THE LIMITLESS VISION')}
          </h2>
          <p className="section-subtitle">{siteContent.video_section_subtitle}</p>
        </div>
        <div className="video-container glass-card" style={styles.videoContainer}>
          <iframe 
            width="100%" 
            height="100%" 
            src={getEmbedUrl(siteContent.youtube_video_url)} 
            title="Limitless Hoops Introduction" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
            loading="lazy">
          </iframe>
        </div>
      </section>

      {/* Testimonials Snippet */}
      <section className="content-section dark-bg">
        <h2 className="section-title text-center">
          {formatTitle(siteContent.reviews_title || 'PROVEN RESULTS')}
        </h2>
        {featuredReviews.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
            <p>No featured reviews.</p>
          </div>
        ) : (
          <div className="grid-layout two-cols" style={{marginTop: '3rem'}}>
            {featuredReviews.slice(0, 2).map((review) => (
              <div key={review.id} className="glass-card">
                <i className="fa-solid fa-quote-left" style={styles.quoteIcon}></i>
                <p style={{fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1.5rem'}}>
                  "{review.text}"
                </p>
                <div style={{fontWeight: 800, color: 'var(--neon-accent)'}}>
                  - {review.author}, {review.role}
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/reviews" className="btn btn-outline hover-white-to-red btn-large">See More Reviews</Link>
        </div>
      </section>
    </div>
  );
}


const styles = {
  heroWrapper: {
    position: 'relative', height: '90vh', minHeight: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 2rem'
  },
  heroBackground: {
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
    backgroundPosition: 'center center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    zIndex: -2,
  },
  heroOverlay: {
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
    background: 'radial-gradient(circle at center, transparent 0%, #141414 100%)', zIndex: -1
  },
  heroContent: { maxWidth: '800px', zIndex: 1 },
  heroTitle: { fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '1rem', textShadow: '0 10px 30px rgba(0,0,0,0.8)' },
  subtitle: { fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: '#9ca3af', marginBottom: '2.5rem', fontWeight: 400 },
  actions: { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' },
  socialStrip: { display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '3rem' },
  socialIcon: { fontSize: '1.5rem', color: '#fff', transition: 'all 0.2s' },
  videoContainer: {
    maxWidth: '1000px', margin: '0 auto', aspectRatio: '16/9', overflow: 'hidden', padding: 0
  },
  quoteIcon: { fontSize: '2rem', color: 'rgba(153, 0, 0, 0.4)', marginBottom: '1rem' }
};
