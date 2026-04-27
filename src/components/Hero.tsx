import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BadgeCheck,
  Mail,
  MapPin,
  Award,
  Calendar,
  Github,
  Instagram,
  Facebook,
  Linkedin,
} from 'lucide-react';

export default function Hero() {
  const [isMobilePhotoSwapped, setIsMobilePhotoSwapped] = useState(false);

  const togglePhotoOnMobile = () => {
    if (!window.matchMedia('(max-width: 639px)').matches) return;
    setIsMobilePhotoSwapped((prev) => !prev);
  };

  return (
    <div className="space-y-5 pt-6 pb-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-slate-200/70 dark:border-slate-800/70 bg-slate-50/70 dark:bg-slate-900/40 backdrop-blur-sm p-4 sm:p-5"
      >
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
          <div className="shrink-0 mx-auto flex flex-col items-center sm:mx-0 sm:items-start">
            <div
              className="group relative w-32 h-32 sm:w-40 sm:h-40 rounded-xl overflow-hidden shrink-0 cursor-pointer"
              onClick={togglePhotoOnMobile}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  togglePhotoOnMobile();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Toggle profile photo"
            >
              <img
                src="/myimages/image1.jpg"
                alt="CEJ image one"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${isMobilePhotoSwapped ? 'opacity-0' : 'opacity-100'} sm:opacity-100 sm:group-hover:opacity-0`}
              />
              <img
                src="/myimages/profile.jpg"
                alt="CEJ profile"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${isMobilePhotoSwapped ? 'opacity-100' : 'opacity-0'} sm:opacity-0 sm:group-hover:opacity-100`}
              />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
              <a
                href="https://github.com/Renzzes"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com/rnez.c/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.facebook.com/clarence.bersamora/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:clarenceemmanueljamora@gmail.com"
                aria-label="Email"
                className="p-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/clarence-emmanuel-jamora-06b6aa205"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                CEJ
              </h1>
              <BadgeCheck className="w-4 h-4 text-blue-500" />
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center justify-center sm:justify-start gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Cebu, Philippines
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 font-medium text-center sm:text-left">
              IT Support Engineer | Web Developer
            </p>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href="tel:09624816474"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                Schedule a Call
              </a>
              <a
                href="mailto:clarenceemmanueljamora@gmail.com"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Send Email
              </a>
              <a
                href="#certifications"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Award className="w-3.5 h-3.5" />
                Recent certifications
              </a>
            </div>

            <div className="mt-4 space-y-3 max-w-prose">
              <p className="text-[10px] sm:text-[11px] md:text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                I am an IT Support professional with hands-on experience in hospital IT systems, infrastructure troubleshooting, and day-to-day technical operations. I focus on keeping systems reliable, networks stable, and business operations running smoothly through practical support and continuous improvement.
              </p>
              <p className="text-[10px] sm:text-[11px] md:text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Lately, I've been exploring Web Development integrating artificial intelligence, with a focus on incorporating AI tools and methods into modern applications. My work now involves building AI-driven solutions, developing intelligent systems, and using generative AI to streamline development processes and deliver innovative, next-level technology.
              </p>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
