import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaChevronUp, FaHeart } from "react-icons/fa";

const NAV = [
  { label: "Home",     href: "#home"     },
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
];

const SOCIAL = [
  { href: "https://www.linkedin.com/in/dharani-dharan-s/",                             icon: <FaLinkedin />, hoverColor: "hover:text-sky-400 hover:border-sky-400/40"    },
  { href: "https://mail.google.com/mail/?view=cm&fs=1&to=dharanidharan5979@gmail.com", icon: <FaEnvelope />, hoverColor: "hover:text-cyan-400 hover:border-cyan-400/40"  },
  { href: "https://github.com/dharanidharansundaram5979",                              icon: <FaGithub />,   hoverColor: "hover:text-slate-200 hover:border-slate-400/40"},
];

const CONTACT_INFO = [
  { icon: <FaMapMarkerAlt />, text: "Chennai, Tamil Nadu"         },
  { icon: <FaEnvelope />,     text: "dharanidharan5979@gmail.com" },
  { icon: <FaPhoneAlt />,     text: "+91 9488105979"              },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0A0F1E] to-[#060b16] border-t border-cyan-500/10 flex flex-col items-center w-full">

      {/* ── Main grid ── */}
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 lg:px-16 py-14 sm:py-20
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">

        {/* Brand */}
        <div>
          <a href="#home" className="font-[Space_Grotesk] font-extrabold text-xl tracking-tight text-slate-100 no-underline block mb-4 whitespace-nowrap">
            Dharani dharan S<span className="text-cyan-400">.ML</span>
          </a>
          <p className="text-slate-500 text-sm leading-[1.85] mb-6">
            Entry-level Machine Learning Engineer building practical ML solutions in
            Python, Scikit-learn, TensorFlow, and modern data workflows.
          </p>
          <div className="flex gap-3">
            {SOCIAL.map(({ href, icon, hoverColor }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`w-10 h-10 rounded-xl bg-slate-800/60 border border-cyan-500/10 flex items-center justify-center
                  text-slate-500 text-base hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ${hoverColor}`}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-[Space_Grotesk] text-[0.7rem] font-bold tracking-[0.18em] text-cyan-400 mb-5">QUICK LINKS</h3>
          <div className="flex flex-col gap-3">
            {NAV.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-slate-500 text-sm font-medium hover:text-cyan-400 hover:translate-x-1 transition-all duration-200 no-underline inline-block"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-[Space_Grotesk] text-[0.7rem] font-bold tracking-[0.18em] text-cyan-400 mb-5">CONTACT</h3>
          <div className="flex flex-col gap-4">
            {CONTACT_INFO.map(({ icon, text }, i) => (
              <div key={i} className="flex items-start gap-3 text-slate-500 text-sm">
                <span className="text-cyan-400 mt-0.5 flex-shrink-0">{icon}</span>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-cyan-500/8 px-4 sm:px-8 py-5 flex items-center justify-center relative w-full max-w-[1200px]">
        <p className="text-slate-600 text-xs sm:text-sm flex flex-wrap items-center gap-1.5 justify-center text-center">
          © {new Date().getFullYear()} Dharani dharan S. All rights reserved. Built with
          <FaHeart className="text-pink-500 text-xs" />
          and React.
        </p>

        {/* Scroll to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="absolute right-4 sm:right-8 w-10 h-10 rounded-xl glass border-slate-700/40 text-slate-500 flex items-center justify-center
            hover:gradient-btn hover:text-[#0A0F1E] hover:border-transparent hover:-translate-y-1
            hover:shadow-[0_8px_20px_rgba(34,211,238,0.3)] transition-all duration-200 cursor-pointer"
        >
          <FaChevronUp />
        </button>
      </div>
    </footer>
  );
}