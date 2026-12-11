import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Card,
  CardContent,
  EmptyState,
  ProfileCard,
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
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid overflow-hidden rounded-2xl border border-white/10 lg:grid-cols-2">
          <Card variant="glass" className="rounded-none border-0">
            <CardContent className="flex h-full flex-col justify-center p-8 sm:p-12">
              <SectionHeader
                as="h1"
                align="left"
                title="ABOUT US"
                className="mb-6"
              />
              <div className="space-y-5 text-base sm:text-lg leading-relaxed text-white/70">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </CardContent>
          </Card>

          <div
            className="min-h-[320px] lg:min-h-[420px] bg-cover bg-center border-t-2 lg:border-t-0 lg:border-l-2 border-primary"
            style={{ backgroundImage: `url('${aboutImage}')` }}
          />
        </div>
      </section>

      <section className="border-y border-white/10 bg-surface-darker px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="OUR STAFF"
            subtitle="Meet the experts pushing you to your limits."
            className="mb-12"
          />

          {featuredStaff.length === 0 ? (
            <EmptyState description="No featured staff." />
          ) : (
            <>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-12">
                {featuredStaff.map((member) => (
                  <ProfileCard
                    key={member.id}
                    name={member.name}
                    role={member.role}
                    bio={member.shortDesc}
                    avatarSrc={member.avatar}
                  />
                ))}
              </div>
              <div className="text-center">
                <Button asChild variant="glow" size="lg">
                  <Link to="/staff">See All Staff</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
