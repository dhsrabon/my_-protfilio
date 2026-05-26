// src/app/projects/page.jsx

// 1. Projects Data
const projects = [
  {
    id: 1,
    title: "E-commerce Website",
    description: "A full-stack e-commerce website built with Next.js and Tailwind CSS with real-time payment integration.",
    techStack: ["Next.js", "Tailwind", "MongoDB"],
    link: "#"
  },
  {
    id: 2,
    title: "Weather App",
    description: "A real-time weather application using open API and React to provide accurate global forecasts.",
    techStack: ["React", "API", "CSS"],
    link: "#"
  },
  {
    id: 3,
    title: "Task Dashboard",
    description: "A beautiful, interactive dashboard to manage daily tasks, analytics, and boost productivity.",
    techStack: ["JavaScript", "HTML", "CSS"],
    link: "#"
  },
  {
    id: 4,
    title: "Social Media Clone",
    description: "A modern social network platform with real-time chat, notifications, and post sharing.",
    techStack: ["React", "Firebase", "Redux"],
    link: "#"
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "A unique, creative personal portfolio website featuring glassmorphism and smooth animations.",
    techStack: ["Next.js", "Tailwind", "Framer Motion"],
    link: "#"
  }
];

// 2. Beautiful Project Card Component
function ProjectCard({ project, index }) {
  // প্রতিটা কার্ডের জন্য আলাদা রঙের আভা (Aura)
  const colorThemes = [
    { primary: "bg-blue-500", secondary: "bg-cyan-400", text: "text-cyan-300" },
    { primary: "bg-purple-500", secondary: "bg-pink-500", text: "text-pink-300" },
    { primary: "bg-emerald-500", secondary: "bg-teal-400", text: "text-emerald-300" },
    { primary: "bg-orange-500", secondary: "bg-amber-400", text: "text-amber-300" },
    { primary: "bg-rose-500", secondary: "bg-red-400", text: "text-rose-300" }
  ];

  const theme = colorThemes[index % colorThemes.length];

  return (
    <div className="group relative w-full h-[400px] rounded-[2rem] p-[1px] overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl cursor-pointer">
      
      {/* Animated Gradient Border (Background) */}
      <div className={`absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

      {/* Main Card Container */}
      <div className="relative h-full w-full bg-[#0a0a0a] rounded-[2rem] p-8 flex flex-col justify-between overflow-hidden z-10 border border-white/5 group-hover:border-white/10 transition-colors">
        
        {/* Background Glowing Aura (মাউস নিলে আলো বাড়বে) */}
        <div className={`absolute -top-24 -left-24 w-64 h-64 rounded-full blur-[80px] opacity-10 group-hover:opacity-40 transition-opacity duration-700 ${theme.primary}`}></div>
        <div className={`absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-[80px] opacity-10 group-hover:opacity-40 transition-opacity duration-700 ${theme.secondary}`}></div>

        {/* Large Watermark Number (ব্যাকগ্রাউন্ডে আবছা নম্বর) */}
        <div className="absolute top-4 right-4 text-8xl font-black text-white/[0.02] group-hover:text-white/[0.06] transition-colors duration-500 pointer-events-none select-none">
          0{project.id}
        </div>

        {/* Top Section: Tech Stack & Title */}
        <div className="relative z-20">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech, i) => (
              <span 
                key={i} 
                className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md ${theme.text}`}
              >
                {tech}
              </span>
            ))}
          </div>
          
          <h3 className="text-3xl font-extrabold text-white mb-3 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all duration-300">
            {project.title}
          </h3>
          
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Bottom Section: Link / Button */}
        <div className="relative z-20 mt-auto pt-6 border-t border-white/5">
          <a 
            href={project.link} 
            className="flex items-center justify-between w-full group/link"
          >
            <span className="text-sm font-semibold text-white uppercase tracking-widest relative overflow-hidden">
              View Project
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover/link:w-full"></span>
            </span>
            
            <div className={`w-12 h-12 rounded-full flex items-center justify-center border border-white/10 bg-white/5 group-hover/link:${theme.primary} transition-all duration-500`}>
              <svg 
                className="w-5 h-5 text-white transform group-hover/link:translate-x-1 transition-transform duration-300" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </a>
        </div>

      </div>
    </div>
  );
}

// 3. Main Page
export default function Projects() {
  return (
    <div className="py-24 bg-[#050505] min-h-screen font-sans selection:bg-purple-500/30">
      <div className="max-w-[1300px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="max-w-2xl">
            <h4 className="text-purple-400 font-semibold tracking-widest uppercase mb-3 text-sm">
              Portfolio
            </h4>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4">
              Featured <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">Masterpieces.</span>
            </h2>
          </div>
          <p className="text-gray-400 text-lg md:text-xl max-w-sm pb-2">
            A curated collection of my best works, showcasing my skills in modern web development.
          </p>
        </div>
        
        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        
      </div>
    </div>
  );
}