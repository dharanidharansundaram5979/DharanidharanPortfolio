import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { projectsData } from "../data/projectsData";

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.35, ease: "easeOut" } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.25, ease: "easeIn"  } },
};

export default function Projects() {
  const [currentProject, setCurrentProject] = useState(0);
  const [currentImage,   setCurrentImage]   = useState(0);
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: "-80px" });

  const project = projectsData[currentProject];

  const switchProject = (idx) => {
    if (idx === currentProject) return;
    setCurrentProject(idx);
    setCurrentImage(0);
  };
  const nextProject = () => switchProject(currentProject === projectsData.length - 1 ? 0 : currentProject + 1);
  const prevProject = () => switchProject(currentProject === 0 ? projectsData.length - 1 : currentProject - 1);
  const nextImage   = () => setCurrentImage(p => p === project.images.length - 1 ? 0 : p + 1);
  const prevImage   = () => setCurrentImage(p => p === 0 ? project.images.length - 1 : p - 1);

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-gradient-to-b from-[#0A0F1E] via-[#0d1a2e] to-[#0A0F1E] py-24 px-4 sm:px-8 lg:px-16 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Ambient blob */}
      <div className="absolute left-[5%] bottom-[15%] w-[35vw] max-w-[400px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto w-full">

        {/* ── Heading ── */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="font-[Space_Grotesk] text-[0.7rem] font-semibold tracking-[0.22em] text-cyan-400 mb-3">WHAT I'VE BUILT</p>
          <h2 className="font-[Space_Grotesk] font-extrabold text-[clamp(2rem,6vw,3.8rem)] tracking-tight text-slate-100">My Projects</h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4" />
        </motion.div>

        {/* ── Dot Navigation ── */}
        <div className="flex justify-center gap-2.5 mb-8">
          {projectsData.map((p, i) => (
            <button
              key={i}
              onClick={() => switchProject(i)}
              title={p.title}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer border-none
                ${i === currentProject
                  ? "w-7 bg-gradient-to-r from-cyan-400 to-blue-500"
                  : "w-2.5 bg-slate-700 hover:bg-slate-500"
                }`}
              aria-label={`Project ${i + 1}`}
            />
          ))}
        </div>

        {/* ── Project Card ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="glass rounded-3xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* LEFT: Info */}
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col gap-5">

                {/* Status badge */}
                <span className={`inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full text-xs font-semibold border
                  ${project.status === "Completed"
                    ? "bg-green-500/10 text-green-400 border-green-500/25"
                    : "bg-amber-500/10 text-amber-400 border-amber-500/25"
                  }`}>
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${project.status === "Completed" ? "bg-green-400" : "bg-amber-400"}`} />
                  {project.status}
                </span>

                {/* Title */}
                <h3 className="font-[Space_Grotesk] font-extrabold text-[clamp(1.4rem,3vw,2rem)] tracking-tight text-slate-100 leading-tight">
                  {project.title}
                </h3>
                <p className="text-cyan-400/80 text-sm font-medium italic">{project.subtitle}</p>

                {/* Description */}
                <p className="text-slate-400 text-sm sm:text-base leading-[1.85]">{project.description}</p>

                {/* Tech tags */}
                <div>
                  <p className="font-[Space_Grotesk] text-[0.68rem] font-bold tracking-[0.14em] text-slate-600 mb-2.5">TECHNOLOGIES</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-400/8 text-cyan-300 border border-cyan-400/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deployed on */}
                <div>
                  <p className="font-[Space_Grotesk] text-[0.68rem] font-bold tracking-[0.14em] text-slate-600 mb-1">DEPLOYED ON</p>
                  <p className="text-slate-400 text-sm">{project.deployed}</p>
                </div>

                {/* Challenges */}
                <div>
                  <p className="font-[Space_Grotesk] text-[0.68rem] font-bold tracking-[0.14em] text-slate-600 mb-1">CHALLENGES</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{project.challenges}</p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60
                      text-slate-400 font-[Space_Grotesk] font-semibold text-sm hover:text-slate-100 hover:border-slate-500
                      hover:-translate-y-0.5 transition-all duration-200 no-underline"
                  >
                    <FaGithub /> GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="gradient-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                        text-[#0A0F1E] font-[Space_Grotesk] font-bold text-sm
                        hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(34,211,238,0.4)]
                        shadow-[0_4px_15px_rgba(34,211,238,0.25)] transition-all duration-200 no-underline"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* RIGHT: Image */}
              <div className="bg-[#080d1a]/80 border-t lg:border-t-0 lg:border-l border-cyan-500/8 flex flex-col min-h-[260px]">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-cyan-500/8 bg-[#0a0f1e]/60 flex-shrink-0">
                  {["bg-red-400", "bg-amber-400", "bg-green-400"].map((c, i) => (
                    <span key={i} className={`w-3 h-3 rounded-full ${c} opacity-80`} />
                  ))}
                  <span className="ml-2 flex-1 bg-slate-800/70 rounded-md px-3 py-1 text-[0.65rem] text-slate-600 truncate">
                    {project.demo || project.github}
                  </span>
                </div>

                {/* Image */}
                <div className="relative flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImage}
                      src={project.images[currentImage]}
                      alt={project.title}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-contain bg-[#0a0f1e] block"
                      style={{ minHeight: "260px" }}
                    />
                  </AnimatePresence>

                  {/* Image nav arrows */}
                  {project.images.length > 1 && (
                    <>
                      <button onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0a0f1e]/80 border border-slate-700/60
                          text-slate-400 flex items-center justify-center hover:bg-cyan-400 hover:text-[#0a0f1e] hover:border-transparent transition-all duration-200 cursor-pointer">
                        <FaChevronLeft size={13} />
                      </button>
                      <button onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0a0f1e]/80 border border-slate-700/60
                          text-slate-400 flex items-center justify-center hover:bg-cyan-400 hover:text-[#0a0f1e] hover:border-transparent transition-all duration-200 cursor-pointer">
                        <FaChevronRight size={13} />
                      </button>
                    </>
                  )}
                </div>

                {/* Image dots */}
                {project.images.length > 1 && (
                  <div className="flex justify-center gap-2 py-3 bg-[#0a0f1e]/60">
                    {project.images.map((_, i) => (
                      <button key={i} onClick={() => setCurrentImage(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 border-none cursor-pointer
                          ${i === currentImage ? "w-5 bg-cyan-400" : "w-1.5 bg-slate-700"}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Project Prev/Next Controls ── */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prevProject}
            className="w-12 h-12 rounded-2xl glass border-slate-700/40 text-slate-400 flex items-center justify-center
              hover:gradient-btn hover:text-[#0A0F1E] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer text-base"
          >
            <FaChevronLeft />
          </button>
          <span className="text-slate-500 text-sm font-medium tabular-nums">
            {currentProject + 1} / {projectsData.length}
          </span>
          <button
            onClick={nextProject}
            className="w-12 h-12 rounded-2xl glass border-slate-700/40 text-slate-400 flex items-center justify-center
              hover:gradient-btn hover:text-[#0A0F1E] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer text-base"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}