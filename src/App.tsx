/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ReactNode, FormEvent } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  Brain,
  Code2,
  Database,
  Cpu,
  Wrench,
  Mail,
  Github,
  Linkedin,
  Phone,
  MapPin,
  ExternalLink,
  ArrowRight,
  Award,
  Briefcase,
  GraduationCap,
  User,
  Layers,
  Star,
  ChevronDown,
  Send,
  Download,
  Eye,
} from 'lucide-react';
import { Section, Project, Experience, Education, Certification, SkillGroup } from './types';

// ─── Data ────────────────────────────────────────────────────────────────────

const TYPING_TEXTS = [
  'AI Enthusiast',
  'Python Developer',
  'ML Engineer',
  'Data Science Learner',
];

const PROJECTS: Project[] = [
  {
    id: '3',
    title: 'LyraAI – AI Learning Assistant',
    description:
      'An intelligent AI-powered learning assistant designed for AI/ML students and computer science learners. LyraAI helps users in their learning journey by answering technical questions, explaining concepts, suggesting resources, and providing personalized guidance.',
    bullets: [
      'AI-powered concept explanations for complex topics',
      'Personalized learning support tailored to user needs',
      'NLP-based natural conversation interface',
      'Built for AI/ML students and CS professionals',
      'Simplifies difficult AI, machine learning, and CS concepts',
      'Provides coding help and study recommendations',
    ],
    tags: ['Python', 'LangChain', 'NLP', 'LLMs', 'Generative AI'],
    category: 'Generative AI',
    status: 'Ongoing',
    featured: true,
    githubUrl: 'https://github.com/amirshaikh321/LyraAI',
  },
  {
    id: '2',
    title: 'ML-Powered QR Attendance Tracker',
    description:
      'A real-time QR code attendance system that demonstrates AI applied to a real-world problem — combining OpenCV scanning, SQLite logging, anomaly detection, and automated reports.',
    bullets: [
      'Real-time QR code scanning via OpenCV',
      'SQLite-based attendance logging and history',
      'Isolation Forest anomaly detection for suspicious patterns',
      'Auto-generated attendance reports and trend visualizations',
    ],
    tags: ['Python', 'OpenCV', 'SQLite', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    category: 'AI System',
    status: 'Featured',
    featured: true,
    githubUrl: 'https://github.com/amirshaikh321/QR-Attendance-Tracker',
  },
  {
    id: '1',
    title: 'DeepVision Pet Classifier',
    description:
      'CNN-based deep learning model for classifying dogs and cats. Trained on 2000+ images with advanced augmentation, achieving 85%+ validation accuracy.',
    bullets: [
      'CNN architecture built with PyTorch',
      'Trained on 2000+ labelled images',
      'Image preprocessing & augmentation pipeline',
      '85%+ validation accuracy achieved',
    ],
    tags: ['Python', 'PyTorch', 'OpenCV', 'NumPy'],
    category: 'Deep Learning',
    status: 'Ongoing',
    githubUrl: 'https://github.com/amirshaikh321/cnn-pet-classification',
  },
];

const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'CodSoft',
    role: 'Data Science Intern',
    duration: 'Sep 2025 – Dec 2025',
    bullets: [
      'Developed 3 end-to-end machine learning projects using Python.',
      'Built a sales prediction model using regression on 1000+ record datasets.',
      'Created an Iris Flower Classification model with 95%+ accuracy.',
      'Built a Titanic Survival Prediction system using preprocessing, encoding & tuning.',
      'Evaluated models using accuracy, precision, recall, and confusion matrix.',
    ],
    color: 'primary',
  },
  {
    id: '2',
    company: 'SystemTron',
    role: 'Python Programming Intern',
    duration: 'Mar 2024 – Apr 2024',
    bullets: [
      'Built modular Python applications using OOP and event-driven design.',
      'Created reusable components that reduced setup time significantly.',
      'Improved performance with optimised algorithms and efficient data handling.',
      'Worked in an agile environment with debugging and version control.',
    ],
    color: 'secondary',
  },
];

