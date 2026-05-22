export default function ProjectCard({ project }) {
  return (
    <div className="group relative bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.2)] overflow-hidden flex flex-col h-full cursor-pointer">

      {/* Background Hover Glow Effect (Normally lukan thakbe, hover korle asbe) */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-40 h-40 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 ease-out"></div>

      {/* Top Icon Box */}
      <div className="w-14 h-14 bg-blue-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 z-10 shadow-sm border border-blue-100 dark:border-gray-700">
        💻
      </div>

      {/* Project Title */}
      <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white font-heading z-10 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {project.title}
      </h3>

      {/* Project Description */}
      <p className="text-gray-600 dark:text-gray-400 mb-8 flex-grow z-10 leading-relaxed text-sm md:text-base">
        {project.description}
      </p>

      {/* Tech Stack Pills */}
      <div className="flex flex-wrap gap-2 mb-8 z-10">
        {project.techStack.map((tech, index) => (
          <span 
            key={index} 
            className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider group-hover:border-blue-200 dark:group-hover:border-gray-600 transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Bottom Action Button / Link */}
      <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800 z-10">
        <a 
          href={project.link} 
          className="inline-flex items-center justify-between w-full text-gray-900 dark:text-white font-bold group/btn"
        >
          <span className="group-hover/btn:text-blue-600 dark:group-hover/btn:text-blue-400 transition-colors">
            View Project
          </span>
          {/* Animated Arrow Icon */}
          <span className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover/btn:bg-blue-600 group-hover/btn:text-white transition-all duration-300 group-hover/btn:translate-x-2 shadow-sm">
            →
          </span>
        </a>
      </div>

    </div>
  );
}