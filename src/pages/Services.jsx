import { useEffect } from 'react';
import { Card, CardContent, EmptyState, SectionHeader } from '@lh/ui';
import { useSiteContent } from '../context/SiteContentContext';

export default function Services() {
  const { siteContent, services } = useSiteContent();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center">
      <SectionHeader
        as="h1"
        title={siteContent.services_title || 'WHAT WE OFFER'}
        subtitle={
          siteContent.services_subtitle ||
          'From 1-on-1 grinds to full-scale battle leagues, we have the programs to elevate your game.'
        }
        className="mb-16"
      />

      {services.length === 0 ? (
        <EmptyState description="No services available." />
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {services.map((service) => (
            <Card key={service.id} variant="interactive">
              <CardContent className="p-8 sm:p-10">
                <h3 className="mb-4 text-xl font-extrabold uppercase tracking-wide text-primary">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-white/75">{service.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
