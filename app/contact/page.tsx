import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { SectionHeading } from '@/components/section-heading';
import { contactDetails, pageCopy } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact GrowthBridge Marketing & Technology Solutions to discuss performance marketing, automation, analytics, CRM integrations, and digital growth infrastructure.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Contact"
        title="Start a conversation about lead generation, analytics, automation, or scalable marketing infrastructure."
        description="If you want clearer ROI visibility and a more connected growth system, we&apos;d love to learn about your current challenges and goals."
      />
      <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-amber-950">
        {pageCopy.contactPlaceholder}
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <aside className="space-y-6">
          <div className="card p-8">
            <h2 className="text-2xl font-semibold text-slate-950">Direct contact</h2>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
              <li><strong>Email:</strong> <a href={`mailto:${contactDetails.email}`} className="font-semibold text-cyan-700">{contactDetails.email}</a></li>
              <li><strong>Phone:</strong> <a href={`tel:${contactDetails.phone.replace(/[^\d]/g, '')}`} className="font-semibold text-cyan-700">{contactDetails.phone}</a></li>
              <li><strong>Coverage:</strong> {contactDetails.location}</li>
            </ul>
          </div>
          <div className="card p-8">
            <h2 className="text-2xl font-semibold text-slate-950">What to include</h2>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
              <li>• Your business model, market, and current growth priorities.</li>
              <li>• The channels or systems you want to improve.</li>
              <li>• Any analytics, CRM, automation, or website challenges affecting conversion or visibility.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
