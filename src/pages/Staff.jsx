import { useState, useEffect } from 'react';
import {
  EmptyState,
  Input,
  Pagination,
  ProfileCard,
  Reveal,
  SectionHeader,
} from '@lh/ui';
import { useSiteContent } from '../context/SiteContentContext';

const ITEMS_PER_PAGE = 10;

export default function Staff() {
  const { staff } = useSiteContent();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStaff, setFilteredStaff] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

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
      (member) =>
        member.name.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query),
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
    <section className="mx-auto min-h-[75vh] max-w-6xl px-6 py-14 sm:py-16">
      <Reveal>
        <SectionHeader
          as="h1"
          title="OUR TEAM"
          subtitle="Meet the world-class professionals who push boundaries and drive results."
          motion="none"
          className="mb-8"
        />
      </Reveal>

      <Reveal delay={60} className="mx-auto mb-8 max-w-sm">
        <Input
          type="text"
          placeholder="Search by name or title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leadingIcon={
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
            </svg>
          }
        />
      </Reveal>

      {filteredStaff.length === 0 ? (
        <EmptyState
          description="No team members found matching your search."
          icon={
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          }
        />
      ) : (
        <>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedStaff.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 50}>
                <ProfileCard
                  name={member.name}
                  role={member.role}
                  bio={member.shortDesc}
                  avatarSrc={member.avatar}
                />
              </Reveal>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}
