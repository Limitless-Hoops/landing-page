import { useState, useEffect } from 'react';
import {
  Alert,
  Badge,
  Card,
  CardContent,
  EmptyState,
  Pagination,
  SectionHeader,
  SelectField,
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
    <section className="mx-auto min-h-[80vh] max-w-7xl px-6 py-24">
      <SectionHeader
        as="h1"
        title={siteContent.reviews_title || 'ATHLETE TESTIMONIALS'}
        subtitle={
          siteContent.reviews_subtitle ||
          'Real feedback from players, parents, and coaches who elevated their game.'
        }
        className="mb-12"
      />

      {reviews.length === 0 ? (
        <EmptyState description="No reviews available." />
      ) : (
        <>
          <Alert variant="info" className="mb-8">
            <strong>Want to leave a review?</strong> You must be signed in to your Limitless Hoops
            account. Since this is our public landing page, submitting reviews directly here is
            disabled. If you have questions, feedback, or concerns, please sign into our forums
            site to leave a review{' '}
            <a
              href="https://forums.limitlesshoops.dev/contact"
              className="font-bold text-white underline hover:text-primary transition-colors"
            >
              here
            </a>
            .
          </Alert>

          <Card variant="glass" className="mb-10">
            <CardContent className="p-6 flex flex-wrap gap-6">
              <SelectField
                inline
                label="Role:"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                options={ROLE_OPTIONS}
                containerClassName="flex-1 min-w-[200px]"
              />
              <SelectField
                inline
                label="Rating:"
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                options={RATING_OPTIONS}
                containerClassName="flex-1 min-w-[200px]"
              />
              <SelectField
                inline
                label="Sort By:"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                options={SORT_OPTIONS}
                containerClassName="flex-1 min-w-[220px]"
              />
            </CardContent>
          </Card>

          {filteredReviews.length === 0 ? (
            <EmptyState
              description="No reviews match your selected filters."
              icon={
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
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

              <div className="grid gap-8 md:grid-cols-2">
                {paginatedReviews.map((review) => (
                  <Card key={review.id} variant="interactive" className="flex flex-col min-h-[220px]">
                    <CardContent className="flex flex-1 flex-col justify-between p-8">
                      <div>
                        <div className="mb-5 flex items-start justify-between gap-4">
                          <div>
                            <h3 className="mb-1.5 text-lg font-bold text-white">
                              {review.author}
                            </h3>
                            <Badge variant="primary" size="sm">
                              {review.role} &bull; {review.category}
                            </Badge>
                          </div>
                          <StarRating rating={review.rating} />
                        </div>
                        <p className="italic leading-relaxed text-white/80">
                          &ldquo;{review.text}&rdquo;
                        </p>
                      </div>
                      <div className="mt-6 text-right text-xs text-white/40">
                        Posted on {new Date(review.date).toLocaleDateString()}
                      </div>
                    </CardContent>
                  </Card>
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
