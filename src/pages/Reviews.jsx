import { useState, useEffect } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import Pagination from '../components/Pagination';

export default function Reviews() {
  const { siteContent, reviews } = useSiteContent();
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterRating, setFilterRating] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let result = [...reviews];

    // Category filter
    if (filterCategory !== 'All') {
      result = result.filter(
        r => 
          (r.role && r.role.toLowerCase() === filterCategory.toLowerCase()) || 
          (r.category && r.category.toLowerCase() === filterCategory.toLowerCase())
      );
    }

    // Rating filter
    if (filterRating !== 'All') {
      result = result.filter(r => r.rating === parseInt(filterRating));
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'oldest') {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'highest-rating') {
        return b.rating - a.rating;
      } else if (sortBy === 'lowest-rating') {
        return a.rating - b.rating;
      }
      return 0;
    });

    setFilteredReviews(result);
    setCurrentPage(1);
  }, [reviews, filterCategory, filterRating, sortBy]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(filteredReviews.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedReviews = filteredReviews.slice(startIndex, startIndex + ITEMS_PER_PAGE);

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
    <div className="content-section" style={{ minHeight: '80vh', paddingBottom: '4rem' }}>
      <div className="section-header text-center" style={{ marginBottom: '3rem' }}>
        <h1 className="section-title">
          {formatTitle(siteContent.reviews_title || 'ATHLETE TESTIMONIALS')}
        </h1>
        <p className="section-subtitle">
          {siteContent.reviews_subtitle || 'Real feedback from players, parents, and coaches who elevated their game.'}
        </p>
      </div>

      {reviews.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          <p style={{ fontSize: '1.2rem' }}>No reviews available.</p>
        </div>
      ) : (
        <>
          {/* Info Notice Box */}
          <div className="glass-card" style={styles.noticeBox}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <i className="fa-solid fa-circle-info" style={{ color: 'var(--neon-accent)', fontSize: '1.5rem' }}></i>
              <p style={{ margin: 0, fontSize: '0.95rem', color: '#ccc' }}>
                <strong>Want to leave a review?</strong> You must be signed in to your Limitless Hoops account. Since this is our public landing page, submitting reviews directly here is disabled. If you have questions, feedback, or concerns, please feel free to sign into our forums site to leave a review <a href="https://forums.limitlesshoops.dev/contact" className="hover-white-to-red" style={{ fontWeight: 'bold', textDecoration: 'underline' }}>here</a>.
              </p>
            </div>
          </div>

          {/* Controls: Filtering and Sorting */}
          <div style={styles.controlsContainer}>
            <div style={styles.controlGroup}>
              <label style={styles.label}>Role:</label>
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)} 
                style={styles.select}
              >
                <option value="All">All Roles</option>
                <option value="Player">Players</option>
                <option value="Parent">Parents</option>
                <option value="Coach">Coaches</option>
              </select>
            </div>

            <div style={styles.controlGroup}>
              <label style={styles.label}>Rating:</label>
              <select 
                value={filterRating} 
                onChange={(e) => setFilterRating(e.target.value)} 
                style={styles.select}
              >
                <option value="All">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
              </select>
            </div>

            <div style={styles.controlGroup}>
              <label style={styles.label}>Sort By:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                style={styles.select}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest-rating">Highest Rating</option>
                <option value="lowest-rating">Lowest Rating</option>
              </select>
            </div>
          </div>

          {/* Reviews Grid */}
          {filteredReviews.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              <i className="fa-solid fa-magnifying-glass" style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--neon-accent)' }}></i>
              <p>No reviews match your selected filters.</p>
            </div>
          ) : (
            <>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
              
              <div className="grid-layout two-cols">
                {paginatedReviews.map((review) => (
                  <div key={review.id} className="glass-card" style={styles.reviewCard}>
                    <div style={styles.cardHeader}>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem', color: '#fff' }}>{review.author}</h3>
                        <span style={{ fontSize: '0.85rem', color: 'var(--neon-accent)', fontWeight: 800, textTransform: 'uppercase' }}>
                          {review.role} • {review.category}
                        </span>
                      </div>
                      <div style={styles.stars}>
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i} 
                            className={`fa-solid fa-star ${i < review.rating ? 'active-star' : 'inactive-star'}`}
                            style={{ color: i < review.rating ? '#eab308' : '#374151', fontSize: '0.9rem', marginLeft: '2px' }}
                          ></i>
                        ))}
                      </div>
                    </div>
                    <p style={{ fontStyle: 'italic', color: '#d1d5db', fontSize: '1.05rem', lineHeight: '1.6', flex: 1 }}>
                      "{review.text}"
                    </p>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '1.5rem', textAlign: 'right' }}>
                      Posted on {new Date(review.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>

              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          )}
        </>
      )}
    </div>

  );
}

const styles = {
  noticeBox: {
    padding: '1.5rem',
    marginBottom: '2.5rem',
    borderLeft: '4px solid var(--neon-accent)',
    borderRadius: '8px',
  },
  controlsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.5rem',
    marginBottom: '2.5rem',
    padding: '1.5rem',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
  },
  controlGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flex: '1 1 200px',
  },
  label: {
    fontWeight: '800',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: '#9ca3af',
  },
  select: {
    flex: 1,
    padding: '0.6rem 1rem',
    background: '#141414',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '4px',
    color: '#fff',
    fontFamily: 'inherit',
    fontWeight: '600',
    fontSize: '0.9rem',
    outline: 'none',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
  },
  reviewCard: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '220px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1.25rem',
  },
  stars: {
    display: 'flex',
  }
};
