export const Contact = () => {
  return (
    <section className="py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter-max mb-6">
            Let's talk.
          </h2>
          <p className="text-lg font-medium opacity-70">
            Have a project or need help? Fill out the form, and we'll get back to you soon.
          </p>
          
          <div className="flex gap-4 mt-16">
             <a href="#" className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors">X</a>
             <a href="#" className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors">in</a>
             <a href="#" className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors">ig</a>
          </div>
        </div>

        <div className="bg-[#111111] text-[#F4F2EE] rounded-[30px] p-8 md:p-12">
          <form className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold opacity-80">Name</label>
              <input type="text" placeholder="Enter your name" className="bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold opacity-80">Email</label>
              <input type="email" placeholder="Enter your email" className="bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold opacity-80">Your Project</label>
              <textarea placeholder="Tell us about your project" rows={3} className="bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors resize-none" />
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
