import React from 'react'

type Service = {
  title: string;
  description: string;
  image: string;
  alt: string;
};
 
// Put your images in /public/services/ (or change the paths below).
const SERVICES: Service[] = [
  {
    title: "Ceiling Woodwork",
    description:
      "Add warmth and elegance to your interiors with our custom ceiling woodwork solutions. From classic wooden beams to modern panel designs, we craft ceilings that elevate your space. Each design is tailored to match your aesthetic and architectural style.",
    image: "./ourproduct/ceiling.jpeg",
    alt: "Ceiling woodwork with a skylight window",
  },
  {
    title: "PVC Panel Ceiling",
    description:
      "Enhance your interiors with stylish and low-maintenance PVC panel ceilings. Perfect for modern homes and offices, they offer a clean, polished finish. Available in a variety of colors, textures, and patterns to suit any décor.",
    image: "./ourproduct/pvc.jpeg",
    alt: "PVC panel samples in wood and white finishes",
  },
  {
    title: "Wallpaper Installation",
    description:
      "Give your walls a fresh and stylish makeover with our premium wallpaper solutions. From bold patterns to subtle textures, we offer designs that suit every taste and space. Easy to install, durable, and perfect for adding personality to any room.",
    image: "./ourproduct/wallpaper.jpeg",
    alt: "Worker installing wallpaper on a wall",
  },
];

const OurProduct = () => {
  return (
     <div className="relative w-full min-h- ">
            
            <div className="relative z-10 min-h-fit flex flex-col gap-[5vw] sm:px-6 px-0 py-[10vw] 
            bg-blue- ">
                <div className=" text-center flex flex-col gap-[4vw] items-center ">
                    <h2 className="text-[7vw] sm:text-3xl  md:text-[3.4vw] font-bold tracking-tight text-gray-600 
                       px-6 sm:px-0 select-none">
                        Our Products
                    </h2>

                    <div className="max-w-4xl sm:max-w-[78vw] md:max-w-[65vw] lg:max-w-[62vw]  flex flex-col gap-5 text-md sm:text-[2.4vw] md:text-[1.7vw] lg:text-[1.4vw] lg:[2vw] tracking-tighter sm:tracking-tight text-gray-500 px-3 sm:px-0 bg- ">
                        <p className="leading-relaxed tracking-tight sm:tracking-normal">
                           We offer a wide range of premium woodwork and PVC panel solutions, including wall 
                           panels, wardrobes, modular cupboards, ceiling designs, and decorative fittings. 
                           Crafted for elegance, functionality, and long-lasting appeal, our products enhance 
                           both residential and commercial interiors with style and precision.
                        </p>

                       
                    </div>

                </div>

                 
              {/* products Section */}
               <section className="w-full px-0 py-10 md:px-6 lg:px-10">
      <div className="mx-auto max-w-[92vw] overflow-hidden  border-[0.4vw] md:border-[0.1vw] border-[#3f84dc] bg-white">
        <div className="grid grid-cols-1 divide-y-[0.4vw] divide-[#3f84dc] md:grid-cols-3 md:divide-x-[0.1vw] md:divide-y-0">
          {SERVICES.map((service) => (
            <article key={service.title} className="flex flex-col bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>
 
              <div className="flex flex-col gap-[1vw] p-5 md:p-[1.3vw]">
                <h3 className="text-lg font-semibold text-neutral-900 md:text-[1.5vw]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-700 md:text-[1.1vw]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
              {/* products Section */}

              

            </div>
        </div>
  )
}

export default OurProduct