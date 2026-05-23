import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <section class='text-center '>
         {/* about */}
        <div  class='text-red-500 text-4xl'>
            <h1>Portfolio</h1>
        </div>  
    {/* Navbar   */}
     <ul class="flex flex-col md:flex-row  text-center  text-2xl ... flex justify-center ... gap-4 font-serif ... bg-sky-500/10 bg-sky-500 hover:bg-sky-700 ...  ">
        <li><Link to='Home'>Home</Link></li>
        <li><Link to='About'>About</Link></li>
        <li><Link to='Contact'>Contact</Link></li>
        <li><Link to= 'Education'>Education</Link></li>
        
     </ul>
     {/* <button class='text-2xl'>Hire me</button> */}


     </section>
   )
 }

 export default Navbar



// import React from 'react'
// import Sahil from '../img/Sahil.jpeg'
// import htm from '../img/HTM.png'
// import css from '../img/css.png'
// import js from '../img/js.png'
// import node from '../img/node.png'
// import express from '../img/express.png'
// import database from '../img/mongodb.png'

// function About() {
//   return (
//     <section className="min-h-screen bg-gray-100 py-10">

//       {/* Heading */}
//       <div className="text-center text-5xl font-bold text-indigo-600 mb-16">
//         <h1>About Me</h1>
//       </div>

//       {/* About Section */}
//       <div className="flex flex-col md:flex-row items-center justify-around px-10">

//         {/* Text */}
//         <div className="font-poppins">
//           <h1 className="text-4xl font-bold mb-5">
//             Hi, I am Aditya Singh Suryavanshi
//           </h1>

//           <p className="text-lg text-gray-700 leading-8">
//             A MERN Stack Developer passionate about building modern,
//             responsive, and scalable web applications using MongoDB,
//             Express.js, React.js, and Node.js.
//           </p>
//         </div>

//         {/* Profile Image */}
//         <div className="mt-10 md:mt-0">
//           <img
//             src={Sahil}
//             alt=""
//             className="
//               w-72 h-72 rounded-full object-cover
//               shadow-2xl
//               transition-all duration-700
//               hover:scale-110
//               hover:rotate-3
//               hover:shadow-indigo-500/50
//               cursor-pointer
//             "
//           />
//         </div>
//       </div>

//       {/* Skills Heading */}
//       <div className="text-center mt-24">
//         <h1 className="text-4xl font-bold text-indigo-600">
//           My Skills
//         </h1>
//       </div>

//       {/* Skills Row 1 */}
//       <div className="flex flex-wrap justify-center gap-16 mt-16">

//         <img
//           src={htm}
//           alt=""
//           className="
//             w-28
//             transition-all duration-500
//             hover:scale-125
//             hover:-translate-y-4
//             hover:drop-shadow-2xl
//             cursor-pointer
//           "
//         />

//         <img
//           src={css}
//           alt=""
//           className="
//             w-28
//             transition-all duration-500
//             hover:scale-125
//             hover:-translate-y-4
//             hover:rotate-6
//             cursor-pointer
//           "
//         />

//         <img
//           src={js}
//           alt=""
//           className="
//             w-28
//             transition-all duration-500
//             hover:scale-125
//             hover:-translate-y-4
//             hover:shadow-yellow-400
//             cursor-pointer
//           "
//         />
//       </div>

//       {/* Skills Row 2 */}
//       <div className="flex flex-wrap justify-center gap-16 mt-20">

//         <img
//           src={node}
//           alt=""
//           className="
//             w-28
//             transition-all duration-500
//             hover:scale-125
//             hover:-translate-y-4
//             cursor-pointer
//           "
//         />

//         <img
//           src={express}
//           alt=""
//           className="
//             w-28
//             transition-all duration-500
//             hover:scale-125
//             hover:rotate-6
//             cursor-pointer
//           "
//         />

//         <img
//           src={database}
//           alt=""
//           className="
//             w-28
//             transition-all duration-500
//             hover:scale-125
//             hover:-translate-y-4
//             cursor-pointer
//           "
//         />
//       </div>

//     </section>
//   )
// }

// export default About