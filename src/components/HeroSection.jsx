import Link from "next/link";
import Image from "next/image"; // Next.js Image optimization use korbo

export default function HeroSection() {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between py-16 md:py-28 gap-12 overflow-hidden">
      {
        /* unique element 1: Left Side - Text & CTA */
      }
      <div className="flex-1 text-center md:text-left z-10">
        <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 tracking-wide shadow-inner">
          Full-Stack Developer
        </span>
        
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight font-heading">
          Crafting 
          <span className="text-blue-600 dark:text-blue-400"> Modern</span><br />
          Web Experiences
        </h1>
        
        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed">
          I'm <strong className="text-gray-900 dark:text-white">MD Deluar Hossen Srabon</strong>. I turn complex problems into elegant, fast, and user-friendly digital solutions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link href="/projects" className="group relative bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-4 rounded-xl font-bold transition-all hover:bg-gray-700 dark:hover:bg-gray-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            View My Work 
            <span className="inline-block transition-transform group-hover:translate-x-1 ml-2">→</span>
          </Link>
          
          <Link href="/contact" className="border-2 border-gray-900 dark:border-gray-200 text-gray-900 dark:text-gray-100 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            Hire Me
          </Link>
        </div>
      </div>

      {
        /* unique element 2: Right Side - Modern Profile Card */
      }
      <div className="flex-1 relative flex justify-center items-center z-10 mt-12 md:mt-0">
        {
          /* unique element 3: Background Pattern/Shape */
        }
        <div className="absolute -z-10 inset-0 m-auto w-[420px] h-[420px] rounded-full bg-blue-200/70 dark:bg-blue-950/70 blur-3xl opacity-70"></div>
        
        <div className="relative w-full max-w-sm rounded-[2rem] border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-slate-900/90 shadow-2xl shadow-slate-900/15 backdrop-blur-xl overflow-hidden">
          <div className="p-8 text-center">
            <div className="mx-auto mb-6 w-40 h-40 rounded-full overflow-hidden border-4 border-blue-100 dark:border-blue-800 shadow-xl">
              <Image 
                src="/Screenshot 2026-05-06 222329.png" 
                alt="MD Deluar Hossen Srabon" 
                width={300} 
                height={300} 
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <h2 className="text-3xl font-bold mb-2">MD Deluar Hossen Srabon</h2>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 font-semibold mb-4">
              Full-Stack Developer
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Crafting beautiful web apps with fast, modern interfaces and clear code.
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-3 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                React
              </div>
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-3 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                Next.js
              </div>
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-3 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                Express js/N..Js
              </div>
            </div>
          </div>
        </div>
      </div>
      {
        /* unique element 4: Top/Bottom unique shape decoration (Optional) */
      }
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 border-16 border-blue-100 dark:border-blue-950 rounded-full opacity-50 z-0"></div>
    </section>
  );
}