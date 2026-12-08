import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaDownload, FaCode, FaLightbulb, FaRocket } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const STATS = [
  { icon: <FaRocket className="text-2xl" />,    value: "3+",  label: "ML Projects Built",     color: "text-cyan-400",   border: "hover:border-cyan-400/40",  shadow: "hover:shadow-cyan-500/10"  },
  { icon: <FaCode className="text-2xl" />,      value: "15+", label: "ML & Data Tools",       color: "text-violet-400", border: "hover:border-violet-400/40",shadow: "hover:shadow-violet-500/10"},
  { icon: <FaLightbulb className="text-2xl" />, value: "2",   label: "Internships Completed", color: "text-amber-400",  border: "hover:border-amber-400/40", shadow: "hover:shadow-amber-500/10" },
];

function Section({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen bg-gradient-to-b from-[#0A0F1E] via-[#0d1a2e] to-[#0A0F1E] flex items-center justify-center overflow-hidden py-24 px-4 sm:px-8 lg:px-16"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[50vw] max-w-[600px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="relative max-w-4xl w-full">

        {/* ── Heading ── */}
        <Section>
          <div className="text-center mb-14">
            <p className="font-[Space_Grotesk] text-[0.7rem] font-semibold tracking-[0.22em] text-cyan-400 mb-3">WHO I AM</p>
            <h2 className="font-[Space_Grotesk] font-extrabold text-[clamp(2.2rem,6vw,4rem)] tracking-tight text-slate-100 leading-tight">
              About Me
            </h2>
            <div className="w-14 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4" />
          </div>
        </Section>

        {/* ── Para 1 ── */}
        <Section delay={0.1}>
          <p className="text-center text-slate-400 text-[clamp(0.95rem,1.8vw,1.1rem)] leading-[2] mb-6">
            I'm a B.E. Computer Science and Engineering graduate (2022–2026) from
            K.S.R. College of Engineering, Tiruchengode (Anna University), based in
            Chennai, India. I enjoy solving problems where data meets the real world —
            from traffic signal optimization and electricity demand forecasting to fraud detection.
          </p>
        </Section>

        {/* ── Para 2 ── */}
        <Section delay={0.2}>
          <p className="text-center text-slate-400 text-[clamp(0.95rem,1.8vw,1.1rem)] leading-[2] mb-14">
            With internship experience as a Machine Learning Intern at GradTwin
            (Sholinganallur, Chennai) and a Web Development Intern at Stack Queue Education
            (Salem), I work across the full ML workflow in Python — data cleaning, EDA,
            feature engineering, model training, and evaluation.
          </p>
        </Section>

        {/* ── Stats ── */}
        <Section delay={0.3}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-14">
            {STATS.map(({ icon, value, label, color, border, shadow }) => (
              <div
                key={label}
                className={`glass rounded-2xl p-6 sm:p-8 flex flex-col items-center gap-3 cursor-default
                  hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 border border-cyan-500/10 ${border} ${shadow}`}
              >
                <span className={color}>{icon}</span>
                <span className={`font-[Space_Grotesk] font-extrabold text-[2.4rem] leading-none text-slate-100`}>
                  {value}
                </span>
                <span className="text-slate-500 text-sm font-medium text-center">{label}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Quote + CTA ── */}
        <Section delay={0.4}>
          <div className="flex flex-col items-center gap-6">
            <p className="italic text-slate-500 text-[clamp(0.9rem,1.8vw,1.05rem)] text-center">
              "Turning messy real-world data into reliable machine learning solutions."
            </p>
            <a
              href="/DHARANI_DHARAN_ML_RESUME.pdf"
              download="DHARANI_DHARAN_ML_RESUME.pdf"
              className="gradient-btn inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl
                text-[#0A0F1E] font-[Space_Grotesk] font-bold text-sm tracking-wide
                hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(34,211,238,0.45)]
                shadow-[0_4px_20px_rgba(34,211,238,0.3)] transition-all duration-200"
            >
              <FaDownload /> Download CV
            </a>
          </div>
        </Section>
      </div>
    </section>
  );
}