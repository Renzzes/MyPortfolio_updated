import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ExternalLink, ChevronDown } from 'lucide-react';
import { getSkillIcon } from '../utils/icons';

const experiences = [
  {
    id: 1,
    role: "IT Support / System Support",
    company: "ACE Medical Center - Cebu",
    companyUrl: "",
    date: "2026 - Present",
    location: "Cebu, Philippines",
    current: true,
    logo: "/myimages/ACE_logo.png",
    overview: "Delivered technical support for hospital IT systems, including BizBox Hospital Information System, ensuring high availability and uninterrupted daily operations.",
    description: [
      "Diagnosed and resolved hardware, software, and network issues, minimizing downtime across departments",
      "Administered and monitored LAN and wireless infrastructure to maintain stable connectivity",
      "Installed, configured, and maintained workstations, printers, peripherals, and IT-integrated medical devices",
      "Performed system backups, recovery procedures, and basic security management for critical medical and administrative data",
      "Provided on-site and remote support (phone/email), ensuring timely issue resolution",
      "Collaborated with IT teams to maintain system performance and infrastructure reliability",
      "Documented incidents, resolutions, and maintenance activities for tracking and continuous improvement",
      "Executed routine software updates and preventive maintenance across systems and devices"
    ],
    skills: ["IT Support", "Networking", "Hardware", "BizBox HIS", "System Administration"]
  },
  {
    id: 2,
    role: "Commission Engineer",
    company: "Insystic Corporation",
    companyUrl: "",
    date: "2025",
    location: "Tarlac, North Luzon, Philippines",
    current: false,
    logo: "/myimages/insystic.png",
    overview: "Landed my First Job in Telco as a Commission Engineer at Insystic Corporation.",
    description: [
      "Commissioning, integration, installation, and configuration of telecom equipment",
      "Maintenance, troubleshooting, upgrades, and optimization to ensure performance and capacity",
      "Site surveys, audits, acceptance testing, and performance validation",
      "Documentation and reporting",
      "Compliance with health, safety, and quality standards in field operations",
      "Coordination with RF, Transmission, Core, NOC, vendors, and support for field engineers/subcontractors",
      "Ensuring timely project delivery per schedules and client requirements"
    ],
    skills: ["Telecom", "Commissioning", "Integration", "Networking", "Documentation"]
  },
  {
    id: 3,
    role: "Computer Engineering Student",
    company: "Cebu Institute of Technology - University",
    companyUrl: "https://www.cit.edu/",
    date: "2024",
    location: "Cebu, Philippines",
    current: false,
    logo: "/myimages/Cebu_Institute_of_Technology_University_logo.png",
    overview: "Started my Computer Engineering journey at Cebu Institute of Technology – University, discovering my passion for both hardware and software.",
    description: [
      "Built foundation in computer hardware",
      "Learned programming fundamentals",
      "Explored system architecture",
      "Developed problem-solving skills",
      "Joined tech-focused student organizations"
    ],
    skills: ["Computer Hardware", "Programming", "System Architecture", "Problem Solving"]
  },
  {
    id: 4,
    role: "IT Intern",
    company: "Radisson Blu Hotel Cebu",
    companyUrl: "",
    date: "2023",
    location: "Cebu, Philippines",
    current: false,
    logo: "/myimages/radisson.png",
    overview: "Gained hands-on experience in IT support and system maintenance during a 2-month internship at a prestigious international hotel chain.",
    description: [
      "Provided technical support for hotel management systems",
      "Maintained and troubleshot network infrastructure",
      "Assisted in hardware and software installations",
      "Documented technical procedures and solutions",
      "Collaborated with various departments for IT needs"
    ],
    skills: ["IT Support", "Networking", "Hardware", "Documentation"]
  },
  {
    id: 5,
    role: "Hello World 👋",
    company: "Wrote my first line of code",
    companyUrl: "",
    date: "2021",
    location: "",
    current: false,
    logo: "/myimages/wrote-my-first-line-of-code.jpg",
    overview: "",
    description: [],
    skills: []
  }
];

export default function Experience() {
  const [expandedId, setExpandedId] = useState<number>(1);
  const expandedIndex = experiences.findIndex(exp => exp.id === expandedId);

  return (
    <section id="experience" className="w-full relative mt-8">
      <div className="mb-6 sm:pl-4">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl font-medium leading-tight tracking-tight text-slate-900 dark:text-slate-50"
        >
          My <span className="font-dancing-script font-bold text-blue-500">Career</span> History.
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

      <div className="relative">
        {experiences.map((exp, index) => (
          <motion.div 
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`relative pl-8 border-l-2 border-transparent ml-4 sm:ml-6 ${index !== experiences.length - 1 ? 'pb-6' : ''}`}
          >
            <div className="absolute -left-[2px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800" />
            <motion.div 
              initial={false}
              animate={{
                height: expandedIndex === -1 ? '0%' : (index < expandedIndex ? '100%' : index === expandedIndex ? '20px' : '0%')
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute -left-[2px] top-0 w-[2px] bg-blue-500 origin-top"
            />
            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full ring-4 ring-white dark:ring-slate-950 transition-colors duration-300 ${index <= expandedIndex ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
            
            <div className="group -ml-2">
              <div 
                className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 cursor-pointer select-none"
                onClick={() => setExpandedId(expandedId === exp.id ? 0 : exp.id)}
              >
                <div className="flex items-start gap-3">
                  <img alt={exp.company} loading="lazy" className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 object-cover mt-0.5" src={exp.logo} />
                  <div>
                    <h3 className="text-base font-medium font-inter text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2 leading-tight">
                      {exp.role}
                      {exp.current && (
                        <span className="inline-flex gap-1 items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-emerald-50 border-emerald-200 border text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-300">
                          <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span>
                          Current
                        </span>
                      )}
                    </h3>
                    {exp.companyUrl ? (
                      <a 
                        href={exp.companyUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 font-medium text-xs mt-1 flex items-center gap-1 w-fit transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {exp.company}
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ) : (
                      <div className="text-slate-600 dark:text-slate-400 font-medium text-xs mt-1 flex items-center gap-1">
                        {exp.company}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto text-[11px] text-slate-600 dark:text-slate-400 font-mono gap-1 mt-2 sm:mt-0">
                  <div className="flex flex-col sm:items-end gap-1">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      <span>{exp.date}</span>
                    </div>
                    {exp.location && (
                      <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                        📍
                        <span>{exp.location}</span>
                      </div>
                    )}
                  </div>
                  <motion.div 
                    animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 mt-1 sm:mt-1.5"
                  >
                    <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  </motion.div>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {expandedId === exp.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 sm:ml-14 pt-1">
                      {exp.overview && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-2">
                          {exp.overview}
                        </p>
                      )}
                      {exp.description.length > 0 && (
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-disc list-outside ml-4 mb-3">
                          {exp.description.map((desc, i) => (
                            <li key={i} className="leading-relaxed">{desc}</li>
                          ))}
                        </ul>
                      )}
                      {exp.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {exp.skills.map((skill, i) => {
                            const Icon = getSkillIcon(skill);
                            return (
                              <span key={i} className="flex items-center gap-1 px-2 py-0.5 text-[9px] font-mono rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/50">
                                <Icon size={12} />
                                {skill}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex justify-center mt-6"
      >
        <a className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors" href="#experience">
          See all work experience
        </a>
      </motion.div>
    </section>
  );
}
