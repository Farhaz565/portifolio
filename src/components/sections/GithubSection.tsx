import { motion } from 'framer-motion';

const MOCK_REPOS = [
  { name: 'ASP.NET-Core-Microservices', stars: 124, fork: 32, language: 'C#' },
  { name: 'React-Clean-Architecture', stars: 89, fork: 12, language: 'TypeScript' },
  { name: 'RealTime-Stock-SignalR', stars: 45, fork: 8, language: 'C#' },
  { name: 'DSA-Solutions', stars: 210, fork: 65, language: 'C++' }
];

export const GithubSection = () => {
  return (
    <section id="github" className="py-12">
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
            Open Source
          </h2>
          <p className="text-xl text-black/60 font-light max-w-2xl">
            A glimpse into my GitHub activity, contributions, and latest repositories.
          </p>
        </div>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-black/5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-black hover:text-white transition-colors self-start md:self-auto">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          Follow on GitHub
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats Column */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="bg-black/5 p-6 rounded-[24px] flex items-center justify-between border border-black/5">
            <span className="font-medium text-black/70">Total Commits (2026)</span>
            <span className="text-2xl font-black">1,432</span>
          </div>
          <div className="bg-black/5 p-6 rounded-[24px] flex items-center justify-between border border-black/5">
            <span className="font-medium text-black/70">Repositories</span>
            <span className="text-2xl font-black">48</span>
          </div>
          <div className="bg-black/5 p-6 rounded-[24px] flex items-center justify-between border border-black/5">
            <span className="font-medium text-black/70">Pull Requests</span>
            <span className="text-2xl font-black">156</span>
          </div>
        </div>

        {/* Repos Column */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_REPOS.map((repo, idx) => (
            <a 
              key={idx}
              href="#"
              className="bg-white border border-black/10 p-6 rounded-[24px] hover:border-black/30 hover:shadow-xl transition-all group flex flex-col justify-between"
            >
               <div>
                 <div className="flex items-center gap-2 mb-3">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-black/40"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                   <h4 className="font-bold text-lg group-hover:text-blue-600 transition-colors truncate">{repo.name}</h4>
                 </div>
               </div>
               <div className="flex items-center gap-6 mt-6">
                 <div className="flex items-center gap-1.5 text-sm font-medium text-black/60">
                   <div className={`w-2.5 h-2.5 rounded-full ${repo.language === 'C#' ? 'bg-purple-600' : repo.language === 'TypeScript' ? 'bg-blue-500' : 'bg-green-500'}`}></div>
                   {repo.language}
                 </div>
                 <div className="flex items-center gap-1.5 text-sm font-medium text-black/60">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                   {repo.stars}
                 </div>
                 <div className="flex items-center gap-1.5 text-sm font-medium text-black/60">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="6" r="3"></circle><path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9"></path><path d="M12 12v3"></path></svg>
                   {repo.fork}
                 </div>
               </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
