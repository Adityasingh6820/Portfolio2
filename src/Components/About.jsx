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
//     <section class="px-6 md:px-16 py-10">

//         <div class="text-center text-4xl   md:text-5xl font-bold">
//             <h1>About</h1>

//         </div>
//         <div  class = 'flex flex-row   ' >
//         <div class="px-20 ... py-18 ...  font-poppins   ">
//         <h1 class="font-normal md:font-bold ... text-4xl ">Hi, I  am Aditya singh suryavanshi</h1>
//          <p>A MERN Stack Developer passionate about building modern, responsive, and <br></br>scalable web applications using MongoDB, Express.js, React.js, and Node.js. </p>  
      
//         </div>
//       <div  class="ml-80 ... mt-16 ...">
//           <img src={Sahil} alt="" class=' w-72 h-72 rounded-full object-cover   ' />

//       </div>
//       </div>
               
               
//                <br></br>
               
               
               
               
               
               
//                 {/* box model */}
//       {/* <div>
//        <div class="grid grid-cols-3 gap-4">
//   <div class="..."><img src={htm} alt="" /></div>
//   <div class="..."><img src={css} alt="" /></div>
//   <div class="..."><img src={js} alt="" /></div>
//   <div class="col-span-2 ..."><img src={node} alt="" /></div>
//   <div class="..."><img src={express} alt="" /></div>

//   <div class="..."><img src={database} alt="" /></div>
//   <div class="col-span-2 ..."><img src="" alt="" /></div> 
// </div>

//       </div>
//         */}

//                   <h1 class="text-center text-4xl" >My skills </h1>





//         <div class="flex flex-row gap-4 ml-20 ... flex justify-around ... mt-6 ...   cursor-pointer ... transition duration-150 ease-in-out ... grid grid-cols-2 sm:grid-cols-3 gap-8 mt-12 place-items-center" >
//   <div class="basis-50 hover:bg-sky-700 ... hover:scale-110 hover:rotate-90  transition delay-150 duration-300 ease-in-out ..."><img src={htm} alt="" /></div>
//   <div class="basis-40 hover:scale-90 hover:rotate-360 ... transition delay-150 duration-300 ease-in-out ... "><img src={css} alt="" /></div>
//   <div class="basis-50 hover:skew-6 ..."><img src={js} alt="" /></div>
// </div>

//              <div class="flex flex-row gap-4 ml-20 ... flex justify-around ... mt-16 ...  grid grid-cols-2 sm:grid-cols-3 gap-8 mt-12 place-items-center ">
//   <div class="basis-50 hover:-translate-6 ... "><img src={node} alt="" /></div>
//   <div class="basis-40 hover: translate-y-2 ... hover:scale-110"><img src={express} alt="" /></div>
//   <div class="basis-60 hover:-translate-6 ... hover:scale-110"><img src={database} alt="" /></div>
// </div>
                                                     
    

//     </section>
//   )
// }

// export default About



import React from 'react'
import Sahil from '../img/Sahil.jpeg'
import htm from '../img/HTM.png'
import css from '../img/css.png'
import js from '../img/js.png'
import node from '../img/node.png'
import express from '../img/express.png'
import database from '../img/mongodb.png'

function About() {
  return (
    <section class="px-6 md:px-16 py-10">

      {/* Heading */}
      <div class="text-center text-3xl md:text-5xl font-bold">
        <h1>About</h1>
      </div>

      {/* About Section */}
      <div class="flex flex-col md:flex-row items-center justify-between gap-10 mt-12">

        {/* Text */}
        <div class="text-center md:text-left max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Hi, I am Aditya Singh Suryavanshi
          </h1>

          <p class="text-gray-600 text-lg leading-8">
            A MERN Stack Developer passionate about building modern,
            responsive, and scalable web applications using MongoDB,
            Express.js, React.js, and Node.js.
          </p>
        </div>

        {/* Image */}
        <div>
          <img
            src={Sahil}
            alt="Profile"
            className="w-60 h-60 md:w-80 md:h-80 rounded-full object-cover shadow-lg"
          />
        </div>
      </div>

      {/* Skills Heading */}
      <div class="text-center mt-20">
        <h1 class="text-3xl md:text-5xl font-bold">
          My Skills
        </h1>
      </div>

      {/* Skills Grid */}
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-10 place-items-center mt-16">

        <div class="hover:scale-110 transition duration-300 cursor-pointer">
          <img src={htm} alt="HTML" className="w-24 md:w-28" />
        </div>

        <div class="hover:scale-110 transition duration-300 cursor-pointer">
          <img src={css} alt="CSS" className="w-24 md:w-28" />
        </div>

        <div class="hover:scale-110 transition duration-300 cursor-pointer">
          <img src={js} alt="JavaScript" className="w-24 md:w-28" />
        </div>

        <div class="hover:scale-110 transition duration-300 cursor-pointer">
          <img src={node} alt="Node.js" className="w-24 md:w-28" />
        </div>

        <div class="hover:scale-110 transition duration-300 cursor-pointer">
          <img src={express} alt="Express" className="w-24 md:w-28" />
        </div>

        <div class="hover:scale-110 transition duration-300 cursor-pointer">
          <img src={database} alt="MongoDB" className="w-24 md:w-28" />
        </div>

      </div>

    </section>
  )
}

export default About















