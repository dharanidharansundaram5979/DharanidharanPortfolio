import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaChevronUp,
} from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior:"instant",
    });
  };

  return (
    <footer className="bg-[#163845] border-t border-cyan-900 text-white relative">

      <div className="h-50 mx-auto px-8 py-14">

        <div className="grid md:grid-cols-3 gap-16">

          {/* Left */}

          <div>

            <h2 className="inline-block bg-cyan-300 px-3 py-1 text-3xl font-bold  ">
              Bharath's Portfolio
            </h2>

            <p className="mt-8 text-gray-300 leading-8 text-lg">
              Passionate Full Stack Developer building scalable web
              applications using Java, Spring Boot, React and modern web
              technologies.
            </p>

            <div className="flex gap-3 mt-8 text-gray-300">

              <a
                href="https://www.linkedin.com/in/bharath-vishal/"
                target="_blank"
                rel="noreferrer"
                className="text-3xl hover:text-cyan-400 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.instagram.com/vishalbharath_68/"
                target="_blank"
                rel="noreferrer"
                className="text-3xl hover:text-cyan-400 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://github.com/Nbharathvishal"
                target="_blank"
                rel="noreferrer"
                className="text-3xl hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

            </div>

          </div>

          {/* Links */}

          <div>

            <h3 className="text-4xl font-bold text-cyan-400 mb-8">
              Links
            </h3>

            <div className="grid grid-cols-2 gap-y-5 text-lg">

              <a href="#home" className="hover:text-cyan-400 transition">
                Home
              </a>

              <a href="#about" className="hover:text-cyan-400 transition">
                About
              </a>

              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>

              <a href="#skills" className="hover:text-cyan-400 transition">
                Skills
              </a>

              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-4xl font-bold text-cyan-400 mb-8">
              Contact
            </h3>

            <div className="space-y-6 text-lg text-gray-300">

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400" />
                Sathyamangalam, Tamil Nadu
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400" />
               vishalbharath566@gmail.com
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-cyan-400" />
                +91 9345400025
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-cyan-900 py-6 text-center text-xl font-semibold text-gray-300">

        © {new Date().getFullYear()} Bharath Vishal. All Rights Reserved.

      </div>

      {/* Scroll Top */}

      <button
        onClick={scrollToTop}
        className="
          absolute
          right-8
          bottom-6
          w-14
          h-14
          rounded-xl
          bg-[#294b58]
          hover:bg-cyan-500
          transition
          flex
          items-center
          justify-center
          shadow-xl
        "
      >
        <FaChevronUp className="text-2xl" />
      </button>

    </footer>
  );
}

export default Footer;