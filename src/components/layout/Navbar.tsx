import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home',        href: '#',             },
  { label: 'About',       href: '#about',        },
  { label: 'Tech Stack',  href: '#tech-stack',   },
  { label: 'Experience',  href: '#experience',   },
  { label: 'Projects',    href: '#projects',     },
  { label: 'Case Studies',href: '#case-studies', },
  { label: 'Resume',      href: '#resume',       },
  { label: 'Contact',     href: '#contact',      },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* Pill Navbar */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="bg-[#111111] text-[#F4F2EE] rounded-[30px] px-6 py-3 flex items-center justify-between w-full max-w-[260px] pointer-events-auto shadow-2xl"
        >
          <a href="#" className="font-bold text-base tracking-tight" onClick={close}>Farhaz</a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="text-white hover:opacity-70 transition-opacity flex items-center justify-center w-8 h-8 rounded-full bg-white/10"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.svg key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}
                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </motion.svg>
              ) : (
                <motion.svg key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}
                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 12H19M5 7H19M5 17H19" />
                </motion.svg>
              )}
            </AnimatePresence>
          </button>
        </motion.nav>
      </div>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            />

            {/* Menu Panel */}
            <motion.div
              key="menu-panel"
              initial={{ opacity: 0, y: -16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-[260px] bg-[#111111] rounded-[28px] p-3 shadow-2xl pointer-events-auto overflow-hidden"
            >
              {/* Links */}
              <ul className="flex flex-col gap-0.5">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={close}
                      className="flex items-center justify-between px-4 py-3 rounded-[16px] text-[#F4F2EE] font-medium hover:bg-white/10 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-3">
                       
                        <span className="text-[15px]">{link.label}</span>
                      </div>
                      <svg
                        className="opacity-0 group-hover:opacity-60 group-hover:translate-x-1 transition-all duration-200"
                        width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Divider + CTA */}
              <div className="border-t border-white/10 mt-2 pt-3 px-1 pb-1">
                <a
                  href="https://www.linkedin.com/messaging/compose/?recipient=farhaz-ahmad"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex items-center justify-center gap-2 w-full bg-[#F4F2EE] text-[#111111] font-bold py-3.5 rounded-[18px] hover:opacity-90 active:scale-95 transition-all duration-200 text-sm"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                  Let's Talk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
