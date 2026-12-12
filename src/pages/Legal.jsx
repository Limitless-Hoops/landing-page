import { useEffect } from 'react';
import {
  Button,
  Card,
  CardContent,
  Divider,
  EmptyState,
  Reveal,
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
    <section className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
      <Reveal>
        <Card variant="glass">
          <CardContent className="p-6 sm:p-8">
            {legal.length === 0 ? (
              <EmptyState description="No legal documents available." />
            ) : (
              catNames.map((catName, index) => {
                const sections = categories[catName];
                const displayTitle =
                  catName === 'terms' ? 'LAW DOCUMENTS' : catName.toUpperCase();

                return (
                  <div key={catName}>
                    {index > 0 && <Divider size="lg" />}
                    <SectionHeader
                      as="h2"
                      align="left"
                      size="md"
                      motion="none"
                      title={displayTitle}
                      className="mb-6"
                    />
                    <div className="space-y-5">
                      {sections.map((section, idx) => (
                        <div key={section.id} className="space-y-2">
                          <h3 className="text-base font-semibold text-zinc-100">
                            {idx + 1}. {section.title}
                          </h3>
                          {section.description.split('\n\n').map((para, pIdx) => (
                            <p key={pIdx} className="text-xs sm:text-sm leading-relaxed text-zinc-400">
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

            <div className="mt-10 text-center">
              <Button asChild variant="link" size="sm" className="text-zinc-300 hover:text-primary">
                <a href="mailto:legal@limitlesshoops.dev">Contact our legal team</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}
