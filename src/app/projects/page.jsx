// src/app/projects/page.jsx

// 1. Projects Data (Data gulo ekhane direct diye dilam jate import error na hoy)
const projects = [
  {
    id: 1,
    title: "E-commerce Website",
    description: "A full-stack e-commerce website built with Next.js and Tailwind CSS.",
    techStack: ["Next.js", "Tailwind", "MongoDB"],
    link: "#"
  },
  {
    id: 2,
    title: "Weather App",
    description: "A real-time weather application using open API and React.",
    techStack: ["React", "API", "CSS"],
    link: "#"
  },
  {
    id: 3,
    title: "Task Dashboard",
    description: "A beautiful dashboard to manage daily tasks and productivity.",
    techStack: ["JavaScript", "HTML", "CSS"],
    link: "#"
  },
  {
    id: 4,
    title: "Social Media Clone",
    description: "A modern social network platform with real-time chat integration.",
    techStack: ["React", "Firebase", "Redux"],
    link: "#"
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "A unique, creative personal portfolio website with glassmorphism.",
    techStack: ["Next.js", "Tailwind", "Framer Motion"],
    link: "#"
  }
];

// 2. Unique Project Card Component (Eksathe ekoi file-e)
function ProjectCard({ project, index }) {
  const gradients = [
    "from-pink-500 to-rose-500",
    "from-blue-500 to-cyan-500",
    "from-emerald-400 to-teal-500",
    "from-purple-500 to-indigo-500",
    "from-orange-400 to-amber-500"
  ];
  
  const bgGradient = gradients[index % gradients.length];

  return (
    <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-[380px] cursor-pointer">
      
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`}></div>
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>

      {/* Content area */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end text-white z-10 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
        
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {project.techStack.map((tech, i) => (
            <span key={i} className="text-[10px] uppercase tracking-wider font-bold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
              {tech}
            </span>
          ))}
        </div>

        {/* Title & Description */}
        <h3 className="text-2xl font-black mb-2 leading-tight drop-shadow-md font-heading">
          {project.title}
        </h3>
        <p className="text-sm text-gray-100 line-clamp-3 mb-6 drop-shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
          {project.description}
        </p>
        
        {/* Link */}
        <a href={project.link} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white hover:text-gray-200 transition-colors">
          Explore <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
        </a>
      </div>
      
      {/* Glassmorphism Border */}
      <div className="absolute inset-0 border-2 border-white/10 rounded-3xl group-hover:border-white/30 transition-colors duration-500"></div>
    </div>
  );
}

// 3. Main Projects Page Component (Etai screen-e dekhabe)
export default function Projects() {
  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 mb-4 font-heading tracking-tight">
            My Masterpieces
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">A collection of my best works</p>
        </div>
        
        {/* 4 to 5 Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        
      </div>
    </div>
  );
}