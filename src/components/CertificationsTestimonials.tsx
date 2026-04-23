import { CertificationsPanel } from './Blogs';
import { TestimonialsPanel } from './Testimonials';

export default function CertificationsTestimonials() {
  return (
    <section className="w-full py-8" aria-label="Certifications and testimonials">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
        <div id="certifications" className="min-w-0 scroll-mt-24">
          <CertificationsPanel />
        </div>
        <div
          id="testimonials"
          className="min-w-0 scroll-mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-10 xl:pl-12 lg:border-slate-200 lg:dark:border-slate-800"
        >
          <TestimonialsPanel />
        </div>
      </div>
    </section>
  );
}
