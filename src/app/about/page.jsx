// src/app/about/page.jsx

export default function About() {
  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 mb-4 font-heading tracking-tight">
            Behind the Code
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">Get to know the developer</p>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Creative Avatar/Image Box */}
          <div className="lg:col-span-5 relative group">
            {/* Background rotated glow card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-teal-400 rounded-[3rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-60"></div>
            
            {/* Front Card */}
            <div className="relative bg-white dark:bg-gray-800 p-8 rounded-[3rem] shadow-xl border border-gray-100 dark:border-gray-700 h-[450px] flex flex-col justify-center items-center text-center transition-transform duration-500 group-hover:-translate-y-2">
              <div className="text-8xl mb-6 bg-blue-50 dark:bg-gray-700 w-40 h-40 flex items-center justify-center rounded-full shadow-inner">
                👨‍💻
              </div>
              <h3 className="text-3xl font-bold font-heading text-gray-800 dark:text-white mb-2">
                MD Deluar Hossen Srabon
              </h3>
              <p className="text-blue-600 dark:text-teal-400 font-bold uppercase tracking-widest text-sm">
                Creative Web Developer
              </p>
            </div>
          </div>

          {/* Right Side: Bio & Stats */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Bio Card */}
            <div className="bg-white dark:bg-gray-900 p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
              <h2 className="text-3xl font-bold mb-6 font-heading text-gray-800 dark:text-gray-100">
                Hello, I'm a passionate web developer! 👋
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                <p>
                  I have a strong desire to create beautiful, fast, and functional websites. I specialize in front-end technologies like <span className="font-bold text-blue-500 dark:text-blue-400">React.js, Next.js, and Tailwind CSS</span>. My goal is to turn complex problems into elegant user experiences.
                </p>
                <p>
                  When I'm not coding, you can find me reading tech blogs, exploring new UI/UX trends, or enjoying a good cup of coffee while brainstorming my next project.
                </p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <StatCard number="2+" text="Years Experience" />
              <StatCard number="15+" text="Projects Built" />
              <StatCard number="1k+" text="Cups of Coffee" />
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

// Chotto ekta component Stats dekhonor jonno
function StatCard({ number, text }) {
  return (
    <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-2xl text-center border border-blue-100 dark:border-gray-700 hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default">
      <h4 className="text-4xl font-black text-blue-600 dark:text-teal-400 mb-2 font-heading">{number}</h4>
      <p className="text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">{text}</p>
    </div>
  );
}