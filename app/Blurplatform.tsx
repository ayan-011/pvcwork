import React from 'react'
import Welcome from './pages/Welcome'
import OurProduct from './pages/OurProduct'

const Blurplatform = () => {
  return (
    <div className="relative w-full min-h-screen ">
        <div
                className="absolute inset-0 pointer-events-none
               backdrop-blur-[20px] bg-white/80 
               [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_20%)]"
            />
            <Welcome />
        <OurProduct />
    </div>
  )
}

export default Blurplatform