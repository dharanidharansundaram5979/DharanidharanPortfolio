import { motion } from "framer-motion";
import profile from "../assets/images/profile.jpg";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";

/* Stagger container */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const imageVariant = {
  hidden: { opacity: 0, x: 50, scale: 0.95 },
  show:   { opacity: 1, x: 0,  scale: 1,  transition: { duration: 0.7, ease: "easeOut", delay: 0.2 } },
};

const SOCIALS = [
  { href: "https://www.linkedin.com/in/bharath-vishal/",  icon: <FaLinkedin />,  hoverClass: "hover:text-sky-400 hover:border-sky-400/60",  label: "LinkedIn"  },
  { href: "https://github.com/Nbharathvishal",             icon: <FaGithub />,    hoverClass: "hover:text-slate-100 hover:border-slate-400/60", label: "GitHub"    },
  { href: "https://www.instagram.com/vishalbharath_68/",   icon: <FaInstagram />, hoverClass: "hover:text-pink-400 hover:border-pink-400/60",  label: "Instagram" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-[#0A0F1E] via-[#0d1a2e] to-[#0A0F1E] flex flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* Ambient blobs */}
      <div className="absolute top-[10%] right-[5%] w-[40vw] max-w-[500px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.07)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[2%] w-[28vw] max-w-[350px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.07)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 lg:px-16 py-12 flex flex-col-reverse lg:flex-row items-center justify-center gap-10 lg:gap-16">

        {/* ── LEFT CONTENT ── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex-1 flex flex-col gap-5 lg:gap-6 items-center lg:items-start text-center lg:text-left min-w-0"
        >
          {/* Available badge */}
          <motion.div variants={item} className="inline-flex items-center gap-2.5 border border-green-500/30 bg-green-500/5 rounded-full px-4 py-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 flex-shrink-0 animate-pulse-dot" />
            <span className="text-[0.72rem] font-semibold text-green-300 tracking-widest">AVAILABLE FOR OPPORTUNITIES</span>
          </motion.div>

          {/* Role subtitle */}
          <motion.p variants={item} className="font-[Space_Grotesk] text-xs sm:text-sm font-semibold tracking-[0.2em] text-amber-400">
            FULL STACK DEVELOPER
          </motion.p>

          {/* Heading */}
          <motion.h1
            variants={item}
            className="font-[Space_Grotesk] font-extrabold text-[clamp(2.2rem,6vw,5rem)] leading-[1.06] tracking-tight text-slate-100"
          >
            Hi, I'm
            <br />
            <span className="gradient-text">Bharath Vishal</span>
          </motion.h1>

          {/* Description */}
          <motion.p variants={item} className="text-slate-400 text-[clamp(0.9rem,1.8vw,1.05rem)] leading-[1.85] max-w-[500px]">
            Passionate Full Stack Developer focused on clean architecture,
            scalable systems, and modern web experiences.
          </motion.p>

          {/* Social links */}
          <motion.div variants={item} className="flex gap-3">
            {SOCIALS.map(({ href, icon, hoverClass, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`w-11 h-11 rounded-xl bg-slate-800/80 border border-cyan-500/15 flex items-center justify-center text-slate-400 text-lg
                  hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ${hoverClass}`}
              >
                {icon}
              </a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="gradient-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[#0A0F1E] font-[Space_Grotesk] font-bold text-sm tracking-wide
                hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(34,211,238,0.45)] shadow-[0_4px_15px_rgba(34,211,238,0.3)] transition-all duration-200"
            >
              View Projects
            </a>
            <a
              href="/Bharath_Vishal_CV.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-cyan-400/40 text-cyan-400 font-[Space_Grotesk] font-bold text-sm tracking-wide
                hover:bg-cyan-400/10 hover:border-cyan-400 hover:-translate-y-0.5 transition-all duration-200"
            >
              Download CV
            </a>
          </motion.div>
        </motion.div>

        {/* ── RIGHT IMAGE ── */}
        <motion.div
          variants={imageVariant}
          initial="hidden"
          animate="show"
          className="flex-shrink-0 flex justify-center items-center relative"
        >
          {/* Outer glow ring (decorative) */}
          <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-violet-500/20 blur-xl animate-pulse" />

          {/* Profile image */}
          <div className="relative w-[clamp(200px,40vw,400px)] rounded-[28px] overflow-hidden border-2 border-cyan-400/20 shadow-[0_30px_70px_rgba(0,0,0,0.55),0_0_40px_rgba(34,211,238,0.08)] animate-float">
            <img
              src={profile}
              alt="Bharath Vishal"
              className="w-full h-auto object-cover block"
            />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.4, type: "spring" }}
            className="absolute -bottom-4 -left-4 sm:-left-8 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#0e1628]/95 border border-amber-400/25 shadow-xl backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
            <span className="font-[Space_Grotesk] font-bold text-xs text-amber-200 whitespace-nowrap">OPEN TO WORK</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 hover:text-slate-400 transition-colors no-underline animate-float"
      >
        <span className="text-[0.65rem] font-semibold tracking-widest">SCROLL</span>
        <HiArrowDown className="text-base" />
      </motion.a>
    </section>
  );
}