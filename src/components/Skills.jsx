import { useState } from "react";
import { skillsData } from "../data/skillsData";

function Skills() {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const categories = Object.keys(skillsData);

  return (
   <section
  id="skills"
  className="
    min-h-screen
    bg-[#0A0F1E]
    text-white
    flex
    items-center
    justify-center
    px-12
    py-24
  "
>
  

  
      {/* Outer Container */}
     <div
  className="
    max-w-6xl w-full
    h-120
    mx-auto
    border
    border-[#1E3A47]
    rounded-3xl
    bg-[#0E2B35]
    px-10
    py-10
    lg:px-12
    lg:py-12
  "
>
  
        <div className="grid lg:grid-cols-[2fr_1fr]  gap-15 m-4 ">

          {/* LEFT */}

          <div className="flex flex-col ">

  <h2 className="text-4xl font-bold text-center ">
    {activeCategory} Skills
  </h2>

  {/* Space between heading and cards */}
  <div className="h-10"></div>

  <div className="grid grid-cols-2 gap-10">

    {skillsData[activeCategory].map((skill) => (

                <div
                  key={skill.name}
                  className="
                    h-20 
                    bg-[#1A4C5D]
                    rounded-xl
                    flex
                    flex-col
                    justify-center
                    items-center
                    shadow-lg
                    border
                    border-[#285B6D]
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                    hover:border-cyan-400
                    hover:shadow-cyan-500/20
                    
                    
                  "
                >

                  <div className="text-xl mb-4">
                    {skill.icon}
                  </div>

                  <h3 className="text-2xl font-medium">
                    {skill.name}
                  </h3>

                </div>

              ))}

            </div>

          </div>

          {/* RIGHT */}

          {/* RIGHT */}

<div className="flex flex-col">

  <h2 className="text-4xl font-bold text-center">
    Choose Category
  </h2>

  {/* Space between heading and buttons */}
  <div className="h-10"></div>

  <div className="flex flex-col gap-10">

    {categories.map((category) => (

      <button
        key={category}
        onClick={() => setActiveCategory(category)}
        className={`
          py-4
          rounded-xl
          text-lg
          font-semibold
          transition-all
          duration-300

          ${
            activeCategory === category
              ? "bg-cyan-400 text-white shadow-lg"
              : "bg-[#165367] hover:bg-[#1C667D] text-gray-200"
          }
        `}
      >
        {category}
      </button>

    ))}

  </div>

</div>

        </div>
      </div>
    </section>
  );
}

export default Skills;