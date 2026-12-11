import { useState } from 'react';

export default function StaffCard({ member }) {
  const [expanded, setExpanded] = useState(false);
  const bio = member.shortDesc || '';
  const shouldTruncate = bio.length > 100;
  const displayBio = (shouldTruncate && !expanded) ? `${bio.substring(0, 100)}...` : bio;

  return (
    <div className="glass-card text-center" style={styles.card}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <img src={member.avatar} alt={member.name} style={styles.avatar} />
        <h3 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '0.25rem' }}>{member.name}</h3>
        <p style={styles.role}>{member.role}</p>
        <p style={styles.shortDesc}>{displayBio}</p>
      </div>

      {shouldTruncate && (
        <button 
          onClick={() => setExpanded(!expanded)} 
          className="hover-white-to-red"
          style={styles.btn}
        >
          {expanded ? 'Show Less' : 'See More'}
        </button>
      )}
    </div>
  );
}

const styles = {
  card: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    height: '100%',
    padding: '2rem 1.5rem'
  },
  avatar: { width: '100px', height: '100px', borderRadius: '50%', border: '2px solid var(--neon-accent)', objectFit: 'cover', marginBottom: '1.25rem' },
  role: { color: 'var(--neon-accent)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', fontSize: '0.85rem' },
  shortDesc: { fontSize: '0.95rem', color: '#ccc', marginBottom: '0.5rem' },
  longDesc: { fontSize: '0.9rem', color: '#9ca3af', marginTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', textAlign: 'left', width: '100%', lineHeight: '1.5' },
  btn: { background: 'none', border: 'none', color: '#fff', fontWeight: '800', textTransform: 'uppercase', cursor: 'pointer', fontSize: '0.8rem', marginTop: '1rem', letterSpacing: '1px', outline: 'none' }
};
