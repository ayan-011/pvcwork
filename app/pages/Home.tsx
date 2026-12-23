import React from 'react'
import Navbar from '../components/Navbar' 

const Home = () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center p-2">

  {/* Navbar */}
  <div className="navbar w-full flex justify-center relative z-50 ">
    <Navbar />
  </div>

  {/* Hero Section */}
  <div className="flex flex-col items-center justify-center text-center flex-1 md:gap-[1.5vw] gap-[5vw] px-0 md:px-4 select-none mt-[7vw] bg-red-">

    {/* Tagline */}
    <h1 className="text-[10vw] md:text-[7vw] lg:text-[6vw] sm:font-bold  font-extrabold tracking-tight text-gray-600 
    leading-[11vw] sm:leading-none font-[Plus_Jakarta_Sans]">
      <span className="text-[#3f84dc] italic">Elegance </span>
      
       in Wood,
      <br />
      Excellence in Panels.
    </h1>

    {/* Description */}
    <p className="text-gray-500 text-md lg:text-[1.2vw]  max-w-[80vw] md:max-w-[55vw] lg:max-w-[50vw] tracking-tight bg-red-">
     At Ahaan Woodwork & PVC Panel, we design and craft premium wood and PVC panel solutions that combine
      timeless beauty with modern functionality. From elegant wooden furniture to stylish wall
       panels and customized interiors, we bring precision, creativity, and durability to every project.
    </p>

    {/* Buttons */}
    <div className="flex gap-[1.5vw] mt-[3vw] ">
      <button className="px-[5vw] py-[3vw] sm:px-[4vw] sm:py-[1.5vw]  md:px-[3vw] md:py-[1vw]  rounded-full bg-[#3f84dc]
       text-white    text-[4vw] sm:text-[2vw] md:text-[1vw] cursor-pointer hover:bg-[#2882f7e7]  font-semibold">
        View Services
      </button>

      <button className="px-[5vw] py-[3vw] sm:px-[4vw] sm:py-[1.5vw]  md:px-[3vw] md:py-[1vw]  rounded-full border border-gray-500
       text-gray-500 font-semibold text-[4vw] sm:text-[2vw] md:text-[1vw] cursor-pointer">
        Know More
      </button> 
    </div>

  </div>

</div>
  )
}

export default Home