"use client"
import React from 'react'

import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const Welcome = () => {
   const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);

    const toggleVideo = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
        video.play();
        setIsPlaying(true);
    } else {
        video.pause();
        setIsPlaying(false);
    }
};

// video transition
const sectionRef = useRef(null);
const { scrollYProgress } = useScroll({
  target: sectionRef,
  offset: ["start end", "start 60%"], // finishes much sooner
});
const smoothProgress = useSpring(scrollYProgress, {
  stiffness: 300,
  damping: 40,
  restDelta: 0.001,
});

const width = useTransform(scrollYProgress, [0, 1], ["80%", "100%"]);
// video transition

    return (
        <div className="relative w-full min-h-screen">
            {/* <div
                className="absolute inset-0 pointer-events-none
               backdrop-blur-[20px] bg-white/80
               [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_20%)]"
            /> */}
            <div className="relative z-10 min-h-screen flex flex-col gap-[14vw] md:gap-[4vw] items-center justify-center sm:px-6 px-0 py-20  bg-red- ">
                <div className=" text-center flex flex-col gap-[4vw] bg-red- justify-center items-center md:mt-32 -mt-10">
                    <h2 className="text-[7vw] sm:text-3xl  md:text-[3.4vw] font-bold tracking-tight text-gray-600 
                       px-6 sm:px-0 select-none ">
                        Welcome to Ahaan Woodwork &amp; PVC Panel
                    </h2>

                    <div className="max-w-4xl sm:max-w-[78vw] md:max-w-[65vw] lg:max-w-[62vw]  flex flex-col gap-5 text-md sm:text-[2.4vw] md:text-[1.7vw] lg:text-[1.4vw] lg:[2vw] tracking-tighter sm:tracking-tight text-gray-500 px-3 sm:px-0 bg- ">
                        <p className="leading-relaxed">
                            At Ahaan Woodwork &amp; PVC Panel, we take pride in delivering high-quality wood and PVC
                            panel solutions tailored to your space and style. With years of expertise in custom
                            woodwork, interior paneling, and decorative installations, we craft each piece with
                            precision, durability, and aesthetic appeal.
                        </p>

                        <p className="leading-relaxed">
                            From elegant wooden furniture and decorative PVC panels to custom wardrobes and modular
                            fittings, we turn your ideas into beautifully crafted reality. Whether you’re looking for
                            expert installation, reliable maintenance, or bespoke interior solutions, we deliver
                            results that blend style, function, and durability.
                        </p>

                        <p className="leading-relaxed">
                            At Ahaan Woodwork &amp; PVC Panel, we don’t just build furniture and interiors <br /> we craft
                            lasting impressions with quality you can trust.
                        </p>
                    </div>

                </div>

                {/* video */}
                <div ref={sectionRef} className="w-full">
  <motion.div
    style={{ width }}
    className="video relative mx-auto h-[70vw] sm:h-[60vw] md:h-[45vw] md:rounded-[2vw] overflow-hidden"
  >
    <video
      ref={videoRef}
      src="/video.mp4"
      muted
      autoPlay
      loop
      playsInline
      className="w-full h-full object-cover"
    />

    <button
      onClick={toggleVideo}
      className="absolute bottom-[3vw] right-[3vw] z-10 w-9 h-9 sm:w-[3vw] sm:h-[3vw] rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/40 transition"
    >
      {isPlaying ? (
        <Pause className="w-4 h-4 sm:w-[1.5vw] sm:h-[1.5vw]" />
      ) : (
        <Play className="w-4 h-4 sm:w-[1.5vw] sm:h-[1.5vw]" />
      )}
    </button>
  </motion.div>
</div>
                {/* Video  */}


                {/* Rating Section */}
                <div className="rating w-full flex flex-row items-center justify-between
                        gap-6 md:gap-0 px-[1.5vw] sm:px-[1vw] md:px-[2vw] py-[3vw] md:rounded-[2vw] bg-gray-500 text-white">

                    {/* Brand Stats */}
                    <div className="brands w-full md:w-auto flex justify- items-start divide-x divide-white/20">

                        <div className="flex flex-col px-[4vw] md:px-[3vw] bg-red-">
                            <h2 className="text-[8vw] sm:text-[5vw] md:text-[3.5vw] font-bold tracking-tight">
                                150+
                            </h2>
                            <p className="text-[2.5vw] sm:text-[1.4vw] md:text-[1vw] text-white/60 mt-2 tracking-tight">
                                Trusted Brands
                            </p>
                        </div>

                        <div className="flex flex-col px-[2vw] md:px-[3vw]">
                            <h2 className="text-[8vw] sm:text-[5vw] md:text-[3.5vw] font-bold tracking-tight">
                                500+
                            </h2>
                            <p className="text-[2.5vw] bg-red- sm:text-[1.4vw] md:text-[1vw]  text-white/60 mt-2 tracking-tight">
                                Projects Completed
                            </p>
                        </div>

                    </div>

                    {/* Customer Rating */}
                    <div className="stars px-[4vw] flex flex-col justify-center items-center md:items-end gap-2 border-l
                             border-white/20  md:pl-[4vw] items-start bg-red-">

                        <div className="text-[5vw] sm:text-[3vw] md::text-[2vw] tracking-[5px] text-yellow-400 ">
                            ★★★★★
                        </div>

                        <p className="text-[2.5vw] sm:text-[1.4vw] md:text-[1vw] text-white/70 tracking-tight">
                            Rated 5 stars by our customers
                        </p>

                    </div>

                </div>
                {/* Rating Section */}

            </div>
        </div>
    )
}

export default Welcome