import React from 'react'
import Welcome from './pages/Welcome'
import OurProduct from './pages/OurProduct'
import Gallery from './pages/Gallery'

const Blurplatform = () => {
  return (
    <div className="relative w-full min-h-screen ">
<div
  className="absolute inset-0 z-10 pointer-events-none
    bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_0%,rgba(255,255,255,0.97)_2%,rgba(255,255,255,0.97)_100%)]"
/>
            <Welcome />
        <OurProduct />
        <Gallery />
        <div className="min-h-screen w-full flex items-center justify-center text-2xl text-black relative z-50">
             comming soon...
        </div>
    </div>
  )
}

export default Blurplatform