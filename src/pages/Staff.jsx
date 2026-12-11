import { useState, useEffect } from 'react';
import StaffCard from '../components/StaffCard';
import { useSiteContent } from '../context/SiteContentContext';
import Pagination from '../components/Pagination';

export default function Staff() {
  const { staff } = useSiteContent();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStaff, setFilteredStaff] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      setFilteredStaff(staff);
      setCurrentPage(1);
      return;
    }

    const filtered = staff.filter(
      member => 
        member.name.toLowerCase().includes(query) || 
        member.role.toLowerCase().includes(query)
    );
    setFilteredStaff(filtered);
    setCurrentPage(1);
  }, [searchQuery, staff]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(filteredStaff.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedStaff = filteredStaff.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="content-section" style={{ minHeight: '80vh', paddingBottom: '4rem' }}>
      <div className="section-header text-center" style={{ marginBottom: '3rem' }}>
        <h1 className="section-title">OUR <span className="neon-text">TEAM</span></h1>
        <p className="section-subtitle">Meet the world-class professionals who push boundaries and drive results.</p>
      </div>

      {/* Search Input */}
      <div style={styles.searchContainer}>
        <i className="fa-solid fa-magnifying-glass" style={styles.searchIcon}></i>
        <input 
          type="text" 
          placeholder="Search by name or title..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* Staff Grid */}
      {filteredStaff.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          <i className="fa-solid fa-user-minus" style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--neon-accent)' }}></i>
          <p>No team members found matching your search.</p>
        </div>
      ) : (
        <>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />

          <div className="grid-layout three-cols">
            {paginatedStaff.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}

const styles = {
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    maxWidth: '500px',
    margin: '0 auto 3rem',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '8px',
    padding: '0.75rem 1.25rem',
    gap: '0.75rem',
  },
  searchIcon: {
    color: '#9ca3af',
    fontSize: '1.1rem',
  },
  searchInput: {
    flex: 1,
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '1rem',
    fontFamily: 'inherit',
    outline: 'none',
  }
};
