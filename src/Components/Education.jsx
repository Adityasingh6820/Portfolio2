// import React from 'react'
// import { FaGraduationCap } from "react-icons/fa";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";



// function Education() {
//   return (
//     <section class="  min-h-screen  p-10 bg-cyan-50  font-mono ...">
//       <div>
//       <div class=' box-border size-110 border-1 p-4 ...   mx-148 ... my-8 ... rounded-xl ...  '>
//       <div class="text-center font-mono text-3xl" >
//         <h1>My Academics</h1>
//          <FaGraduationCap  />

        

//       </div>

//       <div class="text-3xl">
//         <h1>High School Certificate - 70.8%</h1>
//       <button class="bg-sky-500 hover:bg-sky-700 ... rounded-xl ... w-35">  <a href="/src/Components/10th.pdf " >Download</a> </button>
//       </div>

//       <div>
//         <h1>Higher secondry-68.20% </h1>

//       <button  class="bg-sky-500 hover:bg-sky-700 ... rounded-xl ... w-25"><a href="/src/Components/12th.pdf">Download</a></button>  
//       </div>

//       <div>
//         <h1>Specialization</h1>
//         <p>B.tech in computer science </p>
//         <p>81.3%</p>
//         <button  class="bg-sky-500 hover:bg-sky-700 ... rounded-xl ... w-25"><a href="/src/Components/Graduation.pdf">Download</a></button>  

//       </div>
//       <div>
//         <h1>RESUME</h1>
//         <button class="bg-sky-500 hover:bg-sky-700 ... rounded-xl ... w-25"><a href="/src/Components/resume.pdf">Download resume</a></button>
//       </div>
//       </div>
//       </div>


      
      

        
        
//     </section>
//   )
// }

// export default Education






import React from "react";
import { FaGraduationCap, FaDownload } from "react-icons/fa";

function Education() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-cyan-100 to-sky-200 py-16 px-5 font-mono">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-4">
          <FaGraduationCap className="text-5xl text-sky-700" />
          <h1 className="text-5xl font-bold text-sky-900">
            My Academics
          </h1>
        </div>

        <p className="text-gray-700 text-lg">
          Educational qualifications and certificates
        </p>
      </div>

      {/* Main Card */}
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl p-8 md:p-12">

        {/* High School */}
        <div className="bg-cyan-50 p-6 rounded-2xl shadow-md mb-6 hover:scale-105 transition duration-300">
          <h1 className="text-2xl font-bold text-sky-800 mb-2">
            High School Certificate
          </h1>

          <p className="text-lg text-gray-700 mb-4">
            Percentage: <span className="font-bold">70.8%</span>
          </p>

          <a
            href="/10th.pdf"
            download
            className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-800 text-white px-5 py-2 rounded-xl transition duration-300"
          >
            <FaDownload />
            Download
          </a>
        </div>

        {/* Higher Secondary */}
        <div className="bg-cyan-50 p-6 rounded-2xl shadow-md mb-6 hover:scale-105 transition duration-300">
          <h1 className="text-2xl font-bold text-sky-800 mb-2">
            Higher Secondary
          </h1>

          <p className="text-lg text-gray-700 mb-4">
            Percentage: <span className="font-bold">68.20%</span>
          </p>

          <a
            href="/12th.pdf"
            download
            className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-800 text-white px-5 py-2 rounded-xl transition duration-300"
          >
            <FaDownload />
            Download
          </a>
        </div>

        {/* Graduation */}
        <div className="bg-cyan-50 p-6 rounded-2xl shadow-md mb-6 hover:scale-105 transition duration-300">
          <h1 className="text-2xl font-bold text-sky-800 mb-2">
            B.Tech in Computer Science
          </h1>

          <p className="text-lg text-gray-700">
            Specialization: Computer Science
          </p>

          <p className="text-lg text-gray-700 mb-4">
            CGPA / Percentage: <span className="font-bold">81.3%</span>
          </p>

          <a
            href="/Graduation.pdf"
            download
            className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-800 text-white px-5 py-2 rounded-xl transition duration-300"
          >
            <FaDownload />
            Download
          </a>
        </div>

        {/* Resume */}
        <div className="bg-sky-700 text-white p-6 rounded-2xl shadow-md text-center hover:scale-105 transition duration-300">
          <h1 className="text-3xl font-bold mb-4">
            Resume
          </h1>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 bg-white text-sky-700 hover:bg-gray-200 px-6 py-3 rounded-xl font-bold transition duration-300"
          >
            <FaDownload />
            Download Resume
          </a>
        </div>

      </div>
    </section>
  );
}

export default Education;