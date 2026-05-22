import HeroSection from "../components/HeroSection";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolioData";
import Link from "next/link";

export default function Home() {
  // 🚀 Ekdom Notun Unique Skills Array (Icon ebong Percentage shoho)
  const skills = [
    { name: "JavaScript", level: "Advanced", percent: "90%", color: "from-yellow-400 to-amber-500", icon: "⚡" },
    { name: "React.js", level: "Advanced", percent: "85%", color: "from-cyan-400 to-blue-500", icon: "⚛️" },
    { name: "Next.js", level: "Intermediate", percent: "75%", color: "from-gray-600 to-black", icon: "🚀" },
    { name: "Tailwind CSS", level: "Advanced", percent: "95%", color: "from-teal-400 to-emerald-500", icon: "🎨" },
    { name: "Node.js", level: "Intermediate", percent: "70%", color: "from-green-400 to-green-600", icon: "⚙️" },
    { name: "MongoDB", level: "Intermediate", percent: "75%", color: "from-green-500 to-emerald-700", icon: "🍃" },
    { name: "Git & GitHub", level: "Advanced", percent: "85%", color: "from-orange-500 to-red-500", icon: "🐙" },
    { name: "Figma", level: "Intermediate", percent: "65%", color: "from-purple-500 to-pink-500", icon: "✨" }
  ];

  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="space-y-24 pb-16">
      
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Quick Highlights Section */}
      <section className="py-16 bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700">
        <h2 className="text-4xl font-bold text-center mb-12 font-heading">How I Can Help You</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <HighlightCard 
            icon="🌐" 
            title="Web Development" 
            desc="Building responsive, modern front-ends and robust back-ends." 
          />
          <HighlightCard 
            icon="📱" 
            title="UI/UX Design" 
            desc="Creating intuitive designs focused on user behavior." 
          />
          <HighlightCard 
            icon="🚀" 
            title="Performance Optimization" 
            desc="Speeding up sites for better user experience and SEO." 
          />
        </div>
      </section>

      {/* 3. 🔥 EKDOM UNIQUE SKILLS SECTION 🔥 */}
      <section className="max-w-7xl mx-auto text-center py-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 font-heading text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 inline-block">
            My Tech Arsenal
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Tools I use to build digital masterpieces</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="group relative bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 border border-white/50 dark:border-gray-700/50 hover:-translate-y-3 overflow-hidden text-left cursor-crosshair"
            >
              {/* Background Neon Hover Blob */}
              <div className={`absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br ${skill.color} rounded-full blur-[50px] opacity-0 group-hover:opacity-40 dark:group-hover:opacity-30 transition-all duration-700 ease-out group-hover:scale-150`}></div>
              
              {/* Icon Box */}
              <div className="relative w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-gray-100 dark:border-gray-700 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 z-10 mb-8">
                {skill.icon}
                {/* Chotto ekta colored dot icon er upore */}
                <div className={`absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r ${skill.color} rounded-full shadow-sm border-2 border-white dark:border-gray-800`}></div>
              </div>

              {/* Skill Text */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-600 dark:group-hover:from-white dark:group-hover:to-gray-300 transition-all">
                  {skill.name}
                </h3>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-widest">
                  {skill.level}
                </p>

                {/* Animated Progress Bar */}
                <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5 mb-1 overflow-hidden relative">
                  <div 
                    className={`h-2.5 rounded-full bg-gradient-to-r ${skill.color} w-0 group-hover:w-full transition-all duration-1000 ease-out`}
                    style={{ width: skill.percent }}
                  ></div>
                </div>
                
                {/* Percentage Text */}
                <div className="flex justify-end">
                  <span className="text-xs font-bold text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                    {skill.percent}
                  </span>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Projects Section */}
      <section>
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mb-10 gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-heading">Featured Projects</h2>
          <Link 
            href="/projects" 
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold flex items-center gap-2 group"
          >
            View All Projects 
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

    </div>
  );
}

// Quick Highlights Component
function HighlightCard({ icon, title, desc }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 text-center flex flex-col items-center hover:-translate-y-2 transition-transform duration-500 shadow-sm hover:shadow-lg">
      <div className="text-6xl mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-3 font-heading text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}