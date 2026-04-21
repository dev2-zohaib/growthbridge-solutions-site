import type { Metadata } from 'next';
import { CtaBanner } from '@/components/cta-banner';
import { SectionHeading } from '@/components/section-heading';
import { pageCopy } from '@/content/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about GrowthBridge Marketing & Technology Solutions and its approach to ROI-driven marketing, analytics, automation, and scalable growth infrastructure.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <section className="section-shell">
        <SectionHeading
          eyebrow="About GrowthBridge"
          title="A professional, modern partner for marketing visibility and technical execution."
          description="GrowthBridge exists to help growing businesses align strategy, measurement, and systems so they can make better decisions and scale with confidence."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="card p-8">
            <h2 className="text-2xl font-semibold text-slate-950">Our approach</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              We combine clear business thinking with practical implementation. That means translating growth goals into trackable systems, dependable automations, cleaner data, and user experiences that support conversion.
            </p>
            <p className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-950">
              {pageCopy.aboutPlaceholder}
            </p>
          </div>
          <div className="card p-8">
            <h2 className="text-2xl font-semibold text-slate-950">Why clients engage GrowthBridge</h2>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
              <li>• They need stronger ROI visibility across paid, organic, and lifecycle channels.</li>
              <li>• Their team has growth goals but lacks connected analytics or CRM infrastructure.</li>
              <li>• Manual processes are slowing follow-up, reporting, or campaign iteration.</li>
              <li>• Their website needs to be more credible, search-friendly, and conversion-ready.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section-shell pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Strategy', 'Business goals are translated into practical channel, content, and systems priorities.'],
            ['Execution', 'Analytics, automation, website structure, and campaign support are implemented with maintainability in mind.'],
            ['Optimization', 'Performance data informs refinement so growth efforts become more efficient over time.'],
          ].map(([title, body]) => (
            <article key={title} className="card p-7">
              <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
