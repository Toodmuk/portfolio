import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Terminal, 
  Briefcase, 
  Award, 
  TrendingUp, 
  Cpu, 
  ChevronRight, 
  Github, 
  Linkedin, 
  Mail 
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-white selection:text-black">
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/80 backdrop-blur-md border-b border-zinc-800/50 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-white font-bold tracking-tighter text-xl">W.C.</div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-white transition-colors">Evolution</a>
            <a href="#projects" className="hover:text-white transition-colors">Ventures</a>
            <a href="#skills" className="hover:text-white transition-colors">Expertise</a>
          </div>
          <a href="mailto:sevenworachit@gmail.com" className="px-4 py-2 bg-white text-black text-sm font-semibold rounded-full hover:scale-105 transition-transform">
            Let's Talk
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-40 pb-24 md:pt-52 md:pb-32 px-6 max-w-6xl mx-auto flex flex-col items-start">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-400 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Open to Product Management Roles</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
          Technical <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-100">Product Leader.</span>
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-zinc-400 leading-relaxed mb-10">
          I'm <span className="text-white font-medium">Worachit (Seven)</span>. Transitioning from Robotics & AI Engineering at Chulalongkorn University to shaping strategic, data-driven products. I bridge the gap between complex engineering systems and intuitive user experiences.
        </p>
        <div className="flex space-x-4">
          <a href="#projects" className="group flex items-center space-x-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-zinc-200 transition-colors">
            <span>View Work</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <div className="flex items-center space-x-4 px-6">
            <a href="https://linkedin.com/in/worachit-chantarawichai" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
              <Linkedin size={22} />
            </a>
            <a href="mailto:sevenworachit@gmail.com" className="text-zinc-500 hover:text-white transition-colors">
              <Mail size={22} />
            </a>
          </div>
        </div>
      </section>

      {/* Career Evolution Timeline */}
      <section id="about" className="py-24 px-6 border-t border-zinc-900 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Career Evolution</h2>
            <p className="text-zinc-500 max-w-xl">From hard-coded algorithms and IT architecture to driving product vision, strategy, and cross-functional execution.</p>
          </div>

          <div className="relative border-l border-zinc-800 ml-3 md:ml-0 space-y-12">
            
            {/* Timeline Item 1 */}
            <div className="relative pl-8 md:pl-10 group">
              <div className="absolute w-6 h-6 bg-[#0f0f0f] rounded-full border border-zinc-700 -left-3 top-1 flex items-center justify-center group-hover:border-white transition-colors">
                <div className="w-2 h-2 bg-zinc-600 rounded-full group-hover:bg-white transition-colors"></div>
              </div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-500 transition-all">
                  Product Manager Mentee
                </h3>
                <span className="text-sm font-mono text-zinc-500 mt-1 md:mt-0">Dec 2025 - Mar 2026</span>
              </div>
              <h4 className="text-md font-medium text-zinc-400 mb-4 flex items-center">
                <Briefcase size={16} className="mr-2" /> ChAMP Engineering
              </h4>
              <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
                Simulating the end-to-end role of a Digital PM. Driving user research to define core features, analyzing SWOT, and developing MAU growth strategies for streaming platforms (Viu). Creating strategic pitch decks and product mockups to communicate vision and execution.
              </p>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative pl-8 md:pl-10 group">
              <div className="absolute w-6 h-6 bg-[#0f0f0f] rounded-full border border-zinc-700 -left-3 top-1 flex items-center justify-center group-hover:border-white transition-colors">
                <div className="w-2 h-2 bg-zinc-600 rounded-full group-hover:bg-white transition-colors"></div>
              </div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-500 transition-all">
                  IT Support & Info System
                </h3>
                <span className="text-sm font-mono text-zinc-500 mt-1 md:mt-0">May 2025 - Mar 2026</span>
              </div>
              <h4 className="text-md font-medium text-zinc-400 mb-4 flex items-center">
                <Terminal size={16} className="mr-2" /> Datasabai
              </h4>
              <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
                Collaborated directly with the CEO to optimize inventory, ERP, and back-office operations. Automated crucial onboarding/offboarding processes, translating internal bottlenecks into streamlined technical workflows.
              </p>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative pl-8 md:pl-10 group">
              <div className="absolute w-6 h-6 bg-[#0f0f0f] rounded-full border border-zinc-700 -left-3 top-1 flex items-center justify-center group-hover:border-white transition-colors">
                <div className="w-2 h-2 bg-zinc-600 rounded-full group-hover:bg-white transition-colors"></div>
              </div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-500 transition-all">
                  Robotics & AI Engineering
                </h3>
                <span className="text-sm font-mono text-zinc-500 mt-1 md:mt-0">Aug 2022 - Present</span>
              </div>
              <h4 className="text-md font-medium text-zinc-400 mb-4 flex items-center">
                <Cpu size={16} className="mr-2" /> Chulalongkorn University
              </h4>
              <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
                Building a rigorous foundation in Machine Learning, Data Structures, and Probability. Sparked my pivot to PM after a pivotal Management class with Dr. Sakorn, inspiring the merge of technical capabilities with strategic business goals.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Bento Grid: Projects & Startups */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Ventures & Technical Projects</h2>
            <p className="text-zinc-500 max-w-xl">A curated bento grid of startups, hackathons, and engineering feats driven by metrics and user-centric design.</p>
          </div>
        </div>

        {/* Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[280px] gap-4">
          
          {/* Bento Card 1: Tardkantalard (Large) */}
          <div className="md:col-span-2 group relative bg-zinc-900 border border-zinc-800 rounded-3xl p-8 overflow-hidden hover:border-zinc-600 transition-all duration-500 flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex justify-between items-start">
              <div className="p-3 bg-black rounded-2xl border border-zinc-800">
                <TrendingUp size={24} className="text-white" />
              </div>
              <span className="text-xs font-mono bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Startup / Content</span>
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">Tardkantalard</h3>
              <p className="text-zinc-400 text-sm max-w-md mb-6">
                Owner of TikTok Channel. Applied scientific management to refine business goals, balancing demanding engineering studies with consistent, high-volume output.
              </p>
              <div className="flex space-x-6">
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-white">4</span>
                  <span className="text-xs text-zinc-500 font-medium tracking-wide uppercase">Videos / Day</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-white">2</span>
                  <span className="text-xs text-zinc-500 font-medium tracking-wide uppercase">Hours / Wk Mgt.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Intania Hackathon (Tall) */}
          <div className="md:row-span-2 group relative bg-zinc-900 border border-zinc-800 rounded-3xl p-8 overflow-hidden hover:border-zinc-600 transition-all duration-500 flex flex-col justify-between">
             <div className="relative z-10">
              <div className="p-3 bg-black rounded-2xl border border-zinc-800 inline-block mb-6">
                <Award size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Intania Hackathon 2025</h3>
              <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                Engineered an AI-integrated rhythm game using OpenCV for real-time pose detection. Scored players squatting to the beat in a 48-hour pressure cooker sponsored by Garena.
              </p>
            </div>
            <div className="relative z-10 space-y-3 border-t border-zinc-800 pt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-300 font-medium">Overall Rank</span>
                <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-1 rounded">1st Runner-up</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-300 font-medium">UX/UI Challenge</span>
                <span className="text-white font-bold bg-white/10 px-2 py-1 rounded">1st Place</span>
              </div>
            </div>
          </div>

          {/* Bento Card 3: Automated Screw Machine */}
          <div className="group relative bg-[#0f0f0f] border border-zinc-800 rounded-3xl p-6 overflow-hidden hover:bg-zinc-900 transition-all duration-500 flex flex-col justify-between">
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-white mb-2">Automated Screw Machine</h3>
              <p className="text-zinc-500 text-sm mb-4">
                Developed hardware and custom UI to solve industrial worker bottlenecks.
              </p>
            </div>
            <div className="relative z-10 flex items-center justify-between bg-black p-4 rounded-xl border border-zinc-800">
               <span className="text-sm font-medium text-white">AI Integration</span>
               <span className="text-xs text-zinc-400 font-mono">24-hr Operation</span>
            </div>
          </div>

          {/* Bento Card 4: Case Comp & Contestor Life */}
          <div className="group relative bg-zinc-900 border border-zinc-800 rounded-3xl p-6 overflow-hidden hover:border-zinc-600 transition-all duration-500 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
               <span className="text-xs font-mono bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full mb-4 inline-block">Strategy & UI</span>
               <h3 className="text-xl font-bold text-white mb-2">Intania Case Comp & Contestor Life</h3>
               <p className="text-zinc-400 text-sm">
                 Advanced to Top 16 with a gamified EV carbon credit app. Built front-end filter features and user onboarding for global hackathon platforms.
               </p>
            </div>
            <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors shrink-0">
               <ChevronRight size={20} />
            </div>
          </div>

        </div>
      </section>

      {/* Hover-Responsive Skills Matrix */}
      <section id="skills" className="py-24 px-6 border-t border-zinc-900 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">The Skills Matrix</h2>
            <p className="text-zinc-500 max-w-xl">A dynamic blend of hard engineering, data analytics, and product strategy.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Strategy & Product */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-2">Product & Strategy</h4>
              <div className="flex flex-wrap gap-2">
                {['Product Design', 'Agile Methodology', 'Market Research', 'Design Thinking', 'Organizational Management', 'UX/UI'].map(skill => (
                  <span key={skill} className="px-4 py-2 bg-[#0f0f0f] border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:bg-white hover:text-black hover:scale-105 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Engineering */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-2">Engineering & Data</h4>
              <div className="flex flex-wrap gap-2">
                {['Python', 'ROS', 'PostgreSQL', 'React', 'HTML/CSS', 'Power BI', 'OpenCV'].map(skill => (
                  <span key={skill} className="px-4 py-2 bg-[#0f0f0f] border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:bg-emerald-500 hover:text-black hover:scale-105 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Design & Tools */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-2">Tools & Media</h4>
              <div className="flex flex-wrap gap-2">
                {['Figma', 'FigJam', 'Framer', 'Blender', 'Fusion 360', 'Premiere Pro', 'Photoshop'].map(skill => (
                  <span key={skill} className="px-4 py-2 bg-[#0f0f0f] border border-zinc-800 rounded-lg text-sm font-medium text-zinc-300 hover:bg-blue-500 hover:text-white hover:scale-105 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-900 bg-[#050505] text-center">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-zinc-600 text-sm mb-4 md:mb-0">
            © 2026 Worachit Chantarawichai. All rights reserved.
          </p>
          <div className="flex space-x-6 text-zinc-500">
            <a href="https://linkedin.com/in/worachit-chantarawichai" className="hover:text-white transition-colors text-sm font-medium">LinkedIn</a>
            <a href="mailto:sevenworachit@gmail.com" className="hover:text-white transition-colors text-sm font-medium">Email</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;