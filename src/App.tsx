import {
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaCode,
  FaDatabase,
  FaPaintBrush,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import ContactModal from "./components/ContactModal";

function App() {
  const [currentTime, setCurrentTime] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-PH", {
          timeZone: "Asia/Manila",
          hour: "2-digit" as const,
          minute: "2-digit" as const,
          second: "2-digit" as const,
          hour12: true,
        }),
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d0b1a] to-[#1a1430] text-[#e2ddf5]">
      {/* Background decorative blurs */}
      <div className="fixed top-[-10%] right-[-8%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(120,80,220,0.2)_0%,transparent_70%)] pointer-events-none z-0 rounded-full" />
      <div className="fixed bottom-[-10%] left-[-8%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(70,40,180,0.2)_0%,transparent_70%)] pointer-events-none z-0 rounded-full" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#121414]/80 backdrop-blur-xl border-b border-white/10">
        <div className="flex justify-between items-center px-8 py-4 max-w-6xl mx-auto">
          <div className="font-['Playfair_Display'] text-2xl font-bold text-white tracking-tighter">
            ✦ Hannah Gwyneth E.
          </div>
          <div className="hidden md:flex gap-8 items-center">
            {["Work", "About", "Skills", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#c7c5cc] text-xs tracking-[0.1em] uppercase hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <button
            onClick={() => window.open("/resume.pdf", "_blank")}
            className="px-6 py-2 border border-white/20 text-xs tracking-[0.1em] uppercase hover:bg-white hover:text-black transition-all duration-300"
          >
            Resume
          </button>
        </div>
      </nav>

      <main className="relative z-10 pt-20">
        {/* ===== HERO SECTION ===== */}
        <section className="min-h-screen flex items-center px-8 max-w-6xl mx-auto">
          <div className="max-w-4xl">
            <p className="text-[#dcb8ff] text-xs tracking-[0.2em] uppercase mb-4">
              Data · Full-Stack · Analytics
            </p>
            <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-[96px] font-bold leading-none bg-gradient-to-r from-[#d4caff] via-[#a78bfa] to-[#7c6af0] bg-clip-text text-transparent">
              Hannah Gwyneth E.
            </h1>
            <p className="text-[#cbc1ed] text-lg max-w-2xl mt-6 mb-8">
              Hey there. I'm Hannah Gwyneth O. Escosar, a full-stack developer
              passionate about building data-driven applications that turn messy
              information into clear decisions. I enjoy creating reliable
              backend systems, interactive dashboards, and intuitive user
              experiences while continuously growing my skills in data
              engineering and analytics.
            </p>

            {/* Service Pill Grid */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <span className="text-[#cbc1ed] text-xs tracking-[0.1em]">
                What I do:
              </span>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
                  <FaCode className="text-[#dcb8ff] text-sm" />
                  <span className="text-xs text-[#cbc1ed]">
                    Full-Stack Web Development
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
                  <FaDatabase className="text-[#dcb8ff] text-sm" />
                  <span className="text-xs text-[#cbc1ed]">
                    Database & API Development
                  </span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
                  <FaPaintBrush className="text-[#dcb8ff] text-sm" />
                  <span className="text-xs text-[#cbc1ed]">UI/UX Design</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#work"
                className="px-10 py-4 bg-gradient-to-r from-[#6c5ce7] to-[#4a3f9e] text-white text-xs tracking-[0.1em] uppercase rounded-sm hover:translate-y-[-2px] hover:shadow-[0_10px_20px_-10px_rgba(230,230,250,0.3)] transition-all"
              >
                View My Work
              </a>
              <a
                href="/resume.pdf"
                download
                className="px-10 py-4 text-xs tracking-[0.1em] uppercase border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all rounded-sm"
              >
                Download CV
              </a>
            </div>
          </div>
        </section>

        {/* ===== ABOUT SECTION ===== */}
        <section id="about" className="py-24 px-8 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative ml-23">
              <div className="aspect-[2/3] max-w-sm rounded-sm overflow-hidden relative border-l border-t border-white/20 border-r border-white/5 border-b border-white/5 bg-white/5">
                <img
                  src="/profile.png"
                  alt="Hannah Gwyneth Escosar"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 border border-white/10 bg-white/5 backdrop-blur-xl p-6 flex flex-col justify-center items-center rounded-sm">
                <span className="font-['Playfair_Display'] text-4xl text-[#dcb8ff]">
                  03+
                </span>
                <span className="text-[10px] text-center tracking-widest uppercase">
                  Years of Craft
                </span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border-l border-t border-white/20 border-r border-white/5 border-b border-white/5 p-12 md:p-16 rounded-sm">
              <h2 className="font-['Playfair_Display'] text-4xl mb-6">
                About The Developer
              </h2>
              <p className="text-[#cbc1ed] text-lg mb-6">
                I enjoy building software that's practical, easy to use, and
                solves real problems. Whether it's developing web applications,
                designing clean interfaces, or working with data, I aim to
                create solutions that are both useful and reliable.
              </p>
              <p className="text-[#cbc1ed] text-lg">
                I'm always looking for ways to improve and believe the best way
                to learn is by building. My goal is to create technology that's
                intuitive, secure, and thoughtfully designed with the user in
                mind.
              </p>
            </div>
          </div>
        </section>

        {/* ===== SKILLS SECTION ===== */}
        <section id="skills" className="py-24 px-8 max-w-6xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border-l border-t border-white/20 border-r border-white/5 border-b border-white/5 p-12 md:p-16 rounded-sm">
            <h2 className="font-['Playfair_Display'] text-4xl mb-8 text-center">
              Skills & Technologies
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-sm text-[#cbc1ed] hover:bg-white/10 hover:border-[#6c5ce7] transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROJECTS SECTION ===== */}
        <section id="work" className="py-24 px-8 bg-[#0c0f0f]">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-['Playfair_Display'] text-4xl mb-2">
                  Selected Works
                </h2>
                <p className="text-[#c7c5cc] text-xs tracking-[0.1em] uppercase">
                  Featured Projects
                </p>
              </div>
              <div className="hidden md:block h-[1px] flex-grow bg-white/10" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project) => (
                <a
                  key={project.title}
                  href={project.link || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border-l border-t border-white/20 border-r border-white/5 border-b border-white/5 p-4 rounded-sm flex flex-col hover:bg-white/10 transition-all cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden mb-4 relative bg-gradient-to-br from-[#6c5ce7]/30 to-[#4a3f9e]/30 rounded-sm flex items-center justify-center">
                    <span className="text-4xl opacity-30">{project.icon}</span>
                  </div>
                  <h3 className="text-xl text-[#d9ceff] mb-1">
                    {project.title}
                  </h3>
                  <p className="text-[#c3b7e6] text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="mt-auto flex justify-between items-center border-t border-white/5 pt-4">
                    <span className="text-[10px] tracking-[0.1em] uppercase text-[#656464]">
                      {project.tech.join(" / ")}
                    </span>
                    <span className="text-[#dcb8ff] group-hover:translate-x-2 transition-transform">
                      <FaArrowRight size={16} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CONTACT SECTION ===== */}
        <section id="contact" className="py-24 px-8">
          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm border-l border-t border-white/20 border-r border-white/5 border-b border-white/5 p-12 md:p-24 text-center relative rounded-sm overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-[#dcb8ff]/50 to-transparent" />
            <p className="text-[#dcb8ff] text-xs tracking-[0.2em] uppercase mb-4">
              Connection
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl mb-8">
              Let's build something together.
            </h2>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-12 py-4 bg-gradient-to-r from-[#6c5ce7] to-[#4a3f9e] text-white text-xs tracking-[0.1em] uppercase rounded-sm hover:translate-y-[-2px] hover:shadow-[0_10px_20px_-10px_rgba(230,230,250,0.3)] transition-all"
              >
                Get In Touch
              </button>
              <div className="flex gap-3">
                <a
                  href="https://github.com/somnimis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all text-[#cbc1ed] hover:text-white"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/hg-escosar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all text-[#cbc1ed] hover:text-white"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-white/5 opacity-60">
              <div>
                <p className="text-[10px] uppercase mb-1">Local Time</p>
                <p className="font-mono text-sm" id="local-time">
                  {currentTime || "Loading..."}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase mb-1">Status</p>
                <p className="font-mono text-sm flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Available
                </p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="text-[10px] uppercase mb-1">Location</p>
                <p className="font-mono text-sm">🇵🇭 Iloilo City, PH</p>
              </div>
            </div>
          </div>
        </section>
        {/* Modal */}
        <ContactModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="w-full py-8 border-t border-white/5 bg-[#121414]">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-6xl mx-auto gap-4">
          <div className="font-['Playfair_Display'] text-xl text-white">
            ✦ Hannah Gwyneth E.
          </div>

          <p className="text-[#656464] text-xs tracking-[0.1em] uppercase text-center md:pl-3">
            ✧ built with lavender &amp; logic ✧
          </p>

          <div className="flex gap-6">
            <a
              href="https://github.com/somnimis"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#656464] text-xs tracking-[0.1em] uppercase hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hg-escosar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#656464] text-xs tracking-[0.1em] uppercase hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:hannahescosar@gmail.com"
              className="text-[#656464] text-xs tracking-[0.1em] uppercase hover:text-white transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        <p className="text-center text-[#534b7a] text-xs mt-4">
          © 2026 Hannah Gwyneth Escosar. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

// Data
const projects = [
  {
    title: "booking system",
    icon: "📅",
    tech: ["Laravel", "MySQL", "Sanctum"],
    description:
      "Facility & equipment booking with approval workflow, inventory tracking, and automated permits.",
    link: "https://github.com/somnimis/booking-system-v2601.git",
  },
  {
    title: "google calendar ETL",
    icon: "🔄",
    tech: ["Python", "Google API", "SQLAlchemy"],
    description:
      "Scrapes & syncs calendar events to local DB with conflict detection and refresh scheduling.",
    link: "https://github.com/somnimis/booking-system-v2601.git",
  },
  {
    title: "analytics dashboard",
    icon: "📊",
    tech: ["Streamlit", "Pandas", "Plotly"],
    description:
      "Real-time booking insights: peak usage, approval latency, and equipment demand trends.",
    link: "https://github.com/somnimis/booking-system-v2601.git",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JAVASCRIPT",
  "TYPESCRIPT",
  "REACT",
  "TAILWIND CSS",
  "PHP",
  "LARAVEL",
  "MYSQL",
  "REST APIs",
  "POSTMAN",
  "FIGMA",
  "GIT & GITHUB",
];

export default App;
