import { useEffect } from 'react';
import { Card, CardContent, EmptyState, Reveal, SectionHeader } from '@lh/ui';
import { useSiteContent } from '../context/SiteContentContext';

export default function Services() {
  const { siteContent, services } = useSiteContent();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:py-16 text-center">
      <Reveal>
        <SectionHeader
          as="h1"
          title={siteContent.services_title || 'WHAT WE OFFER'}
          subtitle={
            siteContent.services_subtitle ||
            'From 1-on-1 grinds to full-scale battle leagues, we have the programs to elevate your game.'
          }
          motion="none"
          className="mb-10"
        />
      </Reveal>

      {services.length === 0 ? (
        <EmptyState description="No services available." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {services.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 60}>
              <Card variant="interactive" className="h-full">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-2.5 text-base sm:text-lg font-display font-bold uppercase tracking-wide text-primary">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-400">{service.summary}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
