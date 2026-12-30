import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ComponentType, SVGProps } from 'react';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { getSkillIcon } from '../utils/icons';

type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>;

const aceImage = `${import.meta.env.BASE_URL}Projects/acemcc.PNG`;
const portfolioImage = `${import.meta.env.BASE_URL}Projects/portfolio.PNG`;
const patientPortalImage = `${import.meta.env.BASE_URL}Projects/acePatientPortal/Patient_Portal.png`;
const queueImage = `${import.meta.env.BASE_URL}Projects/queue/display.png`;
const projectsPath = `${import.meta.env.BASE_URL}#all-projects`;
const homePath = import.meta.env.BASE_URL;

type Project = {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  link?: string;
  githubLink?: string;
  playStoreLink?: string;
  appStoreLink?: string;
  tags: string[];
};

const projects: Project[] = [
  {
    id: 1,
    title: 'CEJ | My Portfolio',
    subtitle: 'Interactive Personal Portfolio',
    description:
      'A modern, interactive personal portfolio for career timeline, education, featured project work, certifications, testimonials, gallery, and contact — plus an AI-powered "Chat with Clarence" assistant for quick visitor Q&A.',
    image: portfolioImage,
    link: 'https://my-portfolio-updated-gold.vercel.app/',
    tags: ['React', 'TypeScript/JavaScript', 'Vite', 'Tailwind CSS', 'Motion', 'Vercel', 'Groq API'],
  },
  {
    id: 2,
    title: 'Ace Medical Center – Cebu',
    subtitle: 'Progressive Web App - full stack',
    description:
      'ACE Medical Center – Cebu is a full-featured hospital website: public pages (services, departments, find-a-doctor, HMOs, news, careers, corporate disclosure, contact), a patient portal entry (login/registration), and a protected admin area to manage content (services, doctors, news, careers, corporate docs, hero images, settings). It’s built as an installable PWA so visitors can add it to their home screen.',
    image: aceImage,
    link: 'https://acemcctovercel.vercel.app/',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind', 'shadcn/ui', 'Express', 'PostgreSQL', 'PWA'],
  },
  {
    id: 3,
    title: 'ACE Results Portal — Cebu',
    subtitle: 'Patient & Physician Portal - full stack',
    description:
      'Full-stack patient results portal for a working medical centre: document-level access-code unlocking, print-ready stamped PDFs, appointment booking and cancellation, and role-gated staff, physician and admin dashboards. React + Vite + shadcn/ui on an Express API over SQL Server, with an OpenAPI spec generating the typed client, a read-only HIS integration, and a custom desktop release manager for build, deploy and rollback. 122 documented endpoints, 84 test suites.',
    image: patientPortalImage,
    link: 'https://results.acemedicalcentercebu.com/',
    githubLink: 'https://github.com/Renzzes/ACE_ResultsPortal',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind', 'shadcn/ui', 'Node.js', 'Express', 'SQL Server', 'OpenAPI', 'PWA'],
  },
  {
    id: 4,
    title: 'Ace Medical Center – Cebu — Queue Management System',
    subtitle: 'Real-time kiosk system - full stack',
    description:
      'ACE Medical Center – Cebu Queue System is a hospital queuing platform with four coordinated screens: a live display board with voice announcements, a patient ticket kiosk with priority and regular lanes, a teller workstation for calling, recalling and holding numbers, and a passcode-gated admin console. All stations share one queue in MySQL, where every action runs inside a transaction so two tellers pressing NEXT at once can never lose a ticket, and each screen applies changes optimistically for instant feedback. If the network drops, a station keeps working on its own local copy and reconciles on reconnect. It\'s deployed on Vercel and built from a 1920×1080 kiosk baseline that scales cleanly to 4K TVs and phones.',
    image: queueImage,
    link: 'https://ace-queue.vercel.app/#/kiosk',
    githubLink: 'https://github.com/Renzzes/ace-queue',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Vercel', 'Serverless', 'MySQL / TiDB Cloud'],
  },
];

const techStack = {
  frontend: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'SCSS', 'Styled Components', 'Vite', 'Webpack', 'ESLint', 'Prettier'],
  backend: ['Node.js', 'Python', 'Java', 'Express.js', 'NestJS', 'FastAPI', 'PostgreSQL', 'MySQL', 'OAuth', 'JWT'],
  tools: ['Git', 'GitHub', 'Discord', 'Teams'],
};

