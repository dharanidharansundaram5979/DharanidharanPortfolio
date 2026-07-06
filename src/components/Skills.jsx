import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { skillsData } from "../data/skillsData";

const CATEGORY_COLORS = {
  Frontend: { pill: "from-cyan-400 to-blue-500",   glow: "shadow-cyan-500/20",  dot: "bg-cyan-400"   },
  Backend:  { pill: "from-violet-400 to-purple-600",glow: "shadow-violet-500/20",dot: "bg-violet-400" },
  Database: { pill: "from-emerald-400 to-teal-500", glow: "shadow-emerald-500/20",dot: "bg-emerald-400"},
  Tools:    { pill: "from-amber-400 to-orange-500", glow: "shadow-amber-500/20", dot: "bg-amber-400"  },
  Learning: { pill: "from-pink-400 to-rose-500",    glow: "shadow-pink-500/20",  dot: "bg-pink-400"   },
};

const cardContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const cardItem = {
  hidden: { opacity: 0, scale: 0.85, y: 14 },
  show:   { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Skills() {
  const [active, setActive] = useState("Frontend");
  const [animKey, setAnimKey] = useState(0);
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: "-80px" });

  const categories = Object.keys(skillsData);
  const colors = CATEGORY_COLORS[active] || CATEGORY_COLORS.Frontend;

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
      <div className="absolute right-[5%]  w-[40vw] max-w-[450px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.06)_0%,transparent_70%)] pointer-events-none transition-all duration-700" />


        <div className="w-full max-w-[1200px] mx-auto px-4">

        {/* ── Heading ── */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-[Space_Grotesk] text-[0.7rem] font-semibold tracking-[0.22em] text-cyan-400 mb-3 top-">WHAT I KNOW</p>
          <h2 className="font-[Space_Grotesk] font-extrabold text-[clamp(2rem,6vw,3.8rem)] tracking-tight text-slate-100">My Skills</h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4" />
        </motion.div>

        {/* ── Category Pills ── */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 ">
          {categories.map((cat) => {
            const isActive = cat === active;
            const c = CATEGORY_COLORS[cat];
            return (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-[Space_Grotesk] font-semibold text-sm transition-all duration-250 cursor-pointer
                  ${isActive
                    ? `bg-gradient-to-r ${c.pill} text-[#0A0F1E] scale-105 shadow-lg ${c.glow}`
                    : "bg-slate-800/60 border border-cyan-500/15 text-slate-500 hover:text-slate-200 hover:border-cyan-500/40"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ── Skills Grid Card ── */}
        <div className="glass rounded-3xl  p-8 sm:p-10 flex flex-col justify-between">

  <AnimatePresence mode="wait">
    <motion.div
      key={animKey}
      variants={cardContainer}
      initial="hidden"
      animate="show"
      className="
        grid
        grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        lg:grid-cols-5
        gap-6
        place-items-center
      "
    >
      {skillsData[active].map((skill) => (
        <motion.div
          key={skill.name}
          variants={cardItem}
          className="
            group
            w-full
            max-w-[210px]
            min-h-[170px]
            bg-[#0a0f1e]/70
            border
            border-cyan-500/10
            rounded-2xl
            p-5
            flex
            flex-col
            items-center
            justify-center
            gap-3
            cursor-default
            transition-all
            duration-300
            hover:-translate-y-2
            hover:border-cyan-400/40
            hover:bg-cyan-400/5
            hover:shadow-xl
            hover:shadow-cyan-500/10
          "
        >
          {/* Icon */}
          <span className="text-[2.3rem] leading-none transition-transform duration-300 group-hover:scale-110">
            {skill.icon}
          </span>

          {/* Skill Name */}
          <h3 className="font-[Space_Grotesk] font-semibold text-base text-slate-100 text-center leading-tight">
            {skill.name}
          </h3>

          {/* Description */}
          {skill.desc && (
            <p className="text-slate-500 text-xs text-center leading-relaxed group-hover:text-slate-400 transition-colors">
              {skill.desc}
            </p>
          )}
        </motion.div>
      ))}
    </motion.div>
  </AnimatePresence>

  {/* Count Label */}
  <div className="pt-10">
    <p className="text-center text-sm text-slate-500 font-medium">
      Showing{" "}
      <span className="text-cyan-400 font-bold">
        {skillsData[active].length}
      </span>{" "}
      {active} skills
    </p>
  </div>

</div>
      </div>
    </section>
  );
}