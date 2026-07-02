import { useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { projectsData } from "../data/projectsData";

function Projects() {
  const [currentProject, setCurrentProject] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);

  const project = projectsData[currentProject];

  const nextProject = () => {
    setCurrentProject((prev) =>
      prev === projectsData.length - 1 ? 0 : prev + 1
    );
    setCurrentImage(0);
  };

  const prevProject = () => {
    setCurrentProject((prev) =>
      prev === 0 ? projectsData.length - 1 : prev - 1
    );
    setCurrentImage(0);
  };

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0A0F1E] text-white flex items-center justify-center px-8 py-24 relative"
    >
      <div className="max-w-7xl w-full relative">
        {/* Heading */}
        <h2 className="text-6xl font-bold text-center text-cyan-400 mb-16">
          My Projects
        </h2>

        {/* Main Card */}
        <div className="relative rounded-3xl border border-cyan-900 bg-[#0E2B35] p-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT SIDE */}
            <div>
              <h3 className="text-4xl font-bold text-cyan-300">
                {project.title}
              </h3>
              <p className="italic text-gray-400 mt-2">
                {project.subtitle}
              </p>
              <p className="text-gray-300 leading-9 mt-8 text-lg">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-8">
                <h4 className="text-cyan-300 font-semibold text-2xl mb-4">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-[#245266] text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deployment */}
              <div className="mt-8">
                <h4 className="text-cyan-300 font-semibold text-2xl mb-2">
                  Deployed On
                </h4>
                <p className="text-gray-300">{project.deployed}</p>
              </div>

              {/* Status */}
              <div className="mt-8">
                <h4 className="text-cyan-300 font-semibold text-2xl mb-2">
                  Status
                </h4>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    project.status === "Completed"
                      ? "bg-green-600"
                      : "bg-yellow-500 text-black"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Challenges */}
              <div className="mt-8">
                <h4 className="text-cyan-300 font-semibold text-2xl mb-2">
                  Challenges Faced
                </h4>
                <p className="text-gray-300 leading-8">
                  {project.challenges}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-5 mt-10">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-3 px-6 py-3 rounded-xl
                    bg-[#163743] hover:bg-[#1E5166] transition
                  "
                >
                  <FaGithub />
                  GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-3 px-6 py-3 rounded-xl
                    bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition
                  "
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>
              </div>
            </div>

            {/* RIGHT SIDE – Image */}
            <div className="relative">
              {/* Browser Frame */}
              <div className="rounded-2xl overflow-hidden border border-cyan-800 bg-[#102B35]">
                {/* Browser Header */}
                <div className="flex items-center gap-2 px-5 py-3 border-b border-cyan-900">
                  
                </div>
                {/* Screenshot */}
                <img
                  src={project.images[currentImage]}
                  alt={project.title}
                  className="w-full h-[300px] object-cover"
                />
              </div>

              {/* Image Navigation Arrows (inside the image container) */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#163743] hover:bg-cyan-500 transition flex items-center justify-center"
                  >
                    <FaChevronLeft className="mx-auto" size={18} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#163743] hover:bg-cyan-500 transition flex items-center justify-center"
                  >
                    <FaChevronRight className="mx-auto" size={18} />
                  </button>
                </>
              )}
            </div>
          </div>

          
        </div>

        {/* ---- PROJECT NAVIGATION ARROWS (OUTSIDE THE CARD) ---- */}
        <button
          onClick={prevProject}
          className="
            absolute left-0 top-1/2 -translate-y-1/2
            -ml-6 lg:-ml-12
            w-14 h-14 rounded-full
            bg-[#103848] hover:bg-cyan-500 transition
            flex items-center justify-center
            shadow-lg shadow-cyan-900/30
            z-10
          "
        >
          <FaChevronLeft size={28} />
        </button>

        <button
          onClick={nextProject}
          className="
            absolute right-0 top-1/2 -translate-y-1/2
            -mr-6 lg:-mr-12
            w-14 h-14 rounded-full
            bg-[#103848] hover:bg-cyan-500 transition
            flex items-center justify-center
            shadow-lg shadow-cyan-900/30
            z-10
          "
        >
          <FaChevronRight size={28} />
        </button>
      </div>
    </section>
  );
}

export default Projects;