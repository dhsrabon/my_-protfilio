"use client"; // Next.js e active path bojhar jonno eta dorkar

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  // Amader navigation link gulor list
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
  ];

  return (
    // Fixed container jate navbar ta screen er upore veshe thake
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-3xl">
      
      {/* Glassmorphism Navbar (Kacher moto swaccho) */}
      <nav className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/40 dark:border-gray-700/50 px-4 py-3 rounded-full flex justify-between items-center">
        
        {/* Logo Section */}
        <Link href="/" className="text-xl font-black tracking-tighter text-gray-900 dark:text-white flex items-center gap-2 group">
          <span className="bg-gradient-to-br from-blue-600 to-purple-600 text-white w-9 h-9 rounded-full flex items-center justify-center text-lg group-hover:rotate-12 transition-transform">
            M
          </span>
          <span className="hidden sm:block">Portfolio</span>
        </Link>

        {/* Navigation Links (Button Style) */}
        <ul className="flex items-center bg-gray-100/50 dark:bg-gray-800/50 p-1.5 rounded-full">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <li key={link.name}>
                <Link 
                  href={link.path} 
                  className={`px-4 sm:px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center ${
                    isActive 
                      ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm scale-105' // Active button design
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-gray-700/50' // Normal button design
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Special Contact Button */}
        <Link 
          href="/contact" 
          className="hidden md:flex px-6 py-2.5 rounded-full text-sm font-bold bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          Let's Talk
        </Link>

      </nav>
    </div>
  );
}