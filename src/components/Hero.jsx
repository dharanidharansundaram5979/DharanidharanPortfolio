import profile from "../assets/images/profile.jpg";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

function Hero() {
  return (
        <section
      id="home"
      className="min-h-72 bg-[#0A0F1E] text-white pt-0"
    >
     <div className="max-w-[2000px] mx-auto h-screen px-8 lg:px-16 flex items-center">

       <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-5 w-full">

          
          {/* LEFT CONTENT */}
          

        <div className="w-full lg:w-[42%] text-center lg:text-left lg:pl-24">

            {/* Available Badge - Desktop Only */}

            <div className="hidden lg:inline-flex items-center gap-3 border border-gray-700 rounded-full px-5 py-3 mb-8 lg:text-left ">

              <span className="w-3 h-3 rounded-full bg-green-500"></span>

              <span className="text-sm tracking-widest text-gray-300">
                AVAILABLE FOR OPPORTUNITIES
              </span>

            </div>

            {/* Small Heading */}

            <p className="uppercase tracking-[6px] text-yellow-500 text-sm lg:text-base">
              FULL STACK DEVELOPER
            </p>

            {/* Heading */}

                          <h1
                className="
                  mt-6
                  text-4xl
                  min-[500px]:text-5xl
                  md:text-6xl
                  lg:text-7xl
                  font-bold
                  leading-tight
                "
              >

              Hi, I'm

              <br />

              <span className="text-cyan-400 ">
                Bharath Vishal
              </span>

            </h1>

            {/* Description */}

           <div className=" lg:mt-6">

  <p
    className="
      text-gray-400
      text-base
      md:text-lg
      leading-8
      max-w-[900px]
      mx-auto
      text-center
      lg:text-left
      lg:mx-0
    "
  >
    Passionate Full Stack Developer focused on clean architecture and modern web technologies.
  </p>

 <div className="flex justify-center lg:justify-start gap-12 mt-14 text-3xl">

    <a href="https://www.linkedin.com/in/bharath-vishal/" target="_blank" rel="noopener noreferrer">
      <FaLinkedin className="hover:text-blue-500 transition duration-300" />
    </a>

    <a href="https://github.com/Nbharathvishal" target="_blank" rel="noopener noreferrer">
      <FaGithub className="hover:text-white transition duration-300" />
    </a>

    <a href="https://www.instagram.com/vishalbharath_68/" target="_blank" rel="noopener noreferrer">
      <FaInstagram className="hover:text-pink-500 transition duration-300" />
    </a>

  </div>

</div>

           

            

          </div>

         
          {/* RIGHT IMAGE */}
        

        <div className="w-full lg:w-[45%] flex justify-center">

                        <div
              className="
                relative
                w-[220px]
                min-[500px]:w-[260px]
                md:w-[300px]
                lg:w-[420px]
              "
            >

              {/* Glow - Desktop Only */}

              <div className="hidden lg:block absolute -z-10 inset-0 bg-blue-500/20 rounded-full blur-[120px]"></div>

              {/* Image */}

              <img
                src={profile}
                alt="Bharath Vishal"
                className="w-full h-auto rounded-3xl object-contain shadow-2xl"
              />

              {/* Floating Badge - Desktop Only */}

              <div className="hidden lg:flex absolute bottom-5 left-[-40px] bg-[#161B22] px-6 py-3 rounded-2xl items-center gap-3 border border-gray-700">

                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>

                <span className="font-semibold">
                  OPEN TO WORK
                </span>

              </div>

            </div>

</div>

        </div>

      </div>
    </section>
  );
}

export default Hero;