import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaUser,
  FaEnvelope,
  FaCommentDots,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

  emailjs.sendForm(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  form.current,
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
)
      .then(() => {
        alert("Message Sent Successfully ✅");
        form.current.reset();
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message ❌");
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0A0F1E] flex items-center justify-center px-6 py-24"
    >
      <div
        className="
          w-full
          max-w-3xl
          bg-[#163845]
          border
          border-[#285B6D]
          rounded-[35px]
          shadow-2xl
          p-8
          md:p-16
          flex
          flex-col
          items-center
          gap-5
        "
      >
        {/* Heading */}

        <h2 className="text-center text-5xl md:text-6xl font-bold text-cyan-400 mb-14">
          Contact Me
        </h2>

        {/* Form */}

        <form
          ref={form}
          onSubmit={sendEmail}
          className="flex flex-col items-center gap-8 w-full max-w-5xl"
        >
          {/* Name */}

          <div className="relative w-1/2">
            <FaUser
              className="
                absolute
                left-7
                top-1/2
                -translate-y-1/2
                text-cyan-400
                text-2xl
              "
            />

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="
                w-full
                h-20
                rounded-3xl
                bg-[#355765]
                text-white
                text-xl
                text-center
                placeholder:text-gray-300
                pl-20
                pr-6
                outline-none
                border
                border-transparent
                focus:border-cyan-400
                focus:ring-2
                focus:ring-cyan-400/20
                transition-all
              "
            />
          </div>

          {/* Email */}

          <div className="relative w-1/2">
            <FaEnvelope
              className="
                absolute
                left-7
                top-1/2
                -translate-y-1/2
                text-cyan-400
                text-2xl
              "
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="
                w-full
                h-20
                rounded-3xl
                bg-[#355765]
                text-white
                text-xl
                text-center
                placeholder:text-gray-300
                pl-20
                pr-6
                outline-none
                border
                border-transparent
                focus:border-cyan-400
                focus:ring-2
                focus:ring-cyan-400/20
                transition-all
              "
            />
          </div>

          {/* Message */}

          <div className="relative w-1/2">
            <FaCommentDots
              className="
                absolute
                left-7
                top-7
                text-cyan-400
                text-2xl
              "
            />

            <textarea
              rows="7"
              name="message"
              placeholder="Your Message"
              required
              className="
                w-full
                rounded-3xl
                bg-[#355765]
                text-white
                text-xl
                text-center
                placeholder:text-gray-300
                pl-20
                pr-6
                pt-6
                pb-6
                resize-none
                outline-none
                border
                border-transparent
                focus:border-cyan-400
                focus:ring-2
                focus:ring-cyan-400/20
                transition-all
              "
            />
          </div>

          {/* Button */}

          <button
            type="submit"
            disabled={loading}
            className="
              flex
              items-center
              gap-4
              bg-cyan-400
              hover:bg-cyan-300
              text-[#0A0F1E]
              text-2xl
              font-semibold
              px-10
              py-5
              rounded-full
              transition-all
              duration-300
              hover:scale-105
              shadow-lg
              disabled:opacity-60
            "
          >
            <FaPaperPlane />
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;