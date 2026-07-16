import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Resume = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <section id="resume" className="py-12">
      <h2 className="text-6xl md:text-8xl font-bold tracking-tighter-max mb-12">
        Resume
      </h2>
      
      <div className="bg-[#111111] text-[#F4F2EE] rounded-[32px] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

        <div className="w-full md:w-3/5 flex flex-col gap-4 items-start z-10">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight">My Experience on Paper</h3>
          <p className="text-base md:text-lg opacity-70 max-w-xl">
            View a detailed summary of my professional experience, skills, and education. Click the preview to read it here, or download a copy.
          </p>
          <div className="flex flex-col gap-2 mt-2 mb-2">
             <div className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span><p className="text-sm"><strong>Technologies:</strong> ASP.NET Core, React, Python, SQL Server</p></div>
             <div className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span><p className="text-sm"><strong>Education:</strong> MCA, Integral University</p></div>
             <div className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span><p className="text-sm"><strong>Experience:</strong> .Net Developer Intern at Augurs Technologies</p></div>
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <a
              href="/resume.pdf"
              download
              className="bg-white text-[#111111] px-6 py-3 rounded-full font-bold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download
            </a>
            <button
              onClick={() => setIsPreviewOpen(true)}
              className="bg-white/10 text-white px-6 py-3 rounded-full font-bold hover:bg-white/20 active:scale-95 transition-all flex items-center gap-2 text-sm md:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
              View Full Screen
            </button>
          </div>
        </div>
        
        {/* Smaller Preview Thumbnail */}
        <div 
          onClick={() => setIsPreviewOpen(true)}
          className="w-full sm:w-48 md:w-64 aspect-[3/4] rounded-[16px] overflow-hidden bg-white/5 border border-white/10 relative flex items-center justify-center z-10 shadow-2xl cursor-pointer group shrink-0"
        >
           <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
             <span className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2">
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
               View Full
             </span>
           </div>
           
           <div className="w-full h-full relative overflow-hidden bg-white pointer-events-none group-hover:opacity-80 transition-opacity rounded-[16px]">
              <iframe 
                src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH" 
                className="w-[120%] h-[120%] absolute -top-4 -left-4 border-0 scale-100" 
                title="Resume Preview"
              />
              <div className="absolute inset-0 z-10 bg-transparent cursor-pointer"></div>
           </div>
        </div>
      </div>

      {/* Full Screen Modal */}
      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-10"
          >
            <div className="relative w-full max-w-5xl h-full bg-[#111111] rounded-[24px] overflow-hidden shadow-2xl flex flex-col border border-white/10">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]">
                <h3 className="text-white font-bold tracking-tight">Resume Preview</h3>
                <div className="flex items-center gap-3">
                  <a
                    href="/resume.pdf"
                    download
                    className="bg-white text-black px-4 py-2 rounded-full font-bold text-xs hover:opacity-80 transition-opacity"
                  >
                    Download
                  </a>
                  <button 
                    onClick={() => setIsPreviewOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                  </button>
                </div>
              </div>
              
              {/* Modal Body (PDF Viewer) */}
              <div className="flex-1 w-full bg-white relative">
                 <object data="/resume.pdf#view=FitH" type="application/pdf" className="w-full h-full absolute inset-0">
                   <div className="flex flex-col items-center justify-center h-full text-center gap-4 text-black/50 p-8">
                      <p>Your browser does not support inline PDFs.</p>
                      <a href="/resume.pdf" download className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm">Download Instead</a>
                   </div>
                 </object>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
