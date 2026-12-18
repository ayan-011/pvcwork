import React from 'react'

const Navbar = () => {
  return (
 <div className="navbar rounded-full w-full lg:w-[70vw] h-[5.5vw]
      bg-white/[0.03] backdrop-blur-[4px] border border-white/20 shadow-md 
      px-10 flex items-center justify-between text-gray-500 ">

        <div className="content">
            <div className="navbar">Navbar</div>
        </div>

        <div className="details flex gap-20   ">

            <div className="options flex gap-10 ">
                <div className="Home">Home</div>
                <div className="Home">About</div>
                <div className="Home">Products</div>
                <div className="Home">Gallery</div>
                <div className="Home">Contact</div>
            </div>
            <div className="contact flex gap-10 ">
                 <div className="Home">P</div>
                  <div className="Home">W</div>
            </div>

        </div>
   
</div>
  )
}

export default Navbar