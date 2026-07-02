import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiSun } from "react-icons/fi";
import Hireme from "./Hireme";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);

  const [openModal, setOpenModal] = useState(false);

useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);

  const handleClickOutside = () => {
    setOpenModal(false);
  };

  window.addEventListener("resize", handleResize);

  if (openModal) {
    window.addEventListener("click", handleClickOutside);
  }

  return () => {
    window.removeEventListener("resize", handleResize);
    window.removeEventListener("click", handleClickOutside);
  };
}, [openModal]);
  const navLinks = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ];

  const isMobile = width < 600;
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  return (
    <header className="fixed top-0 left-0 w-full h-15 z-50 bg-[#0A0F1E]/95 backdrop-blur-md border-b border-gray-800">


       <div className="max-w-7xl mx-auto h-full px-6 lg:px-10 flex items-center justify-between">


        {/* Logo */}

        <a
          href="#home"
          className="text-xl sm:text-2xl lg:text-4xl font-bold"
        >
          Bharath Vishal.DEV<span className="text-blue-500">.</span>
        </a>

        {/* Desktop Navigation */}

        {isDesktop && (

          <nav className="flex gap-10">

            {navLinks.map((item) => (

              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-yellow-200 transition"
              >
                {item}
              </a>

            ))}

          </nav>

        )}

        {/* Right Side */}

        <div className="flex items-center gap-5">

          {/* Theme */}

         
          {/* Hire Me */}

          {!isMobile && (

                                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenModal(true);
                  }}
                  className="px-6 py-3 rounded-xl bg-white text-black font-semibold items-center justify-end"
                >
                  HIRE ME
                </button>

          )}

          {/* Mobile Menu */}

          {isMobile && (

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-4xl"
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>

          )}

        </div>

      </div>

      {/* Mobile Menu */}

      {isMobile && menuOpen && (

        <div className="bg-[#111827] border-t border-gray-800">

          <div className="flex flex-col gap-6 p-6">

            {navLinks.map((item) => (

              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-lg text-gray-300 hover:text-white"
              >
                {item}
              </a>

            ))}

            <div className="flex gap-4">

              <button className="h-11 w-11 rounded-xl bg-[#1F2937] flex items-center justify-center">
                <FiSun className="text-yellow-400" />
              </button>

              <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenModal(true);
                    }}
                    className="px-6 py-3 rounded-xl bg-white text-black font-semibold"
                  >
                    HIRE ME
                  </button>

            </div>

          </div>

        </div>

      )}
    <Hireme isOpen={openModal} />
    </header>
  );
}

export default Navbar;