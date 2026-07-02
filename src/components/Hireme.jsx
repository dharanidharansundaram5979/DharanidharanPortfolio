import {
  FaEnvelope,
  FaPhoneAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

function Hireme({ isOpen }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">

      {/* Popup */}

           <div
              className="
                absolute
                top-24
                right-8
                w-[360px]
                rounded-[24px]
                bg-[#1C1C21]
                border
                border-[#2C2C33]
                shadow-[0_30px_80px_rgba(0,0,0,.45)]
                p-6
                pointer-events-auto 
              "
            >

        {/* Heading */}

                            <h2 className="text-[18px] font-bold text-white leading-tight">
                  Let's create something epic!
                </h2>

                <p className="mt-2 text-[15px] text-gray-400">
                  Reach out directly through any channel.
                </p>

                <div className="h-px bg-[#2B2B31] mt-6 mb-5" />

        {/* Email */}

        <a
          href="mailto:vishalbharath566@gmail.com"
          className="
            flex
            items-center
            justify-between
            bg-[#242429]
            border
            border-[#303036]
            rounded-[18px]
                        px-4
                        py-3.5
            hover:border-pink-500
            transition-all
            duration-300 
          "
        >
          <div className="flex items-center gap-4">

            <div className="h-12 w-12 rounded-xl bg-pink-500/15 flex items-center justify-center">

              <FaEnvelope className="text-pink-500 text-xl" />

            </div>

            <div className="min-w-0">

              <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                EMAIL ME
              </p>

              <p className="text-[12px] text-white font-semibold truncate max-w-[170px]">
                vishalbharath566@gmail.com
              </p>

            </div>

          </div>

          <FaExternalLinkAlt className="text-gray-400 text-sm" />

        </a>

        {/* Phone */}

        <a
          href="https://wa.me/919345400025"
          target="_blank"
          rel="noopener noreferrer"
          className="
             mt-3
            flex
            items-center
            justify-between
            bg-[#242429]
            border
            border-[#303036]
                                
                    rounded-[18px]
                    px-4
                    py-3.5
            hover:border-green-500
            transition-all
            duration-300
          "
        >
          <div className="flex items-center gap-3">

            <div className="h-11 w-11 rounded-xl bg-green-500/15 flex items-center justify-center">

              <FaPhoneAlt className="text-green-500 text-xl" />

            </div>

            <div>

              <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                CALL / WA
              </p>

              <p className="text-[12px] text-white font-semibold">
                +91 9345400025
              </p>

            </div>

          </div>

          <FaExternalLinkAlt className="text-gray-400 text-sm" />

        </a>

             </div>

    </div>
  );
}

export default Hireme;