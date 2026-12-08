import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { skillsData } from "../data/skillsData";

const CATEGORY_COLORS = {
  Languages:   { pill: "from-cyan-400 to-blue-500",     glow: "shadow-cyan-500/20",    dot: "bg-cyan-400",    accentBorder: "hover:border-cyan-400/50",    iconBg: "bg-cyan-400/10 border-cyan-400/20",       topBar: "from-cyan-400 to-blue-500"     },
  "ML & Data": { pill: "from-violet-400 to-purple-600", glow: "shadow-violet-500/20",  dot: "bg-violet-400",  accentBorder: "hover:border-violet-400/50",  iconBg: "bg-violet-400/10 border-violet-400/20",   topBar: "from-violet-400 to-purple-500" },
  Methods:     { pill: "from-emerald-400 to-teal-500",  glow: "shadow-emerald-500/20", dot: "bg-emerald-400", accentBorder: "hover:border-emerald-400/50", iconBg: "bg-emerald-400/10 border-emerald-400/20", topBar: "from-emerald-400 to-teal-500"  },
  Databases:   { pill: "from-amber-400 to-orange-500",  glow: "shadow-amber-500/20",   dot: "bg-amber-400",   accentBorder: "hover:border-amber-400/50",   iconBg: "bg-amber-400/10 border-amber-400/20",     topBar: "from-amber-400 to-orange-500"  },
  Tools:       { pill: "from-pink-400 to-rose-500",     glow: "shadow-pink-500/20",    dot: "bg-pink-400",    accentBorder: "hover:border-pink-400/50",    iconBg: "bg-pink-400/10 border-pink-400/20",       topBar: "from-pink-400 to-rose-500"     },
};

const cardContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const cardItem = {
  hidden: { opacity: 0, scale: 0.9, y: 14 },
  show:   { opacity: 1, scale: 1,   y: 0,  transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Skills() {
  const [active, setActive] = useState("Languages");
  const [animKey, setAnimKey] = useState(0);
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: "-80px" });

  const categories = Object.keys(skillsData);
  const colors = CATEGORY_COLORS[active] || CATEGORY_COLORS.Languages;

  const handleCategory = (cat) => {
    if (cat === active) return;
    setActive(cat);
    setAnimKey((k) => k + 1);
  };

  return (
    <section
      id="skills"
      className="min-h-screen relative bg-gradient-to-b from-[#0A0F1E] to-[#080d1a] py-24 px-4 sm:px-8 lg:px-16 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Ambient blob */}
      <div className="absolute right-[5%] w-[40vw] max-w-[450px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.06)_0%,transparent_70%)] pointer-events-none transition-all duration-700" />

      <div className="w-full max-w-[1140px] mx-auto">

        {/* ── Heading ── */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-[Space_Grotesk] text-[0.7rem] font-semibold tracking-[0.22em] text-cyan-400 mb-3">
            TECHNICAL STACK
          </p>
          <h2 className="font-[Space_Grotesk] font-extrabold text-[clamp(2rem,6vw,3.8rem)] tracking-tight text-slate-100">
            My Skills
          </h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4" />
        </motion.div>

        {/* ── Category Pills ── */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => {
            const isActive = cat === active;
            const c = CATEGORY_COLORS[cat];
            const count = skillsData[cat].length;
            return (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-[Space_Grotesk] font-semibold text-sm transition-all duration-250 cursor-pointer
                  ${isActive
                    ? "text-[#0A0F1E] scale-105"
                    : "bg-slate-800/60 border border-cyan-500/15 text-slate-400 hover:text-slate-100 hover:border-cyan-500/40"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${c.pill} shadow-lg ${c.glow}`}
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={`relative z-10 text-[0.7rem] font-bold px-2 py-0.5 rounded-full tabular-nums
                    ${isActive
                      ? "bg-[#0A0F1E]/20 text-[#0A0F1E]"
                      : "bg-slate-900/70 text-slate-400"
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Skills Grid Card ── */}
        <div className="glass rounded-3xl p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={animKey}
              variants={cardContainer}
              initial="hidden"
              animate="show"
              className="flex flex-wrap justify-center gap-5 sm:gap-6"
            >
              {skillsData[active].map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={cardItem}
                  className={`group relative overflow-hidden w-[calc(50%-10px)] sm:w-[195px] min-h-[178px]
                    bg-[#0a0f1e]/80 border border-cyan-500/12 rounded-2xl p-5
                    flex flex-col items-center justify-center gap-3 cursor-default
                    transition-all duration-300 hover:-translate-y-2 hover:bg-slate-900/90
                    hover:shadow-xl hover:shadow-cyan-500/10 ${colors.accentBorder}`}
                >
                  {/* Top gradient accent line on hover */}
                  <span
                    className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${colors.topBar}
                      opacity-40 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  {/* Icon badge */}
                  <div
                    className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-[1.9rem] leading-none
                      transition-transform duration-300 group-hover:scale-110 ${colors.iconBg}`}
                  >
                    {skill.icon}
                  </div>

                  {/* Skill Name */}
                  <h3 className="font-[Space_Grotesk] font-semibold text-base text-slate-100 text-center leading-tight">
                    {skill.name}
                  </h3>

                  {/* Description */}
                  {skill.desc && (
                    <p className="text-slate-400 text-xs text-center leading-relaxed group-hover:text-slate-300 transition-colors">
                      {skill.desc}
                    </p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Count Label */}
          <div className="pt-8 mt-8 border-t border-cyan-500/10 flex items-center justify-center gap-2.5">
            <span className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
            <p className="text-center text-sm text-slate-400 font-medium">
              Showing{" "}
              <span className="text-cyan-400 font-bold">
                {skillsData[active].length}
              </span>{" "}
              skills in <span className="text-slate-200 font-semibold">{active}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
