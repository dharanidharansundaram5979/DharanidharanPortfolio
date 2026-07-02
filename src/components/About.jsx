function About() {
  return (
    <section
  id="about"
  className="min-h-screen bg-[#0A0F1E] text-white flex items-center justify-center"
>
  <div className="max-w-4xl w-full px-8">

    {/* Heading */}
    <div className=" mb-16">
      <h2 className="text-6xl font-bold">
        About Me
      </h2>

      <div className="w-67 h-1 bg-blue-500 rounded-full mx-auto mt-4"></div>
    </div>

    {/* Paragraph 1 */}
    <p className="text-center text-xl leading-[2.2] text-gray-300">
      I am a passionate and curious developer who enjoys building practical,
      user-focused digital experiences. I love solving problems through
      clean, efficient code and continuously exploring new technologies
      to improve my skills.
    </p>

    {/* Paragraph 2 */}
    <p className="mt-10 text-center text-xl leading-[2.2] text-gray-300">
      Whether I'm developing web applications, working on backend systems,
      or learning modern frameworks, I approach every project with
      dedication, creativity, and a growth mindset. I enjoy collaborating
      with others, taking on new challenges, and turning ideas into
      meaningful software solutions that create real value.
    </p>

    {/* Quote */}
  <div className="flex flex-col items-center mt-14 gap-10">

  <p className="italic text-gray-400 text-xl">
    "Transforming ideas into digital reality."
  </p>

  <a
    href="/Bharath_Vishal_CV.pdf"
    download
    className="px-10 py-4 rounded text-cyan-400 hover:bg-blue-200 transition text-4xl"
  >
    Download CV
  </a>

</div>
  </div>
</section>
  );
}

export default About;