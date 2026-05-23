import React from "react";
import heroImg from "../img/Sahil.jpeg";

function Home() {
  return (
    <section class="min-h-screen bg-slate-950 text-white flex items-center px-6 md:px-16 py-10">
      
      <div class="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-14">

        {/* Left Content */}
        <div class="text-center md:text-left">

          <p class="text-yellow-400 text-lg mb-3">
            Hello, Welcome 👋
          </p>

          <h1 class="text-4xl md:text-6xl font-bold leading-tight">
            I’m <span className="text-sky-400">Aditya Singh</span>
          </h1>

          <h2 class="text-2xl md:text-4xl font-semibold mt-4 text-gray-300">
            MERN Stack Developer
          </h2>

          <p class="text-gray-400 mt-6 max-w-2xl leading-8 text-lg">
            I build responsive and modern web applications using
            MongoDB, Express.js, React.js, and Node.js.
            Passionate about clean UI, scalable backend systems,
            and user-friendly experiences.
          </p>

          {/* Buttons */}
          <div class="flex flex-col sm:flex-row gap-5 mt-8 justify-center md:justify-start">

            <button class="bg-sky-500 hover:bg-sky-600 px-7 py-3 rounded-xl text-lg font-semibold transition duration-300">
              Hire Me
            </button>

            <button class="border border-sky-400 hover:bg-sky-500 px-7 py-3 rounded-xl text-lg font-semibold transition duration-300">
              Download CV
            </button>

          </div>

          {/* Social Icons */}
          <div class="flex gap-6 mt-10 justify-center md:justify-start text-3xl">

            <a href="#" className="hover:text-sky-400 transition">
              <i class="fa-brands fa-github"></i>
            </a>

            <a href="#" className="hover:text-sky-400 transition">
              <i class="fa-brands fa-linkedin"></i>
            </a>

            <a href="#" className="hover:text-sky-400 transition">
              <i class="fa-brands fa-instagram"></i>
            </a>

          </div>

        </div>

        {/* Right Image */}
        <div class="flex justify-center">
          <img
            src={heroImg}
            alt="Hero"
            class="w-72 h-72 md:w-[420px] md:h-[420px] rounded-full object-cover border-4 border-sky-400 shadow-2xl"
          />
        </div>

      </div>

    </section>
  );
}

export default Home;