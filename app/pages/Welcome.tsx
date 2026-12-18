"use client"
import React from 'react'

import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

const Welcome = () => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);

    const toggleVideo = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    return (
        <div className="relative w-full min-h-screen">
            <div
                className="absolute inset-0 pointer-events-none
               backdrop-blur-[20px] bg-white/80
               [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_20%)]"
            />
            <div className="relative z-10 min-h-screen flex flex-col gap-12 items-center justify-center px-6 py-20 ">
                <div className=" text-center flex flex-col gap-12 bg-red- justify-center items-center mt-32">
                    <h2 className="text-5xl md:text-5xl font-bold tracking-tight text-gray-500">
                        Welcome to Ahaan Woodwork &amp; PVC Panel
                    </h2>

                    <div className="max-w-4xl flex flex-col gap-5 text-xl tracking-tight text-gray-500 px-3 bg- ">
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
                            At Ahaan Woodwork &amp; PVC Panel, we don’t just build furniture and interiors — we craft
                            lasting impressions with quality you can trust.
                        </p>
                    </div>

                </div>

                {/* video */}
                <div className="video relative w-full h-[80vh] bg- rounded-4xl overflow-hidden">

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
                        className="absolute bottom-6 right-6 z-10 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/40 transition"
                    >
                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>

                </div>
                {/* Video  */}


                {/* Rating Section */}
                <div className="rating w-full flex flex-col md:flex-row items-center justify-between
                        gap-6 md:gap-0 px-6 md:px-12 py-8 rounded-3xl bg-gray-500 text-white">

                    {/* Brand Stats */}
                    <div className="brands w-full md:w-auto flex justify-center items-center divide-x divide-white/20">

                        <div className="flex flex-col px-6 md:px-10">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                                150+
                            </h2>
                            <p className="text-sm text-white/60 mt-2">
                                Trusted Brands
                            </p>
                        </div>

                        <div className="flex flex-col px-6 md:px-10">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                                500+
                            </h2>
                            <p className="text-sm text-white/60 mt-2">
                                Projects Completed
                            </p>
                        </div>

                    </div>

                    {/* Customer Rating */}
                    <div className="stars flex flex-col justify-center items-center md:items-end gap-2 md:border-l border-white/20 md:pl-12">

                        <div className="text-2xl tracking-[5px] text-yellow-400 l">
                            ★★★★★
                        </div>

                        <p className="text-sm text-white/70">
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