const EDUCATION: Education[] = [
  {
    id: '1',
    institution: 'Adarsh Institute of Technology and Research Center, Vita',
    degree: 'Bachelor of Artificial Intelligence and Machine Learning',
    duration: '2023 – 2026',
    result: '7.25',
    resultLabel: 'CGPA',
  },
  {
    id: '2',
    institution: 'Karmaveer Bhaurao Patil Polytechnic, Satara',
    degree: 'Diploma in Computer Engineering',
    duration: '2020 – 2023',
    result: '75%',
    resultLabel: 'Percentage',
  },
];

const CERTIFICATIONS: Certification[] = [
  {
    id: '1',
    title: 'Machine Learning with Python',
    issuer: 'Infosys',
    icon: '🧠',
  },
  {
    id: '2',
    title: 'Python Programming Internship',
    issuer: 'SystemTron',
    icon: '🐍',
  },
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    icon: 'code',
    skills: ['Python', 'Java'],
  },
  {
    category: 'Data Engineering',
    icon: 'database',
    skills: ['SQL', 'Schema Design', 'ETL', 'Data Integration', 'SQLite', 'MySQL'],
  },
  {
    category: 'Data Analysis & Viz',
    icon: 'layers',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI'],
  },
  {
    category: 'ML & Deep Learning',
    icon: 'brain',
    skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'ML Algorithms', 'Deep Learning'],
  },
  {
    category: 'AI Domains',
    icon: 'cpu',
    skills: ['NLP', 'Computer Vision', 'OpenCV', 'Generative AI'],
  },
  {
    category: 'LLM & AI Frameworks',
    icon: 'sparkles',
    skills: ['LangChain', 'Prompt Engineering'],
  },
  {
    category: 'Deployment & Tools',
    icon: 'wrench',
    skills: ['Flask', 'Docker', 'Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab'],
  },
];

const TECH_STRIP = [
  { label: 'Python', emoji: '🐍' },
  { label: 'TensorFlow', emoji: '🔶' },
  { label: 'PyTorch', emoji: '🔥' },
  { label: 'OpenCV', emoji: '👁️' },
  { label: 'SQL', emoji: '🗄️' },
  { label: 'GitHub', emoji: '🐙' },
  { label: 'Docker', emoji: '🐳' },
  { label: 'Scikit-learn', emoji: '⚙️' },
  { label: 'LangChain', emoji: '🔗' },
  { label: 'Pandas', emoji: '🐼' },
];

// ─── Animation Helpers ────────────────────────────────────────────────────────

function FadeInSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Typing Effect ─────────────────────────────────────────────────────────────

