import { Linkedin, Mail, Github, Instagram, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  return (
    <>
      <footer className="w-full max-w-5xl mx-auto border-t border-slate-200 dark:border-slate-800 pt-6 pb-4">
      <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-6">
        <div className="flex flex-col items-start gap-y-4 md:w-1/3">
          <div>
            <h2 className="text-2xl font-medium mb-1 tracking-tight">
              <span className="font-dancing-script font-bold text-3xl bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-emerald-500">Clarence Emmanuel Jamora</span>
            </h2>
            <div className="flex flex-col gap-y-1 mt-3">
              <p className="text-xs font-medium text-slate-800 dark:text-slate-200">IT Support & Web Developer</p>
              <p className="text-[10px] text-slate-600 dark:text-slate-400">Cebu, Philippines</p>
            </div>
          </div>

          {/* <div className="flex items-center gap-3">
            <a target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors" href="https://www.linkedin.com/in/clarence-emmanuel-jamora-06b6aa205">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a target="_blank" rel="noopener noreferrer" aria-label="Mail" className="p-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors" href="mailto:clarenceemmanueljamora@gmail.com">
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div> */}
        </div>

        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-6 text-left">
          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold text-slate-900 dark:text-slate-100 uppercase tracking-widest">Pages</h3>
            <div className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
              <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#">Home</a>
              <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#experience">Experience</a>
              <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#projects">Projects</a>
              <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#certifications">Certifications</a>
              <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#testimonials">Testimonials</a>
              <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#gallery">Gallery</a>
              <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="#contact">Contact</a>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold text-slate-900 dark:text-slate-100 uppercase tracking-widest">Resources</h3>
            <div className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
              <a target="_blank" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="https://lymcode.hashnode.dev/">Blog</a>
              <a target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors" href="https://github.com/Renzzes">Github</a>
            </div>
          </div>
          <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
            <h3 className="text-[11px] font-bold text-slate-900 dark:text-slate-100 uppercase tracking-widest">Connect</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium max-w-xs text-left leading-relaxed">
              Wanna chat? Contact anywhere below.
            </p>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <a target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors" href="https://github.com/Renzzes">
                <Github className="w-4 h-4" />
              </a>
              <a target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors" href="https://www.instagram.com/rnez.c/">
                <Instagram className="w-4 h-4" />
              </a>
              <a target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors" href="https://www.facebook.com/clarence.bersamora/">
                <Facebook className="w-4 h-4" />
              </a>
              <a aria-label="Email" className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors" href="mailto:clarenceemmanueljamora@gmail.com">
                <Mail className="w-4 h-4" />
              </a>
              <a target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors" href="https://www.linkedin.com/in/clarence-emmanuel-jamora-06b6aa205">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Cinematic Name Overlay */}
      <div className="w-full relative overflow-hidden flex justify-center items-end pointer-events-none mt-8 sm:mt-12 pb-2">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -50px 0px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-[18vw] sm:text-[16vw] font-black leading-[0.75] tracking-[-.05em] text-transparent bg-clip-text bg-gradient-to-b from-slate-200 to-slate-50 dark:from-slate-800 dark:to-slate-950 select-none whitespace-nowrap"
        >
          Mr CEJ
        </motion.h1>
      </div>
      <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-center text-center text-[11px] text-slate-600 dark:text-slate-400 font-medium">
        <span>© {year} Clarence Emmanuel Jamora. All rights reserved.</span>
      </div>
      </footer>
    </>
  );
}
