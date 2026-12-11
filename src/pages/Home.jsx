import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Card,
  CardContent,
  EmptyState,
  SectionHeader,
  SocialLinks,
} from '@lh/ui';
import { company } from '@lh/ui/brand';
import { getYouTubeEmbedUrl } from '@lh/ui/utils';
import { useSiteContent } from '../context/SiteContentContext';

export default function Home() {
  const { siteContent, featuredReviews } = useSiteContent();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const heroImage =
    siteContent.hero_background_image ||
    'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1920&q=80';

  return (
    <div>
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] h-[90vh] items-center justify-center px-6 text-center">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(5,5,5,0.4), #141414), url('${heroImage}')`,
          }}
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, #141414 100%)',
          }}
        />

        <div className="z-10 max-w-4xl">
          <SectionHeader
            as="h1"
            size="hero"
            title={siteContent.hero_title || `${company.motto}.`}
            subtitle={siteContent.hero_subtitle}
            className="animate-in fade-in slide-in-from-bottom-4 duration-700"
            subtitleClassName="text-lg sm:text-2xl text-white/70"
          />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button asChild variant="glow" size="lg">
              <a
                href="https://app.limitlesshoops.dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started
              </a>
            </Button>
            <Button asChild variant="glow" size="lg">
              <a href="#video-intro">
                <span>Watch Video</span>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </a>
            </Button>
          </div>

          <div className="mt-12 flex justify-center">
            <SocialLinks
              size="lg"
              links={{
                youtube: siteContent.social_youtube,
                facebook: siteContent.social_facebook,
                instagram: siteContent.social_instagram,
                twitter: siteContent.social_twitter,
                tiktok: siteContent.social_tiktok,
              }}
            />
          </div>
        </div>
      </section>

      {/* Video Intro Section */}
      <section id="video-intro" className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeader
          title={siteContent.video_section_title || 'THE LIMITLESS VISION'}
          subtitle={siteContent.video_section_subtitle}
          className="mb-12"
        />

        <Card variant="glass" className="mx-auto max-w-5xl aspect-video overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            src={getYouTubeEmbedUrl(siteContent.youtube_video_url)}
            title="Limitless Hoops Introduction"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </Card>
      </section>

      {/* Testimonials Snippet */}
      <section className="border-y border-white/10 bg-surface-darker px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title={siteContent.reviews_title || 'PROVEN RESULTS'}
            className="mb-12"
          />

          {featuredReviews.length === 0 ? (
            <EmptyState description="No featured reviews." />
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {featuredReviews.slice(0, 2).map((review) => (
                <Card key={review.id} variant="interactive">
                  <CardContent className="p-8 flex flex-col justify-between h-full">
                    <div>
                      <svg
                        className="mb-4 h-8 w-8 text-primary/40"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                      <p className="mb-6 text-lg italic leading-relaxed text-white/90">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>
                    <div className="font-extrabold text-primary">
                      - {review.author}, {review.role}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Button asChild variant="glow" size="lg">
              <Link to="/reviews">See More Reviews</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