function TypingText() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPING_TEXTS[index];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % TYPING_TEXTS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, index]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
      {displayed}
      <span className="animate-blink text-cyan-400">|</span>
    </span>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function NavItem({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-full transition-all duration-300 group ${
        active
          ? 'text-cyan-400 bg-cyan-400/10'
          : 'text-slate-400 hover:text-cyan-400'
      }`}
    >
      <span className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
        {icon}
      </span>
      <span className="font-label text-[10px] uppercase tracking-widest mt-1 opacity-70">{label}</span>
    </button>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('me');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case 'me':
        return <HeroSection onNavigate={setActiveSection} />;
      case 'experience':
        return <ExperienceSection />;
      case 'projects':
        return <ProjectsSection onContact={() => setActiveSection('contact')} />;
      case 'skills':
        return <SkillsSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HeroSection onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Ambient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] bg-cyan-500/5 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/5 blur-[140px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/3 blur-[100px] rounded-full" />
      </div>

      {/* Top bar */}
      <header className="fixed w-full top-0 px-6 py-4 z-50 backdrop-blur-md bg-slate-950/60 border-b border-white/5">
        <div className="flex justify-between items-center max-w-screen-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-headline text-lg font-bold tracking-[0.15em] text-white"
          >
            <span className="text-cyan-400">AMIR</span>
            <span className="text-slate-400 ml-1">SHAIKH</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-2 text-xs font-label uppercase tracking-widest text-slate-400"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Available for Internships
          </motion.div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-20 pb-32">
        <AnimatePresence mode="wait">{isLoaded && renderSection()}</AnimatePresence>
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-1 bg-slate-900/60 backdrop-blur-3xl rounded-full border border-white/10 px-4 py-2 shadow-[0_0_40px_rgba(0,242,255,0.06)]"
        >
          <NavItem active={activeSection === 'me'} onClick={() => setActiveSection('me')} icon={<User size={18} />} label="Me" />
          <NavItem active={activeSection === 'experience'} onClick={() => setActiveSection('experience')} icon={<Briefcase size={18} />} label="Experience" />
          <NavItem active={activeSection === 'projects'} onClick={() => setActiveSection('projects')} icon={<Code2 size={18} />} label="Projects" />
          <NavItem active={activeSection === 'skills'} onClick={() => setActiveSection('skills')} icon={<Brain size={18} />} label="Skills" />
          <NavItem active={activeSection === 'contact'} onClick={() => setActiveSection('contact')} icon={<Mail size={18} />} label="Contact" />
        </motion.div>
      </nav>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection({ onNavigate }: { onNavigate: (s: Section) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-screen-xl mx-auto px-6 lg:px-12"
    >
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[85vh]">
        {/* Avatar */}
        <div className="lg:col-span-4 flex justify-center lg:justify-start">
          <div className="relative group">
            <div className="absolute -inset-6 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 blur-3xl rounded-full group-hover:from-cyan-500/30 group-hover:to-purple-600/30 transition-all duration-700" />
            <div className="relative w-56 h-56 lg:w-72 lg:h-72 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">👨‍💻</div>
                  <p className="text-xs text-slate-500 font-label uppercase tracking-widest">AI Developer</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-3 -right-3 bg-slate-900 border border-white/10 px-3 py-1.5 rounded-xl backdrop-blur-xl">
              <p className="text-[10px] font-label uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Open to Work
              </p>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="lg:col-span-8">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-label uppercase tracking-widest">
              <MapPin size={12} />
              Pune, Maharashtra, India
            </div>

            <h1 className="text-5xl lg:text-7xl font-headline font-bold tracking-tight leading-tight text-white">
              Amir <span className="text-slate-400">Shaikh</span>
            </h1>

            <p className="text-xl lg:text-2xl font-headline text-slate-300 tracking-tight">
              <TypingText />
            </p>

            <p className="text-slate-400 leading-relaxed text-lg font-light max-w-2xl">
              I am an Artificial Intelligence and Machine Learning student passionate about building intelligent systems using Python, Machine Learning, Computer Vision, and Data Science. I enjoy creating practical projects that solve real-world problems through AI-driven solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onNavigate('projects')}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 font-label font-bold uppercase tracking-widest rounded-xl hover:shadow-[0_0_25px_rgba(0,242,255,0.4)] transition-all duration-300 flex items-center gap-2"
              >
                <Eye size={16} />
                View Projects
              </button>
              <a
                href="#"
                className="px-6 py-3 bg-transparent border border-purple-500/40 text-purple-300 font-label font-bold uppercase tracking-widest rounded-xl hover:border-purple-400/60 hover:bg-purple-500/10 transition-all duration-300 flex items-center gap-2"
              >
                <Download size={16} />
                Download Resume
              </a>
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 bg-transparent border border-white/10 text-slate-300 font-label font-bold uppercase tracking-widest rounded-xl hover:border-white/20 hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
              >
                <Mail size={16} />
                Contact Me
              </button>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-5 pt-2">
              <a href="https://www.linkedin.com/in/amir-shaikh-75aaa1251" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
              <a href="https://github.com/amirshaikh321" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors" aria-label="GitHub">
                <Github size={22} />
              </a>
              <a href="mailto:amirshaikh1594@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors" aria-label="Email">
                <Mail size={22} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* About paragraph strip */}
      <FadeInSection className="mt-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <GraduationCap size={20} className="text-cyan-400" />,
              title: 'Background',
              body: 'Pursuing a Bachelor\'s degree in Artificial Intelligence and Machine Learning with hands-on experience through internships and personal projects.',
            },
            {
              icon: <Code2 size={20} className="text-purple-400" />,
              title: 'Technical Passion',
              body: 'I enjoy working with Python, SQL, TensorFlow, PyTorch, and OpenCV — especially building practical AI applications like attendance systems and image classifiers.',
            },
            {
              icon: <Brain size={20} className="text-indigo-400" />,
              title: 'Goal',
              body: 'Becoming a skilled AI engineer and contributing to innovative projects involving machine learning, deep learning, and intelligent automation.',
            },
          ].map((card) => (
            <div key={card.title} className="glass-panel rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                {card.icon}
                <h3 className="font-headline font-bold text-white text-lg">{card.title}</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-light">{card.body}</p>
            </div>
          ))}
        </div>
      </FadeInSection>

      {/* Education timeline */}
      <FadeInSection>
        <h2 className="font-headline text-sm uppercase tracking-[0.4em] text-slate-500 mb-10 flex items-center gap-4">
          <GraduationCap size={16} />
          Education
          <span className="h-px flex-grow bg-white/5" />
        </h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/40 via-purple-500/20 to-transparent" />
          <div className="space-y-8 pl-12">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="relative group">
                <div className="absolute -left-[2.85rem] top-1.5 w-3 h-3 rounded-full border-2 border-cyan-400 bg-slate-950 group-hover:bg-cyan-400 transition-all duration-300" />
                <div className="glass-panel rounded-2xl p-6 hover:border-cyan-400/20 transition-all duration-300">
                  <div className="flex flex-wrap justify-between items-start gap-3 mb-2">
                    <div>
                      <h3 className="font-headline font-bold text-white text-xl">{edu.degree}</h3>
                      <p className="text-slate-400 text-sm mt-1">{edu.institution}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-label uppercase tracking-widest">
                        {edu.duration}
                      </span>
                      <p className="text-sm text-slate-400 mt-2">
                        <span className="text-white font-bold">{edu.result}</span>{' '}
                        <span className="text-slate-500">{edu.resultLabel}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* Scroll hint */}
      <div className="text-center mt-16 mb-4">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="inline-block text-slate-600"
        >
          <ChevronDown size={20} />
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Experience Section ───────────────────────────────────────────────────────

function ExperienceSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-screen-xl mx-auto px-6 lg:px-12 py-8"
    >
      <FadeInSection>
        <h1 className="font-headline text-6xl md:text-7xl font-bold tracking-tighter text-white mb-4 leading-none">
          Work{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            Experience
          </span>
        </h1>
        <p className="text-slate-400 text-lg font-light max-w-xl mb-16">
          Hands-on internships building real ML systems and Python applications.
        </p>
      </FadeInSection>

      <div className="space-y-10">
        {EXPERIENCES.map((exp, i) => (
          <div key={exp.id}>
            <FadeInSection>
              <ExperienceCard exp={exp} index={i} />
            </FadeInSection>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <FadeInSection className="mt-20">
        <h2 className="font-headline text-sm uppercase tracking-[0.4em] text-slate-500 mb-10 flex items-center gap-4">
          <Award size={16} />
          Certifications
          <span className="h-px flex-grow bg-white/5" />
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="glass-panel rounded-2xl p-6 flex items-center gap-5 hover:border-cyan-400/20 transition-all duration-300 group"
            >
              <div className="text-4xl">{cert.icon}</div>
              <div>
                <p className="font-headline font-bold text-white text-lg group-hover:text-cyan-300 transition-colors">
                  {cert.title}
                </p>
                <p className="text-slate-500 text-sm mt-1 font-label uppercase tracking-widest">{cert.issuer}</p>
              </div>
              <Award size={16} className="ml-auto text-slate-600 group-hover:text-cyan-400 transition-colors shrink-0" />
            </div>
          ))}
        </div>
      </FadeInSection>
    </motion.div>
  );
}

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const accent = index === 0 ? 'cyan' : 'purple';
  const accentClass = accent === 'cyan' ? 'text-cyan-400 border-cyan-400/20 bg-cyan-400/10' : 'text-purple-400 border-purple-400/20 bg-purple-400/10';
  const dotClass = accent === 'cyan' ? 'bg-cyan-400' : 'bg-purple-400';
  const borderHover = accent === 'cyan' ? 'hover:border-cyan-400/20' : 'hover:border-purple-400/20';

  return (
    <div className={`glass-panel rounded-2xl p-8 ${borderHover} transition-all duration-300`}>
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className={`w-2 h-2 rounded-full ${dotClass}`} />
            <span className={`text-xs font-label uppercase tracking-widest px-3 py-0.5 rounded-full border ${accentClass}`}>
              {exp.duration}
            </span>
          </div>
          <h3 className="font-headline font-bold text-white text-2xl mt-2">{exp.role}</h3>
          <p className="text-slate-400 font-label uppercase tracking-widest text-sm mt-1">{exp.company}</p>
        </div>
        <Briefcase size={28} className={accent === 'cyan' ? 'text-cyan-400/40' : 'text-purple-400/40'} />
      </div>
      <ul className="space-y-3">
        {exp.bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-3 text-slate-400 text-sm leading-relaxed">
            <ArrowRight size={14} className={`${accent === 'cyan' ? 'text-cyan-400' : 'text-purple-400'} mt-0.5 shrink-0`} />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────

function ProjectsSection({ onContact }: { onContact: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-screen-xl mx-auto px-6 lg:px-12 py-8"
    >
      <FadeInSection className="mb-16">
        <h1 className="font-headline text-6xl md:text-7xl font-bold tracking-tighter text-white mb-4 leading-none">
          My{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            Projects
          </span>
        </h1>
        <p className="text-slate-400 text-lg font-light max-w-xl">
          Practical AI-driven solutions built with Python, ML, and Computer Vision.
        </p>
      </FadeInSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {PROJECTS.map((project, i) => (
          <div key={project.id} className={project.featured ? 'lg:col-span-12' : 'lg:col-span-6'}>
            <FadeInSection>
              <ProjectCard project={project} index={i} />
            </FadeInSection>
          </div>
        ))}
      </div>

      <FadeInSection className="mt-24 text-center py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-transparent rounded-3xl" />
        <h2 className="font-headline text-4xl font-bold mb-4 text-white relative">Interested in collaborating?</h2>
        <p className="text-slate-400 max-w-md mx-auto mb-8 font-light relative">
          I'm actively looking for internships and collaborative AI/ML projects.
        </p>
        <button
          onClick={onContact}
          className="relative bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-10 py-4 rounded-full font-label uppercase tracking-widest text-sm font-bold hover:shadow-[0_0_30px_rgba(0,242,255,0.3)] transition-all flex items-center gap-3 mx-auto"
        >
          Get in Touch
          <ArrowRight size={18} />
        </button>
      </FadeInSection>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isLyraAI = project.title.includes('LyraAI');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`group relative rounded-2xl overflow-hidden border transition-all duration-500 hover:translate-y-[-4px] ${
        isLyraAI
          ? 'border-purple-500/30 bg-gradient-to-br from-slate-900 via-purple-950/20 to-blue-950/30 neon-glow-purple'
          : project.featured
            ? 'border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 neon-glow-cyan'
            : 'border-white/5 bg-slate-900/60 hover:border-purple-400/20'
      }`}
    >
      {isLyraAI && (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/5 to-transparent pointer-events-none" />
      )}
      {project.featured && !isLyraAI && (
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-600/5 pointer-events-none" />
      )}
      <div className={`${project.featured ? 'p-8 lg:p-12' : 'p-8'} relative z-10`}>
        <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-[10px] font-label uppercase tracking-widest border ${
              isLyraAI
                ? 'bg-purple-500/20 border-purple-400/40 text-purple-200'
                : project.featured
                  ? 'bg-cyan-400/10 border-cyan-400/30 text-cyan-300'
                  : 'bg-purple-400/10 border-purple-400/30 text-purple-300'
            }`}>
              {project.category}
            </span>
            {project.status && (
              <span className={`px-3 py-1 rounded-full text-[10px] font-label uppercase tracking-widest border ${
                project.status === 'Featured'
                  ? 'bg-yellow-400/10 border-yellow-400/30 text-yellow-300 flex items-center gap-1'
                  : 'bg-blue-400/10 border-blue-400/30 text-blue-300'
              }`}>
                {project.status === 'Featured' && <Star size={10} />}
                {project.status}
              </span>
            )}
          </div>
          <div className="flex gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} aria-label="GitHub" className="text-slate-500 hover:text-cyan-400 transition-colors">
                <Github size={18} />
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} aria-label="Live Demo" className="text-slate-500 hover:text-purple-400 transition-colors">
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <div className={`${project.featured ? 'lg:grid lg:grid-cols-2 lg:gap-12' : ''}`}>
          <div>
            <h3 className={`font-headline font-bold tracking-tight text-white mb-4 ${
              isLyraAI ? 'text-3xl lg:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-blue-300'
              : project.featured ? 'text-3xl lg:text-4xl' : 'text-2xl'
            }`}>
              {project.title}
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6 font-light">{project.description}</p>
            <div className="flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-5 py-2.5 rounded-full font-label text-xs uppercase tracking-widest font-bold transition-all flex items-center gap-2 ${
                    isLyraAI
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]'
                      : 'bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 hover:shadow-[0_0_20px_rgba(0,242,255,0.3)]'
                  }`}
                >
                  <Github size={14} />
                  {isLyraAI ? 'GitHub Repository' : 'View Project'}
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-transparent border border-purple-400/40 text-purple-300 font-label text-xs uppercase tracking-widest font-bold hover:border-purple-300 hover:bg-purple-500/10 transition-all flex items-center gap-2"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
          <div>
            <ul className="space-y-3 mb-8">
              {project.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-400 text-sm">
                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                    isLyraAI ? 'bg-purple-400' : project.featured ? 'bg-cyan-400' : 'bg-purple-400'
                  }`} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          {project.tags.map((tag) => (
            <span key={tag} className={`px-3 py-1 rounded-full text-[11px] font-label uppercase tracking-wider border transition-colors ${
              isLyraAI
                ? 'bg-purple-500/10 border-purple-500/30 text-purple-200 hover:bg-purple-500/20'
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
            }`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Skills Section ───────────────────────────────────────────────────────────

function SkillsSection() {
  const iconMap: Record<string, ReactNode> = {
    code: <Code2 size={20} className="text-cyan-400" />,
    database: <Database size={20} className="text-purple-400" />,
    layers: <Layers size={20} className="text-indigo-400" />,
    brain: <Brain size={20} className="text-pink-400" />,
    cpu: <Cpu size={20} className="text-yellow-400" />,
    sparkles: <Star size={20} className="text-orange-400" />,
    wrench: <Wrench size={20} className="text-green-400" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-screen-xl mx-auto px-6 lg:px-12 py-8"
    >
      <FadeInSection className="mb-16">
        <h1 className="font-headline text-6xl md:text-7xl font-bold tracking-tighter text-white mb-4 leading-none">
          Technical{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            Skills
          </span>
        </h1>
        <p className="text-slate-400 text-lg font-light max-w-xl">
          A focused stack across the full AI/ML development pipeline.
        </p>
      </FadeInSection>

      {/* Tech strip */}
      <FadeInSection className="mb-16 overflow-hidden">
        <h2 className="font-headline text-sm uppercase tracking-[0.4em] text-slate-500 mb-6 flex items-center gap-4">
          <Layers size={14} /> Core Stack <span className="h-px flex-grow bg-white/5" />
        </h2>
        <div className="flex gap-4 flex-wrap">
          {TECH_STRIP.map((t) => (
            <div
              key={t.label}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 hover:bg-cyan-400/10 hover:border-cyan-400/20 hover:text-cyan-300 transition-all duration-300 cursor-default"
            >
              <span className="text-lg">{t.emoji}</span>
              <span className="font-label text-xs uppercase tracking-widest">{t.label}</span>
            </div>
          ))}
        </div>
      </FadeInSection>

      {/* Skill category cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group, i) => (
          <div key={group.category}>
            <FadeInSection>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-panel rounded-2xl p-6 hover:border-white/20 transition-all duration-300 h-full"
              >
                <div className="flex items-center gap-3 mb-5">
                  {iconMap[group.icon]}
                  <h3 className="font-headline font-bold text-white">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-label bg-white/5 border border-white/10 text-slate-300 hover:bg-cyan-400/10 hover:border-cyan-400/20 hover:text-cyan-200 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeInSection>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function ContactSection() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-screen-xl mx-auto px-6 lg:px-12 py-8"
    >
      <FadeInSection className="mb-16">
        <h1 className="font-headline text-6xl md:text-7xl font-bold tracking-tighter text-white mb-4 leading-none">
          Let's{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            Connect
          </span>
        </h1>
        <p className="text-slate-400 text-lg font-light max-w-xl">
          Reach out for internships, collaborations, or any AI/ML project discussions.
        </p>
      </FadeInSection>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact info left */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <FadeInSection>
            <div className="space-y-4">
              {[
                { icon: <Mail size={18} />, label: 'Email', value: 'amirshaikh1594@gmail.com', href: 'mailto:amirshaikh1594@gmail.com' },
                { icon: <MapPin size={18} />, label: 'Location', value: 'Pune, Maharashtra, India', href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-4 p-5 rounded-2xl glass-panel hover:border-cyan-400/20 transition-all duration-300"
                >
                  <span className="text-cyan-400 group-hover:scale-110 transition-transform">{item.icon}</span>
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-slate-500 mb-0.5">{item.label}</p>
                    <p className="text-slate-200 text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </FadeInSection>

          <FadeInSection>
            <div className="space-y-3">
              <p className="text-slate-500 text-xs font-label uppercase tracking-widest mb-4">Social Profiles</p>
              {[
                { icon: <Linkedin size={18} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/amir-shaikh-75aaa1251', color: 'hover:text-cyan-400 hover:border-cyan-400/20' },
                { icon: <Github size={18} />, label: 'GitHub', href: 'https://github.com/amirshaikh321', color: 'hover:text-purple-400 hover:border-purple-400/20' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group flex items-center gap-4 p-4 rounded-xl glass-panel text-slate-400 transition-all duration-300 ${s.color}`}
                >
                  <span className="group-hover:scale-110 transition-transform">{s.icon}</span>
                  <span className="font-label text-sm uppercase tracking-widest">{s.label}</span>
                  <ExternalLink size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </FadeInSection>
        </div>

        {/* Contact form right */}
        <FadeInSection className="lg:col-span-7">
          <div className="glass-panel rounded-2xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/5 rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-28 h-28 bg-purple-500/5 rounded-tr-full pointer-events-none" />
            <h2 className="font-headline text-2xl font-bold text-white mb-2">Send a Message</h2>
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mb-8" />
            <form className="space-y-6 relative" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-slate-500 ml-1">Your Name</label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-slate-600 focus:border-cyan-400/40 focus:ring-0 focus:bg-white/8 transition-all outline-none"
                  placeholder="Name"
                  type="text"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-slate-500 ml-1">Email Address</label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-slate-600 focus:border-cyan-400/40 focus:ring-0 focus:bg-white/8 transition-all outline-none"
                  placeholder="your@email.com"
                  type="email"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-slate-500 ml-1">Message</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-slate-600 focus:border-cyan-400/40 focus:ring-0 focus:bg-white/8 transition-all outline-none resize-none"
                  placeholder="Your message..."
                  rows={5}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-headline font-bold py-4 rounded-xl uppercase tracking-widest hover:shadow-[0_0_25px_rgba(0,242,255,0.3)] transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>

          {/* Footer */}
          <p className="text-center text-slate-600 text-xs font-label mt-10 tracking-widest">
            © 2026 Amir Shaikh. Built with passion for AI and Machine Learning.
          </p>
        </FadeInSection>
      </div>
    </motion.div>
  );
}
