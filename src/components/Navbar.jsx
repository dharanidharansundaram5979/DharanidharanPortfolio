import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import Hireme from "./Hireme";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState("home");
  const [openModal, setOpenModal] = useState(false);
  const [isMobile, setIsMobile]   = useState(window.innerWidth < 768);

  /* ── Resize ── */
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  /* ── Scroll: shrink + active section ── */
  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 50);
      for (const id of ["home", "about", "skills", "projects", "contact"]) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= 100 && bottom >= 100) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* ── Close modal on outside click ── */
  useEffect(() => {
    if (!openModal) return;
    const fn = () => setOpenModal(false);
    window.addEventListener("click", fn);
    return () => window.removeEventListener("click", fn);
  }, [openModal]);

  /* ── Lock body scroll on mobile menu ── */
  useEffect(() => {
    document.body.style.overflow = (isMobile && menuOpen) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, isMobile]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${scrolled
          ? "bg-[#0A0F1E]/97 backdrop-blur-xl border-b border-cyan-500/15 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-[#0A0F1E]/60 backdrop-blur-md border-b border-transparent"
        }`}
    >
      <div className={`max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-16 flex items-center justify-between transition-all duration-300 ${scrolled ? "h-[60px]" : "h-[72px]"}`}>

        {/* ── Logo ── */}
        <a href="#home" className="font-[Space_Grotesk] font-extrabold text-lg sm:text-2xl tracking-tight text-slate-100 no-underline whitespace-nowrap">
          Dharani dharan S<span className="text-cyan-400">.ML</span><span className="text-blue-500">.</span>
        </a>

        {/* ── Desktop Nav ── */}
        {!isMobile && (
          <nav className="flex items-center gap-8 xl:gap-10">
            {NAV_LINKS.map((item) => {
              const id = item.toLowerCase();
              const isActive = active === id;
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  className={`relative text-sm font-medium pb-1 transition-colors duration-200 group
                    ${isActive ? "text-cyan-400" : "text-slate-400 hover:text-slate-100"}`}
                >
                  {item}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300
                      ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </a>
              );
            })}

            <button
              onClick={(e) => { e.stopPropagation(); setOpenModal(true); }}
              className="gradient-btn px-5 py-2.5 rounded-xl text-[#0A0F1E] font-[Space_Grotesk] font-bold text-sm tracking-widest
                hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(34,211,238,0.45)] shadow-[0_4px_15px_rgba(34,211,238,0.3)]
                transition-all duration-200 cursor-pointer"
            >
              HIRE ME
            </button>
          </nav>
        )}

        {/* ── Mobile Hamburger ── */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-11 h-11 rounded-xl bg-slate-800/80 border border-cyan-500/20 flex items-center justify-center text-slate-100 text-xl cursor-pointer transition-all duration-200 hover:border-cyan-500/50"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        )}
      </div>

      {/* ── Mobile Fullscreen Overlay ── */}
      <AnimatePresence>
        {isMobile && menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0A0F1E]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.35 }}
                className={`font-[Space_Grotesk] font-extrabold text-4xl tracking-tight no-underline transition-colors
                  ${active === item.toLowerCase() ? "text-cyan-400" : "text-slate-100 hover:text-cyan-400"}`}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.35 }}
              onClick={(e) => { e.stopPropagation(); setOpenModal(true); setMenuOpen(false); }}
              className="mt-4 gradient-btn px-10 py-4 rounded-2xl text-[#0A0F1E] font-[Space_Grotesk] font-bold text-lg tracking-widest cursor-pointer"
            >
              HIRE ME
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <Hireme isOpen={openModal} />
    </header>
  );
}