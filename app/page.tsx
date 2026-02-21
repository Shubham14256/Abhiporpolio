'use client';
import { useState, useEffect } from 'react';

// Icons as SVG components
const Github = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const Linkedin = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Mail = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const Phone = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MapPin = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const ExternalLink = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const Code = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>
);

const GraduationCap = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
  </svg>
);

const Award = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"></circle>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
  </svg>
);

const ChevronDown = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Vortex Logistics",
      subtitle: "AI Advanced Decision System",
      description: "Web-based logistics decision support system with intelligent logic for operational efficiency and workflow management.",
      tech: ["Next.js", "AI/ML", "Vercel"],
      link: "https://vortex-logistics-ai-advanced-decisi.vercel.app/",
      highlights: ["Intelligent Decision Logic", "Real-time Analytics", "Optimized Workflows"]
    },
    {
      title: "AgriNova",
      subtitle: "Smart Agriculture Platform",
      description: "Digital platform for smart agriculture solutions with responsive design and resource management features.",
      tech: ["React", "Node.js", "Render"],
      link: "https://agrinova-lmyk.onrender.com/",
      highlights: ["Agricultural Insights", "Resource Management", "Responsive UI"]
    },
    {
      title: "Neural Network Classifier",
      subtitle: "Deep Learning Model",
      description: "Advanced neural network implementation for image classification with 95%+ accuracy using TensorFlow and PyTorch.",
      tech: ["Python", "TensorFlow", "PyTorch"],
      highlights: ["95% Accuracy", "Real-time Processing", "Optimized Architecture"]
    },
    {
      title: "Blockchain Voting System",
      subtitle: "Decentralized Application",
      description: "Secure and transparent voting system built on Ethereum blockchain with smart contracts for tamper-proof elections.",
      tech: ["Solidity", "Web3.js", "Ethereum"],
      highlights: ["Immutable Records", "Smart Contracts", "Decentralized"]
    }
  ];

  const skills = {
    "Languages": ["C++", "JavaScript", "TypeScript", "Python", "Solidity"],
    "Frontend": ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    "Backend": ["Node.js", "Express", "REST APIs", "GraphQL"],
    "Tools": ["Git", "GitHub", "VS Code", "Docker", "Vercel"],
    "Concepts": ["DSA", "OOP", "System Design", "Blockchain", "AI/ML"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            AS
          </div>
          <div className="hidden md:flex gap-8">
            {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl text-center">
          <div className="mb-6 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              ABHIJIT SODMISE
            </h1>
            <p className="text-xl md:text-2xl text-cyan-400 mb-6">Full Stack Developer & Software Engineer</p>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
              Second-year IT Engineering student at SPPU, passionate about building innovative web applications and solving complex problems with code.
            </p>
          </div>
          
          <div className="flex gap-4 justify-center mb-12 flex-wrap">
            <a href="mailto:abhijitsodmise2@gmail.com" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full hover:scale-105 transition-transform">
              Get In Touch
            </a>
            <a href="#projects" className="px-8 py-3 border border-cyan-400 rounded-full hover:bg-cyan-400/10 transition-colors">
              View Projects
            </a>
          </div>

          <div className="flex gap-6 justify-center">
            <a href="mailto:abhijitsodmise2@gmail.com" className="hover:text-cyan-400 transition-colors">
              <Mail />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              <Github />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              <Linkedin />
            </a>
          </div>

          <div className="mt-16">
            <ChevronDown />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-900/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-cyan-400"><GraduationCap /></div>
                  <h3 className="text-2xl font-semibold">Education</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-cyan-400 font-semibold">B.E. in Information Technology</p>
                    <p className="text-gray-300">Nutan Maharashtra Institute of Engineering</p>
                    <p className="text-gray-400 text-sm">2024 - 2028 | SPPU</p>
                  </div>
                  <div>
                    <p className="text-cyan-400 font-semibold">HSC - Science (71%)</p>
                    <p className="text-gray-300">Malojiraje Sheti Vidyalay, Phaltan</p>
                    <p className="text-gray-400 text-sm">2024</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-900/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-cyan-400"><MapPin /></div>
                  <h3 className="text-2xl font-semibold">Contact</h3>
                </div>
                <div className="space-y-2 text-gray-300">
                  <p className="flex items-center gap-2"><span className="w-4"><Phone /></span> 9325484012</p>
                  <p className="flex items-center gap-2"><span className="w-4"><Mail /></span> abhijitsodmise2@gmail.com</p>
                  <p className="flex items-center gap-2"><span className="w-4"><MapPin /></span> Pune, Maharashtra</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-900/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-cyan-400"><Award /></div>
                  <h3 className="text-2xl font-semibold">Achievements</h3>
                </div>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">▹</span>
                    <span>Completed Android Development Bootcamp</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">▹</span>
                    <span>15-Day Coding Challenge Completion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">▹</span>
                    <span>Multiple Certifications (Udemy, Coursera, Skill India)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">▹</span>
                    <span>Active Sports Participant - Team Leadership</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">▹</span>
                    <span>Email Marketing Campaign Design (Mailchimp)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 p-6 rounded-2xl border border-cyan-500/30">
                <p className="text-lg leading-relaxed">
                  I'm driven by curiosity and a passion for technology. Currently mastering DSA with C++ while building real-world applications. 
                  I believe in continuous learning and applying knowledge to create impactful solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-cyan-900/30 hover:border-cyan-500/50 transition-all hover:scale-105">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-cyan-400"><Code /></div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">
                      <ExternalLink />
                    </a>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-cyan-400 text-sm mb-4">{project.subtitle}</p>
                <p className="text-gray-300 mb-6">{project.description}</p>
                
                <div className="mb-4">
                  {project.highlights.map((highlight, i) => (
                    <span key={i} className="inline-block bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                      {highlight}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-900/30 text-blue-300 rounded-lg text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-900/30">
                <h3 className="text-xl font-bold mb-4 text-cyan-400">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-900/30 text-gray-200 rounded-lg text-sm hover:bg-cyan-900/40 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-900/30 to-cyan-900/30 p-8 rounded-2xl border border-cyan-500/30">
            <h3 className="text-2xl font-bold mb-4">Soft Skills</h3>
            <div className="grid md:grid-cols-2 gap-4 text-gray-300">
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">▹</span> Problem Solving & Analytical Thinking
              </div>
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">▹</span> Team Leadership & Collaboration
              </div>
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">▹</span> Effective Communication
              </div>
              <div className="flex items-center gap-2">
                <span className="text-cyan-400">▹</span> Time Management & Organization
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            I'm always open to discussing new projects, opportunities, or collaborations.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:abhijitsodmise2@gmail.com" className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-900/30 hover:border-cyan-500/50 transition-all hover:scale-105">
              <div className="flex justify-center mb-4 text-cyan-400"><Mail /></div>
              <p className="font-semibold">Email</p>
              <p className="text-sm text-gray-400">abhijitsodmise2@gmail.com</p>
            </a>
            
            <a href="tel:9325484012" className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-900/30 hover:border-cyan-500/50 transition-all hover:scale-105">
              <div className="flex justify-center mb-4 text-cyan-400"><Phone /></div>
              <p className="font-semibold">Phone</p>
              <p className="text-sm text-gray-400">9325484012</p>
            </a>
            
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-900/30">
              <div className="flex justify-center mb-4 text-cyan-400"><MapPin /></div>
              <p className="font-semibold">Location</p>
              <p className="text-sm text-gray-400">Pune, Maharashtra</p>
            </div>
          </div>

          <a href="mailto:abhijitsodmise2@gmail.com" className="inline-block px-12 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-lg font-semibold hover:scale-105 transition-transform">
            Send Message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyan-900/30 py-8 text-center text-gray-400">
        <p>© 2024 Abhijit Sodmise. Built with Next.js & Tailwind CSS</p>
      </footer>
    </div>
  );
}
