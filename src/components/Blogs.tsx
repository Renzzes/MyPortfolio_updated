import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const AUTO_SCROLL_MS = 4500;

const certifications = [
  {
    id: 0,
    title: 'Introduction to Secure Networking',
    image: '/Certs/Introduction-to-Secure-Networking.jfif',
  },
  {
    id: 1,
    title: 'Technical Support Fundamentals',
    image: '/Certs/Technical-Support-Fundamentals.jfif',
  },
  {
    id: 2,
    title: 'Setting Up Computer Servers',
    image: '/Certs/Setting-up-Computer-Servers.png',
  },
  {
    id: 3,
    title: 'Maintaining Computer Systems and Networks',
    image: '/Certs/Maintaining-Computer-Systems-and-Networks.png',
  },
  {
    id: 4,
    title: 'Java (Basic)',
    image: '/Certs/Java-Basics.png',
  },
  {
    id: 5,
    title: 'Introduction to Cybersecurity',
    image: '/Certs/Introduction-to-Cybersecurity.jfif',
  },
  {
    id: 6,
    title: 'Introduction to Computers',
    image: '/Certs/Introduction-to-Computers.jfif',
  },
];

export function CertificationsPanel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [autoKey, setAutoKey] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 2);
    setCanNext(scrollLeft < scrollWidth - clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const tick = () => {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      const max = scrollWidth - clientWidth - 2;
      const step = Math.max(160, Math.floor(clientWidth * 0.42));
      if (scrollLeft >= max - 1) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    };

    const id = window.setInterval(tick, AUTO_SCROLL_MS);
    return () => clearInterval(id);
  }, [autoKey]);

  const scrollByDir = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(200, el.clientWidth * 0.55);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
    setAutoKey((k) => k + 1);
  };

  return (
    <>
      <div className="flex flex-col gap-3 mb-5">
        <div className="space-y-2 pl-1 sm:pl-2">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl font-medium tracking-tight text-slate-900 dark:text-slate-50"
          >
            Recent <span className="font-dancing-script font-bold text-violet-500">Certifications</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xs text-slate-500 dark:text-slate-400 font-mono"
          >
            Training and credentials in IT support, networking, security, and software development.
          </motion.p>
        </div>
      </div>

      <div className="relative isolate">
        <div
          ref={scrollerRef}
          className="relative z-0 flex gap-3 overflow-x-auto scroll-smooth py-1 px-11 sm:px-12 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: Math.min(index * 0.04, 0.25) }}
              className="shrink-0 w-[148px] sm:w-[164px]"
            >
              <a
                href={cert.image}
                aria-label={`View certificate: ${cert.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/40 transition-colors group-hover:border-violet-300 dark:group-hover:border-violet-600">
                  <img
                    src={cert.image}
                    alt=""
                    className="h-full w-full object-contain object-center p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                    loading={index < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
                <p className="mt-2 text-[11px] sm:text-xs font-medium leading-snug text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  {cert.title}
                </p>
                <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-medium text-violet-600 dark:text-violet-400">
                  Open
                  <ExternalLink className="h-3 w-3" aria-hidden />
                </span>
              </a>
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll certifications left"
          disabled={!canPrev}
          onClick={() => scrollByDir(-1)}
          className="pointer-events-auto absolute left-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-md ring-1 ring-black/5 transition-[opacity,box-shadow] hover:shadow-lg disabled:pointer-events-none disabled:opacity-30 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:ring-white/10 sm:h-10 sm:w-10"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label="Scroll certifications right"
          disabled={!canNext}
          onClick={() => scrollByDir(1)}
          className="pointer-events-auto absolute right-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-md ring-1 ring-black/5 transition-[opacity,box-shadow] hover:shadow-lg disabled:pointer-events-none disabled:opacity-30 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:ring-white/10 sm:h-10 sm:w-10"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>
    </>
  );
}
