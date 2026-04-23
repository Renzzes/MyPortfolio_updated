import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const AUTO_ADVANCE_MS = 8000;

const testimonials = [
  {
    quote:
      'Clarence has shown a commendable willingness to learn the technicalities of the assigned task. The quality of work is consistently above average. He completes tasks safely and accurately, showcasing competence. His ability to understand and execute tasks effectively has been a notable asset to the IT team.',
    name: 'IT Department - Radisson Blu Hotel Cebu',
    role: '',
  },
  {
    quote:
      "Clarence has consistently demonstrated initiative and skill in every project we've worked on together. He isn't afraid to try new tools and commits himself fully to the team's goals.",
    name: 'Engr. Arvin Getuaban',
    role: 'Peer Feedback of Web Dev Projects',
  },
  {
    quote:
      'Dependable and hardworking, Clarence always comes through when the team needs him. His growth in web development has been outstanding.',
    name: 'Engr. Jayco Belle Punay',
    role: 'Peer Feedback of Web Dev Projects',
  },
  {
    quote:
      "Clarence's attention to detail and problem-solving mindset have made him a strong asset in every project we've collaborated on.",
    name: 'Engr. Mark Cuizon',
    role: 'Peer Feedback of Web Dev Projects',
  },
  {
    quote:
      "Clarence doesn't just code—he collaborates. He knows how to bring people together to build solutions that work.",
    name: 'Engr. Borje Marlon Limbago',
    role: 'Peer Feedback of Web Dev Projects',
  },
  {
    quote:
      'Clarence stood out as a dependable and technically capable student. His contributions during their capstone project reflected leadership, commitment, and an eagerness to improve. I believe he has great potential in both hardware and software fields.',
    name: 'Engr. Stephanie Grace Cortes',
    role: 'Capstone Adviser',
  },
];

export function TestimonialsPanel() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % testimonials.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [active]);

  return (
    <>
      <div className="pl-1 sm:pl-2">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Testimonials
        </h2>
      </div>

      <div className="mt-6 max-w-none pl-1 sm:pl-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.9, ease: [0.22, 0.05, 0.35, 1] }}
            className="text-left"
          >
            <blockquote className="relative">
              <span
                className="absolute -left-1 -top-1 font-serif text-5xl leading-none text-slate-300 dark:text-slate-600 select-none"
                aria-hidden
              >
                &ldquo;
              </span>
              <p className="font-serif text-[15px] sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 pl-5 sm:pl-6 pt-2 pr-2">
                {t.quote}
              </p>
              <div className="mt-1 flex justify-end pr-1 sm:pr-2">
                <span
                  className="font-serif text-5xl leading-none text-slate-300 dark:text-slate-600 select-none"
                  aria-hidden
                >
                  &rdquo;
                </span>
              </div>
            </blockquote>

            <div className="mt-6 border-t border-slate-200 dark:border-slate-700" />

            <div className="mt-5 space-y-0.5">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{t.name}</p>
              {t.role ? (
                <p className="text-sm font-normal text-slate-600 dark:text-slate-400">{t.role}</p>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>

        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Choose testimonial"
        >
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
              onClick={() => setActive(i)}
              className={`h-2 w-2 rounded-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
                i === active
                  ? 'bg-slate-900 dark:bg-slate-100'
                  : 'bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
