import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Components/Navbar'
import About from './Components/About'
import { Route } from 'react-router-dom'
import { BrowserRouter,Routes,Router } from 'react-router-dom'
import Contact from './Components/Contact'
import Home from './Components/Home'
import Education from './Components/Education'


// function App() {
//   const [count, setCount] = useState(0)

//   return (


function App() {
  return (
    <>
             <BrowserRouter>
             
             {/* <Navbar></Navbar> */}
             <Navbar></Navbar>
             

            
           <Routes>
                {/* <Route path='/Navabar' element={<Navbar/>}/> */}

               <Route path='/about' element={<About />} />
               <Route path='/Contact' element={<Contact/>}/>
               <Route path='/Home' element={<Home/>}/>
               <Route path='/Education' element={<Education/>}/>
               


           </Routes>
             
             
             
             
             
             </BrowserRouter>
    
           

      {/* Navbar */}
      {/* <nav >
        <div  class="font-sans ...">
          MyPortfolio
        </div>

        <ul  class=" text-2xl ... flex justify-center ... gap-4 font-serif ... bg-sky-500/10 bg-sky-500 hover:bg-sky-700 ...">
          <li ><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Projects</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <button className="btn">Hire Me</button>
      </nav>

      {/* Hero Section */}
      {/* <section className="hero">
        <div className="hero-text">
          <h1>Hello, I'm Aditya</h1>
          <p>MERN Stack Developer</p>
        </div>

        <img src={heroImg} alt="Hero" className="hero-img" />
      </section> */} 

    </>
  )
}

       
     


export default App
