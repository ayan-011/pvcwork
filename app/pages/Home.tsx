import React from 'react'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center p-2">

  {/* Navbar */}
  <div className="navbar w-full flex justify-center relative z-20 ">
    <Navbar />
  </div>

  {/* Hero Section */}
  <div className="flex flex-col items-center justify-center text-center flex-1 gap-6 px-4">

    {/* Tagline */}
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-500">
      Elegance in <span className="text-[#3f84dc]">Wood,</span>
      <br />
      Excellence in Panels.
    </h1>

    {/* Description */}
    <p className="text-gray-400 text-sm md:text-lg max-w-2xl">
     At Ahaan Woodwork & PVC Panel, we design and craft premium wood and PVC panel solutions that combine
      timeless beauty with modern functionality. From elegant wooden furniture to stylish wall
       panels and customized interiors, we bring precision, creativity, and durability to every project.
    </p>

    {/* Buttons */}
    <div className="flex gap-4 mt-4">
      <button className="px-7 py-3 rounded-full bg-[#3f84dc] text-white font-medium">
        Get Started
      </button>

      <button className="px-7 py-3 rounded-full border border-gray-500 text-gray-500 font-medium">
        Explore More
      </button>
    </div>

  </div>

</div>
  )
}

export default Home