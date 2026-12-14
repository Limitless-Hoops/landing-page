import { useState, useEffect } from 'react';
import {
  Alert,
  Badge,
  Card,
  CardContent,
  EmptyState,
  Pagination,
  Reveal,
  SectionHeader,
  DropdownField,
  StarRating,
} from '@lh/ui';
import { useSiteContent } from '../context/SiteContentContext';

const ITEMS_PER_PAGE = 10;

const ROLE_OPTIONS = [
  { value: 'All', label: 'All Roles' },
  { value: 'Player', label: 'Players' },
  { value: 'Parent', label: 'Parents' },
  { value: 'Coach', label: 'Coaches' },
];

const RATING_OPTIONS = [
  { value: 'All', label: 'All Ratings' },
  { value: '5', label: '5 Stars' },
  { value: '4', label: '4 Stars' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'highest-rating', label: 'Highest Rating' },
  { value: 'lowest-rating', label: 'Lowest Rating' },
];

export default function Reviews() {
  const { siteContent, reviews } = useSiteContent();
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterRating, setFilterRating] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let result = [...reviews];

    if (filterCategory !== 'All') {
      result = result.filter(
        (r) =>
          (r.role && r.role.toLowerCase() === filterCategory.toLowerCase()) ||
          (r.category && r.category.toLowerCase() === filterCategory.toLowerCase()),
      );
    }

    if (filterRating !== 'All') {
      result = result.filter((r) => r.rating === parseInt(filterRating, 10));
    }

    result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'highest-rating') return b.rating - a.rating;
      if (sortBy === 'lowest-rating') return a.rating - b.rating;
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

  return (
    <section className="mx-auto min-h-[75vh] max-w-6xl px-6 py-14 sm:py-16">
      <Reveal>
        <SectionHeader
          as="h1"
          title={siteContent.reviews_title || 'ATHLETE TESTIMONIALS'}
          subtitle={
            siteContent.reviews_subtitle ||
            'Real feedback from players, parents, and coaches who elevated their game.'
          }
          motion="none"
          className="mb-8"
        />
      </Reveal>

      {reviews.length === 0 ? (
        <EmptyState description="No reviews available." />
      ) : (
        <>
          <Reveal delay={40}>
            <Alert variant="info" className="mb-6">
              <strong>Want to leave a review?</strong> You must be signed in to your Limitless Hoops
              account. Since this is our public landing page, submitting reviews directly here is
              disabled. If you have questions, feedback, or concerns, please sign into our forums
              site to leave a review{' '}
              <a
                href="https://forums.limitlesshoops.dev/contact"
                className="font-semibold text-white underline hover:text-primary transition-colors"
              >
                here
              </a>
              .
            </Alert>
          </Reveal>

          <Reveal delay={80}>
            <Card variant="glass" className="mb-8">
              <CardContent className="p-4 flex flex-wrap gap-4">
                <DropdownField
                  inline
                  variant="glass"
                  menuVariant="glass"
                  label="Role:"
                  value={filterCategory}
                  onValueChange={(val) => setFilterCategory(val)}
                  options={ROLE_OPTIONS}
                  containerClassName="flex-1 min-w-[180px]"
                />
                <DropdownField
                  inline
                  variant="glass"
                  menuVariant="glass"
                  label="Rating:"
                  value={filterRating}
                  onValueChange={(val) => setFilterRating(val)}
                  options={RATING_OPTIONS}
                  containerClassName="flex-1 min-w-[180px]"
                />
                <DropdownField
                  inline
                  variant="glass"
                  menuVariant="glass"
                  label="Sort By:"
                  value={sortBy}
                  onValueChange={(val) => setSortBy(val)}
                  options={SORT_OPTIONS}
                  containerClassName="flex-1 min-w-[200px]"
                />
              </CardContent>
            </Card>
          </Reveal>

          {filteredReviews.length === 0 ? (
            <EmptyState
              description="No reviews match your selected filters."
              icon={
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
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

              <div className="grid gap-5 md:grid-cols-2">
                {paginatedReviews.map((review, idx) => (
                  <Reveal key={review.id} delay={idx * 50}>
                    <Card variant="interactive" className="flex flex-col h-full">
                      <CardContent className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="mb-3.5 flex items-start justify-between gap-3">
                            <div>
                              <h3 className="mb-1 text-base font-semibold text-zinc-50">
                                {review.author}
                              </h3>
                              <Badge variant="primary" size="xs">
                                {review.role} &bull; {review.category}
                              </Badge>
                            </div>
                            <StarRating rating={review.rating} size="sm" />
                          </div>
                          <p className="text-xs sm:text-sm italic leading-relaxed text-zinc-300">
                            &ldquo;{review.text}&rdquo;
                          </p>
                        </div>
                        <div className="mt-4 text-right text-[11px] text-zinc-500">
                          Posted on {new Date(review.date).toLocaleDateString()}
                        </div>
                      </CardContent>
                    </Card>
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
        </>
      )}
    </section>
  );
}
