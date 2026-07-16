export const Contact = () => {
  return (
    <section id="contact" className="py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter-max mb-6">
            Let's Build Something Amazing Together.
          </h2>
          <p className="text-lg font-medium opacity-70 mb-4">
            Have a project or need help? Fill out the form, and I'll get back to you soon.
          </p>
          <div className="inline-block px-4 py-2 bg-green-500/10 text-green-700 font-bold rounded-full text-sm mb-12">
             <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2 animate-pulse"></span>
             Open to Full-Time Opportunities and Freelance Projects.
          </div>
          
          <div className="flex gap-4">
             <a href="https://github.com/Farhaz565" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
             </a>
             <a href="https://linkedin.com/in/farhaz-ahmad" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
             </a>
             <a href="mailto:fkfarhaz8@gmail.com" className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
             </a>
          </div>
        </div>

        <div className="bg-[#111111] text-[#F4F2EE] rounded-[30px] p-8 md:p-12">
          <form action="https://formspree.io/f/mwvgvzvd" method="POST" className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-bold opacity-80">Name</label>
              <input id="name" name="name" type="text" required placeholder="Enter your name" className="bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-bold opacity-80">Email</label>
              <input id="email" name="email" type="email" required placeholder="Enter your email" className="bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-bold opacity-80">Message</label>
              <textarea id="message" name="message" required placeholder="Tell me about your project or opportunity" rows={3} className="bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors resize-none" />
            </div>
            <button type="submit" className="w-full bg-[#F4F2EE] text-[#111111] font-bold py-4 rounded-full mt-4 hover:opacity-80 transition-opacity">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
