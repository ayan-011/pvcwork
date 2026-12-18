import React from 'react'

const Navbar = () => {
  return (
 <div className="navbar rounded-full w-full md:w-[70vw]  h-[17vw] sm:h-[9vw] md:h-[5.5vw]
      bg-white/[0.03] backdrop-blur-[4px] border border-white/20 shadow-md 
       px-[5vw] sm:px-[4vw] md:px-[3vw]  flex items-center justify-between text-gray-500 
        text-[4.4vw] sm:text-[3vw] md:text-[1.2vw] select-none">

        <div className="content">
            <div className="navbar font-semibold font-[Plus_Jakarta_Sans] italic">Ahaan</div>
        </div>

        <div className="details md:flex hidden gap-[6vw]   ">

            <div className="options flex gap-[2vw] items-center">
                <div className="Home">Home</div>
                <div className="Home">About</div>
                <div className="Home">Products</div>
                <div className="Home">Gallery</div>
                <div className="Home">Contact</div>
            </div>
            <div className="contact flex gap-[1.5vw] items-center">
                 <div className="Home">
                  <img src="/icons/contact.png" alt="" className='w-[2.2vw]' />
                 </div>
                  <div className="Home">
                     <img src="/icons/whatsapp.png" alt="" className='w-[2.2vw]' />
                  </div>
            </div>

        </div>

        {/* MOBILE MENU */}
        <div className="flex flex-col gap-1 md:hidden">
          <div className="h-[1px] w-[18px] bg-red-900"></div>
          <div className="h-[1px] w-[18px] bg-red-900"></div>
          <div className="h-[1px] w-[18px] bg-red-900"></div>
         
        </div>
   
</div>
  )
}

export default Navbar