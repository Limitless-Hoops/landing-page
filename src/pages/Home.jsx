import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BrandMotto,
  Button,
  Card,
  CardContent,
  EmptyState,
  Reveal,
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
      <section className="relative flex min-h-[480px] h-[76vh] max-h-[680px] items-center justify-center px-6 text-center overflow-hidden">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(5,5,7,0.5), #09090b), url('${heroImage}')`,
          }}
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, #09090b 100%)',
          }}
        />

        <div className="z-10 max-w-3xl">
          <Reveal delay={0}>
            <SectionHeader
              as="h1"
              size="hero"
              motion="none"
              title={
                !siteContent.hero_title ||
                siteContent.hero_title.trim().replace(/\.$/, '').toUpperCase() ===
                  company.motto.toUpperCase() ? (
                  <BrandMotto as="span" size="hero" variant="glow" />
                ) : (
                  siteContent.hero_title
                )
              }
              subtitle={siteContent.hero_subtitle}
              subtitleClassName="text-sm sm:text-lg text-zinc-300"
            />
          </Reveal>

          <Reveal delay={90} className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="default" size="lg">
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
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </a>
            </Button>
          </Reveal>

          <Reveal delay={170} className="mt-8 flex justify-center">
            <SocialLinks
              variant="pill"
              size="md"
              links={{
                youtube: siteContent.social_youtube,
                facebook: siteContent.social_facebook,
                instagram: siteContent.social_instagram,
                twitter: siteContent.social_twitter,
                tiktok: siteContent.social_tiktok,
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* Video Intro Section */}
      <section id="video-intro" className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <Reveal>
          <SectionHeader
            title={siteContent.video_section_title || 'THE LIMITLESS VISION'}
            subtitle={siteContent.video_section_subtitle}
            motion="none"
            className="mb-8"
          />
        </Reveal>

        <Reveal delay={80}>
          <Card variant="glass" className="mx-auto max-w-4xl aspect-video overflow-hidden">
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
        </Reveal>
      </section>

      {/* Testimonials Snippet */}
      <section className="border-y border-white/[0.07] bg-surface-darker px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeader
              title={siteContent.reviews_title || 'PROVEN RESULTS'}
              motion="none"
              className="mb-8"
            />
          </Reveal>

          {featuredReviews.length === 0 ? (
            <EmptyState description="No featured reviews." />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {featuredReviews.slice(0, 2).map((review, idx) => (
                <Reveal key={review.id} delay={idx * 90}>
                  <Card variant="interactive" className="h-full">
                    <CardContent className="p-5 sm:p-6 flex flex-col justify-between h-full">
                      <div>
                        <svg
                          className="mb-3 h-6 w-6 text-primary/50"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                        <p className="mb-4 text-sm sm:text-base italic leading-relaxed text-zinc-200">
                          &ldquo;{review.text}&rdquo;
                        </p>
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-primary">
                        &mdash; {review.author}, {review.role}
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          )}

          <Reveal delay={160} className="mt-8 text-center">
            <Button asChild variant="glow" size="lg">
              <Link to="/reviews">See more reviews</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
