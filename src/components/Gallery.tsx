import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const galleryImages = [
  { src: '/Gallery/Personal3.jpg', alt: 'Personal portrait' },
  { src: '/Gallery/Personal2.jpg', alt: 'Personal' },
  { src: '/Gallery/Personal1.jpg', alt: 'Personal' },
  { src: '/Gallery/Intern7.jpg', alt: 'Internship' },
  { src: '/Gallery/Intern6.jpg', alt: 'Internship' },
  { src: '/Gallery/Intern5.jpg', alt: 'Internship' },
  { src: '/Gallery/Intern4.jpg', alt: 'Internship' },
  { src: '/Gallery/Intern3.jpg', alt: 'Internship' },
  { src: '/Gallery/Intern2.jpg', alt: 'Internship' },
  { src: '/Gallery/Intern1.jpg', alt: 'Internship' },
  { src: '/Gallery/Intern.jpg', alt: 'Internship' },
  { src: '/Gallery/grad4.jpg', alt: 'Graduation' },
  { src: '/Gallery/grad3.jpg', alt: 'Graduation' },
  { src: '/Gallery/grad2.jpg', alt: 'Graduation' },
  { src: '/Gallery/Grad1.jpg', alt: 'Graduation' },
] as const;

const TOTAL = galleryImages.length;

export default function Gallery() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrevLightbox = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + TOTAL) % TOTAL));
  }, []);

  const goNextLightbox = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % TOTAL));
  }, []);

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
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrevLightbox();
      if (e.key === 'ArrowRight') goNextLightbox();
    };
    window.addEventListener('keydown', onKey);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, closeLightbox, goPrevLightbox, goNextLightbox]);

  const scrollByDir = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(240, el.clientWidth * 0.65);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="gallery"
      className="w-full py-8 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40"
    >
      <div className="mb-5 pl-1 sm:pl-2">
        <motion.h2
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
        >
          Gallery
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400"
        >
          Work - Personal
        </motion.p>
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label="Scroll gallery left"
          disabled={!canPrev}
          onClick={() => scrollByDir(-1)}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 -translate-x-1 sm:-translate-x-2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 shadow-md transition-[opacity,box-shadow,transform] hover:shadow-lg hover:text-slate-900 disabled:pointer-events-none disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label="Scroll gallery right"
          disabled={!canNext}
          onClick={() => scrollByDir(1)}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-1 sm:translate-x-2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 shadow-md transition-[opacity,box-shadow,transform] hover:shadow-lg hover:text-slate-900 disabled:pointer-events-none disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </button>

        <div
          ref={scrollerRef}
          className="flex gap-2.5 sm:gap-3 overflow-x-auto scroll-smooth px-10 sm:px-12 py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: Math.min(index * 0.04, 0.35) }}
              className="shrink-0"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open image ${index + 1} of ${TOTAL} in full screen`}
                className="group block cursor-zoom-in rounded-lg border-0 bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                <div className="aspect-square w-[140px] sm:w-[168px] md:w-[178px] lg:w-[186px] overflow-hidden rounded-lg border border-slate-200/90 bg-slate-100 shadow-sm transition-shadow group-hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                  <img
                    src={item.src}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    loading={index < 5 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                key="lightbox"
                role="dialog"
                aria-modal="true"
                aria-label="Gallery image viewer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[200] flex flex-col bg-black"
              >
                <button
                  type="button"
                  aria-label="Close gallery image"
                  className="absolute inset-0 z-0 bg-black"
                  onClick={closeLightbox}
                />

                <div className="relative z-10 flex min-h-0 flex-1 flex-col pointer-events-none">
                  <div className="pointer-events-auto flex shrink-0 items-start justify-between gap-4 px-4 pt-4 sm:px-5 sm:pt-5">
                    <p className="font-mono text-sm tabular-nums text-white/90">
                      {lightboxIndex + 1} / {TOTAL}
                    </p>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      aria-label="Close"
                      onClick={closeLightbox}
                      className="flex h-9 w-9 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-6 w-6" strokeWidth={2} />
                    </button>
                  </div>

                  <div className="flex min-h-0 flex-1 items-center justify-center px-14 py-4 sm:px-16">
                    <img
                      src={galleryImages[lightboxIndex].src}
                      alt={galleryImages[lightboxIndex].alt}
                      className="pointer-events-auto max-h-[min(85vh,calc(100dvh-8rem))] max-w-[min(96vw,calc(100vw-4rem))] object-contain select-none"
                      draggable={false}
                    />
                  </div>

                  <p className="pointer-events-auto shrink-0 px-4 pb-4 text-center text-[11px] text-white/55 sm:text-xs">
                    Use arrow keys to navigate + ESC to close.
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrevLightbox();
                  }}
                  className="pointer-events-auto absolute left-2 top-1/2 z-20 flex h-11 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-white/15 text-white backdrop-blur-[2px] transition-colors hover:bg-white/25 sm:left-4 sm:h-12 sm:w-11"
                >
                  <ChevronLeft className="h-7 w-7" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNextLightbox();
                  }}
                  className="pointer-events-auto absolute right-2 top-1/2 z-20 flex h-11 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-white/15 text-white backdrop-blur-[2px] transition-colors hover:bg-white/25 sm:right-4 sm:h-12 sm:w-11"
                >
                  <ChevronRight className="h-7 w-7" strokeWidth={2} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
