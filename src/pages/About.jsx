import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Card,
  CardContent,
  EmptyState,
  ProfileCard,
  Reveal,
  SectionHeader,
} from '@lh/ui';
import { useSiteContent } from '../context/SiteContentContext';

export default function About() {
  const { siteContent } = useSiteContent();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const paragraphs = siteContent.about_text ? siteContent.about_text.split('\n\n') : [];
  const featuredStaff = siteContent.featured_employees || [];
  const aboutImage =
    siteContent.about_image_url ||
    'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=1000';

  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <Reveal>
          <div className="grid overflow-hidden rounded-xl border border-white/[0.08] lg:grid-cols-2">
            <Card variant="glass" className="rounded-none border-0">
              <CardContent className="flex h-full flex-col justify-center p-6 sm:p-8">
                <SectionHeader
                  as="h1"
                  align="left"
                  title="ABOUT US"
                  motion="none"
                  className="mb-4"
                />
                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div
              className="min-h-[260px] lg:min-h-[340px] bg-cover bg-center border-t lg:border-t-0 lg:border-l border-primary/60"
              style={{ backgroundImage: `url('${aboutImage}')` }}
            />
          </div>
        </Reveal>
      </section>

      <section className="border-y border-white/[0.07] bg-surface-darker px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeader
              title="OUR STAFF"
              subtitle="Meet the experts pushing you to your limits."
              motion="none"
              className="mb-8"
            />
          </Reveal>

          {featuredStaff.length === 0 ? (
            <EmptyState description="No featured staff." />
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                {featuredStaff.map((member, idx) => (
                  <Reveal key={member.id} delay={idx * 70}>
                    <ProfileCard
                      name={member.name}
                      role={member.role}
                      bio={member.shortDesc}
                      avatarSrc={member.avatar}
                    />
                  </Reveal>
                ))}
              </div>
              <Reveal delay={140} className="text-center">
                <Button asChild variant="glow" size="lg">
                  <Link to="/staff">See all staff</Link>
                </Button>
              </Reveal>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
