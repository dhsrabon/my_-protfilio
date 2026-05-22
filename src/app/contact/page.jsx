// src/app/contact/page.jsx

export default function Contact() {
  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-4 font-heading tracking-tight">
            Get In Touch
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">Let's build something amazing together.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
          
          {/* Left Side: Contact Information Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 to-purple-700 p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            
            {/* Background Decoration Pattern */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-purple-400 opacity-20 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4 font-heading">Contact Information</h2>
              <p className="text-blue-100 mb-10">
                Fill up the form and I will get back to you within 24 hours.
              </p>

              <div className="space-y-8">
                {/* Email Item */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 flex items-center justify-center rounded-full group-hover:bg-white/20 transition-colors">
                    📧
                  </div>
                  <div>
                    <p className="text-sm text-blue-200">Email Me</p>
                    <p className="font-semibold text-lg">hello@yourdomain.com</p>
                  </div>
                </div>

                {/* Phone Item */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 flex items-center justify-center rounded-full group-hover:bg-white/20 transition-colors">
                    📞
                  </div>
                  <div>
                    <p className="text-sm text-blue-200">Call Me</p>
                    <p className="font-semibold text-lg">+880 1234 567 890</p>
                  </div>
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 flex items-center justify-center rounded-full group-hover:bg-white/20 transition-colors">
                    📍
                  </div>
                  <div>
                    <p className="text-sm text-blue-200">Location</p>
                    <p className="font-semibold text-lg">Dhaka, Bangladesh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7 p-10 md:p-12">
            <form className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" 
                    placeholder="John" 
                  />
                </div>
                
                {/* Last Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" 
                    placeholder="Doe" 
                  />
                </div>
              </div>
              
              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" 
                  placeholder="john@example.com" 
                />
              </div>
              
              {/* Message */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Your Message</label>
                <textarea 
                  className="w-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 p-4 rounded-2xl h-40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none" 
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              
              {/* Submit Button */}
              <button 
                type="button" 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-lg py-4 rounded-2xl hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300 active:scale-95"
              >
                Send Message 🚀
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}