const getSkillColor = (skill: string) => {
  const s = skill.toLowerCase();
  if (s.includes('node')) return 'text-emerald-500';
  if (s.includes('react')) return 'text-[#61DAFB]';
  if (s.includes('typescript')) return 'text-blue-400';
  if (s.includes('javascript')) return 'text-yellow-400';
  if (s.includes('next')) return 'text-slate-700 dark:text-slate-100';
  if (s.includes('vue')) return 'text-emerald-400';
  if (s.includes('vite')) return 'text-amber-500';
  if (s.includes('webpack')) return 'text-sky-400';
  if (s.includes('eslint')) return 'text-violet-500';
  if (s.includes('prettier')) return 'text-pink-500';
  if (s.includes('scss') || s.includes('styled')) return 'text-fuchsia-500';
  if (s.includes('mongo')) return 'text-green-500';
  if (s.includes('redux')) return 'text-purple-500';
  if (s.includes('ios')) return 'text-slate-500 dark:text-slate-200';
  if (s.includes('android')) return 'text-emerald-400';
  if (s.includes('tailwind')) return 'text-cyan-400';
  if (s.includes('shadcn')) return 'text-slate-700 dark:text-slate-200';
  if (s.includes('python')) return 'text-yellow-500';
  if (s.includes('java')) return 'text-orange-500';
  if (s.includes('express')) return 'text-indigo-400';
  if (s.includes('nest')) return 'text-rose-500';
  if (s.includes('fastapi')) return 'text-teal-500';
  if (s.includes('postgres')) return 'text-sky-500';
  if (s.includes('mysql')) return 'text-blue-500';
  if (s.includes('oauth') || s.includes('jwt')) return 'text-indigo-500';
  if (s.includes('git')) return 'text-orange-500';
  if (s.includes('github')) return 'text-slate-700 dark:text-slate-200';
  if (s.includes('discord')) return 'text-indigo-400';
  if (s.includes('teams')) return 'text-purple-500';
  if (s.includes('pwa')) return 'text-violet-500';
  if (s.includes('motion')) return 'text-pink-500';
  if (s.includes('full stack')) return 'text-fuchsia-500';
  if (s.includes('api')) return 'text-indigo-400';
  return 'text-slate-500 dark:text-slate-400';
};

function ProjectCard({ project, withReadMore = false }: { project: Project; withReadMore?: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      className="group relative flex flex-col bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all duration-500 ease-out h-full"
    >
      <div className="relative w-full aspect-video overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">
        <div className="absolute inset-0 opacity-40 dark:opacity-20 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <img
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-1 opacity-90 group-hover:opacity-100"
          src={project.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-slate-900/60 sm:from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      <div className="flex flex-col grow p-4 sm:p-5 space-y-2 justify-start">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-0.5">
            <h3 className="font-mono text-lg font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {project.subtitle}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {project.githubLink && (
              <a target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`} href={project.githubLink} className="p-1.5 bg-white dark:bg-slate-800 rounded-full shadow-sm text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {project.link && (
              <a target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title}`} href={project.link} className="p-1.5 bg-white dark:bg-slate-800 rounded-full shadow-sm text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        <p className={`text-xs text-slate-600 dark:text-slate-400 leading-relaxed ${withReadMore && !expanded ? 'line-clamp-3' : ''}`}>
          {project.description}
        </p>
        {withReadMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="w-fit text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}

        <div className="pt-1.5 flex flex-wrap gap-1.5">
          {project.tags.map((tag, i) => {
            const Icon = getSkillIcon(tag) as SvgIcon;
            return (
              <span key={i} className="flex items-center gap-1 px-2 py-0.5 text-[9px] uppercase tracking-wider font-mono rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <Icon className={`w-3 h-3 ${getSkillColor(tag)}`} strokeWidth={1.2} />
                {tag}
              </span>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered || projects.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 10000);
    return () => window.clearInterval(id);
  }, [isHovered]);

  const activeProject = projects[activeIndex];

  return (
    <section id="projects" className="space-y-4 py-8">
      <div className="mb-6 sm:pl-4">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl font-medium leading-tight tracking-tight text-slate-900 dark:text-slate-50"
        >
          My <span className="font-dancing-script font-bold text-emerald-500">Projects</span> Featured.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-1.5 text-slate-500 dark:text-slate-400 font-mono text-[10px] uppercase tracking-widest"
        >
          Some of my latest works
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        <div className="grid grid-cols-1 gap-6">
          <div onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              >
                <ProjectCard project={activeProject} />
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center lg:hidden"
          >
            <a
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              href={projectsPath}
            >
              See all Projects
            </a>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-4 lg:pt-1"
        >
          <div>
            <h3 className="font-mono text-lg font-semibold text-slate-800 dark:text-slate-100">Tech Stack</h3>
            <p className="text-[10px] mt-1 font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">Frontend, backend, and developer tools</p>
          </div>

          {Object.entries(techStack).map(([group, stack]) => (
            <div key={group} className="space-y-2">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {group === 'tools' ? 'Developer Tools' : group}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {stack.map((tech) => {
                  const Icon = getSkillIcon(tech) as SvgIcon;
                  return (
                    <span key={tech} className="flex items-center gap-1 px-2 py-0.5 text-[9px] uppercase tracking-wider font-mono rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                      <Icon className={`w-3 h-3 ${getSkillColor(tech)}`} strokeWidth={1.2} />
                      {tech}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.aside>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="hidden lg:flex justify-center mt-6"
      >
        <a className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors" href={projectsPath}>
          See all Projects
        </a>
      </motion.div>
    </section>
  );
}

export function ProjectsPage() {
  return (
    <section className="w-full py-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-50">
              All <span className="font-dancing-script font-bold text-emerald-500">Projects</span>
            </h1>
            <p className="mt-1 text-[11px] uppercase tracking-widest font-mono text-slate-500 dark:text-slate-400">
              Complete portfolio showcase
            </p>
          </div>
          <a href={homePath} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
              <ProjectCard project={project} withReadMore />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
