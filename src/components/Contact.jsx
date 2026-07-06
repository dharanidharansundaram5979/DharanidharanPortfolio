import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaUser, FaEnvelope, FaCommentDots, FaPaperPlane, FaCheckCircle } from "react-icons/fa";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: "easeOut", delay },
});

const FIELDS = [
  { id: "user_name",  type: "text",  name: "user_name",  placeholder: "Your Name",          icon: <FaUser />,        isTextarea: false },
  { id: "user_email", type: "email", name: "user_email", placeholder: "Your Email Address",  icon: <FaEnvelope />,    isTextarea: false },
  { id: "message",    type: null,    name: "message",    placeholder: "Your message here…",  icon: <FaCommentDots />, isTextarea: true  },
];

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [focused, setFocused] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        form.current.reset();
        setLoading(false);
        setSent(true);
        setTimeout(() => setSent(false), 4500);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to send message ❌");
        setLoading(false);
      });
  };

  const baseInput = `
    w-full bg-[#080d1a]/70 text-slate-100 text-sm sm:text-base font-[Inter]
    border rounded-xl outline-none transition-all duration-200
    placeholder:text-slate-600
  `;

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-gradient-to-b from-[#0A0F1E] via-[#0d1a2e] to-[#0A0F1E] flex items-center justify-center py-24 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Ambient blob */}
      <div className="absolute right-[10%] top-[25%] w-[35vw] max-w-[400px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[660px] w-full">

        {/* ── Heading ── */}
        <motion.div {...fadeUp()} className="text-center mb-12">
          <p className="font-[Space_Grotesk] text-[0.7rem] font-semibold tracking-[0.22em] text-cyan-400 mb-3">GET IN TOUCH</p>
          <h2 className="font-[Space_Grotesk] font-extrabold text-[clamp(2rem,6vw,3.8rem)] tracking-tight text-slate-100">Contact Me</h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4" />
          <p className="text-slate-500 text-sm sm:text-base mt-4 leading-relaxed">
            Have a project in mind or want to collaborate? Drop me a message!
          </p>
        </motion.div>

        {/* ── Form Card ── */}
        <motion.div {...fadeUp(0.15)} className="glass rounded-3xl p-6 sm:p-10">
          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">

            {FIELDS.map(({ id, type, name, placeholder, icon, isTextarea }, i) => {
              const isFocused = focused === id;
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.12, duration: 0.45 }}
                >
                  {/* Label */}
                  <label
                    htmlFor={id}
                    className={`flex items-center gap-2 mb-2 font-[Space_Grotesk] text-[0.72rem] font-bold tracking-[0.1em] transition-colors duration-200
                      ${isFocused ? "text-cyan-400" : "text-slate-600"}`}
                  >
                    <span className={`text-sm transition-colors duration-200 ${isFocused ? "text-cyan-400" : "text-slate-700"}`}>{icon}</span>
                    {placeholder.replace("Your ", "").replace(" here…", "").toUpperCase()}
                  </label>

                  {isTextarea ? (
                    <textarea
                      id={id}
                      name={name}
                      placeholder={placeholder}
                      required
                      rows={5}
                      onFocus={() => setFocused(id)}
                      onBlur={() => setFocused("")}
                      className={`${baseInput} px-4 py-3.5 resize-none
                        ${isFocused
                          ? "border-cyan-400/50 shadow-[0_0_0_3px_rgba(34,211,238,0.08)]"
                          : "border-slate-700/50 hover:border-slate-600/60"
                        }`}
                    />
                  ) : (
                    <input
                      id={id}
                      type={type}
                      name={name}
                      placeholder={placeholder}
                      required
                      onFocus={() => setFocused(id)}
                      onBlur={() => setFocused("")}
                      className={`${baseInput} px-4 h-12
                        ${isFocused
                          ? "border-cyan-400/50 shadow-[0_0_0_3px_rgba(34,211,238,0.08)]"
                          : "border-slate-700/50 hover:border-slate-600/60"
                        }`}
                    />
                  )}
                </motion.div>
              );
            })}

            {/* ── Submit ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.56, duration: 0.45 }}
              className="pt-1"
            >
              <button
                type="submit"
                disabled={loading || sent}
                className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl
                  font-[Space_Grotesk] font-bold text-sm sm:text-base tracking-wide border-none cursor-pointer
                  transition-all duration-300 shadow-[0_4px_20px_rgba(34,211,238,0.3)]
                  hover:shadow-[0_10px_30px_rgba(34,211,238,0.45)] hover:-translate-y-0.5
                  disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0
                  ${sent ? "bg-gradient-to-r from-green-400 to-emerald-500 text-white" : "gradient-btn text-[#0A0F1E]"}`}
              >
                {sent ? (
                  <><FaCheckCircle /> Message Sent!</>
                ) : loading ? (
                  <>
                    <svg className="animate-spin" width="17" height="17" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"
                        strokeDasharray="31.4" strokeDashoffset="10" strokeLinecap="round" />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <><FaPaperPlane /> Send Message</>
                )}
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}