import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaExternalLinkAlt } from "react-icons/fa";

const CHANNELS = [
  {
    href: "mailto:dharanidharan5979@gmail.com",
    iconBg: "bg-rose-500/12",
    iconColor: "text-rose-500",
    borderHover: "hover:border-rose-500/40 hover:shadow-rose-500/10",
    label: "EMAIL ME",
    value: "dharanidharan5979@gmail.com",
    icon: <FaEnvelope />,
  },
  {
    href: "https://wa.me/919488105979",
    target: "_blank",
    rel: "noopener noreferrer",
    iconBg: "bg-green-500/12",
    iconColor: "text-green-400",
    borderHover: "hover:border-green-500/40 hover:shadow-green-500/10",
    label: "CALL / WHATSAPP",
    value: "+91 9488105979",
    icon: <FaPhoneAlt />,
  },
];

export default function Hireme({ isOpen }) {
  return (
    <div className="fixed inset-0 z-[2000] pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,   scale: 1     }}
            exit={{   opacity: 0, y: -10, scale: 0.95   }}
            transition={{ duration: 0.28, ease: [0.34, 1.4, 0.64, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-[76px] right-3 sm:right-7
              w-[min(360px,calc(100vw-24px))]
              bg-[#090e1c]/97 backdrop-blur-2xl
              border border-cyan-500/15
              rounded-[20px] p-6
              shadow-[0_25px_60px_rgba(0,0,0,0.65),0_0_40px_rgba(34,211,238,0.04)]
              pointer-events-auto"
          >
            {/* Available badge */}
            <div className="inline-flex items-center gap-2 bg-cyan-400/8 border border-cyan-400/20 rounded-full px-3 py-1.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0 animate-pulse" />
              <span className="text-[0.65rem] font-bold text-green-300 tracking-widest">AVAILABLE</span>
            </div>

            <h2 className="font-[Space_Grotesk] font-extrabold text-[1.1rem] text-slate-100 leading-snug mb-1">
              Let's build something epic!
            </h2>
            <p className="text-slate-500 text-[0.82rem] mb-5 leading-relaxed">
              Reach out through any channel below.
            </p>

            <div className="h-px bg-cyan-500/8 mb-5" />

            {/* Channels */}
            <div className="flex flex-col gap-3">
              {CHANNELS.map(({ href, target, rel, iconBg, iconColor, borderHover, label, value, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={target}
                  rel={rel}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-2xl
                    bg-slate-800/50 border border-slate-700/50
                    hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 no-underline
                    ${borderHover}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center ${iconColor} text-lg flex-shrink-0`}>
                      {icon}
                    </div>
                    <div>
                      <p className="font-[Space_Grotesk] text-[0.62rem] font-bold tracking-[0.12em] text-slate-600 mb-0.5">
                        {label}
                      </p>
                      <p className="text-[0.82rem] font-semibold text-slate-200 truncate max-w-[170px]">
                        {value}
                      </p>
                    </div>
                  </div>
                  <FaExternalLinkAlt className="text-slate-600 text-[0.7rem] flex-shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}