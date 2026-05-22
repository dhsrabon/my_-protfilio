import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] text-white rounded-t-[3rem] md:rounded-t-[5rem] mt-32 pt-24 pb-8 overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
      
      {/* Background Glow Effect (Optional but looks cool) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-600 blur-[100px] opacity-20"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Giant CTA Section */}
        <div className="flex flex-col items-center text-center mb-20">
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-gray-400 mb-6 font-semibold">
            Have an idea in mind?
          </p>
          
          <a 
            href="mailto:your@email.com" 
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 hover:scale-105 transition-transform duration-500 cursor-pointer"
          >
            LET'S TALK
          </a>
          
          <p className="mt-8 text-gray-400 max-w-md mx-auto text-lg">
            I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8"></div>

        {/* Bottom Links & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo/Name */}
          <div className="text-2xl font-bold tracking-tighter">
            MyPortfolio<span className="text-blue-500 text-3xl leading-none">.</span>
          </div>

          {/* Minimalist Social Links */}
          <div className="flex gap-8 text-sm font-medium text-gray-400">
            <a href="https://github.com/[your-username]" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-1 transition-all">
              GITHUB
            </a>
            <a href="https://linkedin.com/in/[your-username]" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-1 transition-all">
              LINKEDIN
            </a>
            <a href="https://twitter.com/[your-username]" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-1 transition-all">
              TWITTER
            </a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} Coded with <span className="text-blue-500 animate-pulse">💙</span>
          </div>

        </div>
      </div>
    </footer>
  );
}