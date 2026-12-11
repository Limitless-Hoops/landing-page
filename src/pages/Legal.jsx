import { useEffect } from 'react';
import {
  Button,
  Card,
  CardContent,
  Divider,
  EmptyState,
  SectionHeader,
} from '@lh/ui';
import { useSiteContent } from '../context/SiteContentContext';

export default function Legal() {
  const { legal } = useSiteContent();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = {};
  legal.forEach((s) => {
    const cat = s.category || 'terms';
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(s);
  });

  const catNames = Object.keys(categories).sort((a, b) => {
    if (a === 'terms') return -1;
    if (b === 'terms') return 1;
    if (a === 'privacy') return -1;
    if (b === 'privacy') return 1;
    return a.localeCompare(b);
  });

  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <Card variant="glass">
        <CardContent className="p-8 sm:p-12">
          {legal.length === 0 ? (
            <EmptyState description="No legal documents available." />
          ) : (
            catNames.map((catName, index) => {
              const sections = categories[catName];
              const displayTitle =
                catName === 'terms' ? 'LAW DOCUMENTS' : catName.toUpperCase();

              return (
                <div key={catName}>
                  {index > 0 && <Divider className="my-12" />}
                  <SectionHeader
                    as="h2"
                    align="left"
                    title={displayTitle}
                    className="mb-8"
                  />
                  <div className="space-y-8">
                    {sections.map((section, idx) => (
                      <div key={section.id} className="space-y-3">
                        <h3 className="text-lg font-bold text-white">
                          {idx + 1}. {section.title}
                        </h3>
                        {section.description.split('\n\n').map((para, pIdx) => (
                          <p key={pIdx} className="leading-relaxed text-white/65">
                            {para}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}

          <div className="mt-14 text-center">
            <Button asChild variant="link" className="text-white hover:text-primary">
              <a href="mailto:legal@limitlesshoops.dev">Contact our Legal Team</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
