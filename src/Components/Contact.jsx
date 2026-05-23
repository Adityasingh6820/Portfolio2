// import React from 'react'


// function Contact() {
//   return (
    
//     <section class="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
//       <div class="p-10 ... px-140 ">

//       <div class="box-content   p-4  ...">
//                 <h1>Contact me rajeshsingh21974@gmaill.com</h1>
//       <div class="flex flex-col md:flex-row items-center justify-between gap-10 mt-12">
      
//           <form action="">
//             {/* <label htmlFor="">Name</label><br /> */}
//             <label htmlFor="username" className="block text-sm/6 font-medium text-gray-900">
//                 Username
//               </label>
            
//              <div class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
//               {/* <div class="shrink-0 text-base text-gray-500 select-none sm:text-sm/6">workcation.com/</div> */}
//               <input id="username" type="text" name="username" placeholder="janesmith" class="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6" />
//             </div>
//           </form>
//       </div>
                   
//       <div>
//         <form action="">
//           {/* <label htmlFor="">Email</label><br /> */}
//           <div className="sm:col-span-4">

//               <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
//                 Email address
//               </label>
//               <div className="mt-2">
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   placeholder='abc123@gmail.com'
//                   className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
//                 />
//               </div>
//             </div>

//           {/* <input type="email" /> */}
            
//         </form>
//       </div>
//       <div>
//         <form action="">
//           {/* <label htmlFor="">Message</label><br />
//           <input type="text" /> */}
//           <div className="col-span-full">
//               <label htmlFor="about" className="block text-sm/6 font-medium text-gray-900">
//                 Message
//               </label>
//               <div className="mt-2">
//                 <textarea
//                   id="about"
//                   name="about"
//                   rows={3}
//                   className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
//                   defaultValue={''}
//                 />
//               </div>
//               <p className="mt-3 text-sm/6 text-gray-600">Write a few sentences about yourself.</p>
//             </div>
//         </form>
//       </div>

      
//       <div class="mt-6 flex items-center justify-end gap-x-6">
//     <button type="button" class="text-sm/6 font-semibold text-gray-900">Cancel</button>
//     <button type="submit" class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer ...">Send</button>
//   </div>
       
//       </div>

    
//       </div>

//     </section>
//   )
// }

// export default Contact













import React from "react";

function Contact() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-cyan-100 to-sky-200 flex items-center justify-center px-4 py-10">
      
      {/* Main Container */}
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-3xl p-6 md:p-10">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-sky-800 mb-3">
            Contact Me
          </h1>

          <p className="text-gray-600 text-sm md:text-base break-all">
            rajeshsingh21974@gmail.com
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">

          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Username
            </label>

            <input
              id="username"
              type="text"
              name="username"
              placeholder="Enter your username"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="abc123@gmail.com"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Write your message..."
              className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
            ></textarea>

            <p className="mt-2 text-sm text-gray-500">
              Write a few sentences about your project or query.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">

            <button
              type="button"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-400 text-gray-700 font-semibold hover:bg-gray-100 transition duration-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-800 transition duration-300 shadow-lg"
            >
              Send Message
            </button>

          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;