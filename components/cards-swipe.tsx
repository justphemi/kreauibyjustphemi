"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

// basic config for the background image positioning
interface ImageConfig {
  rotation: number
  scale: number
  translateX: number
  translateY: number
  width: number    
  height: number   
}

interface Slide {
  id: number
  badge: string
  title: string
  subtitle: string
  description: string
  buttonText: string
  backgroundImages: string[]
  imageConfig?: ImageConfig[]
}

const slides: Slide[] = [
  {
    id: 1,
    badge: "NEW IMAGE MODEL",
    title: "WAN 2.2",
    subtitle: "WAN 2.2 Image generation",
    description:
      "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    buttonText: "Try WAN 2.2",
    backgroundImages: [
      "https://i.ibb.co/sdPnBSKv/model.jpg",
      "https://i.ibb.co/7NZfnbQy/lanscape.jpg",
      "https://i.ibb.co/wr2vJgqZ/e.jpg",
    ],
  },
  {
    id: 2,
    badge: "OPEN SOURCE MODEL", 
    title: "Open Source",
    subtitle: "FLUX1 Krea",
    description:
      "We're making the weights to our FLUX1 Krea model open-source. Download and run our model weights, read the technical report, or generate with it in Krea Image.",
    buttonText: "Learn More",
    backgroundImages: [
      "https://i.ibb.co/VpxGq0Nw/d9a37ea361e16c83cff9c8668f4aa00a.jpg",
      "https://i.ibb.co/V0h5YpZG/8c672e6f5aecf63a327190fddc384ec2.jpg",
      "https://i.ibb.co/YFDR6Tfy/40cd4d76e5863e3df477d216d6f58206.jpg",
      "https://i.ibb.co/prKHd6kg/5a9cc481a4af9f4caf03696072ef5c5c.jpg",
    ],
    imageConfig: [
    { rotation: 3, scale: 1, translateX: 0, translateY: 0, width: 950, height: 550 },  
    { rotation: -2, scale: 1, translateX: 0, translateY: 0, width: 950, height: 550 },   
    { rotation: -3, scale: 1, translateX: 0, translateY: 0, width: 600, height: 400 }, 
    { rotation: 3, scale: 1, translateX: 0, translateY: 0, width: 600, height: 400 },   
  ]
  },
]

const CardsSwipe = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative w-full mx-auto px-8 pb-16">
      <div className="relative overflow-hidden">
        <div 
          className="flex gap-4 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 50}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="w-3/5 flex-shrink-0"
            >
              <div className="relative rounded-3xl overflow-hidden h-120 bg-white">
                {/* different bg rendering for open source vs others */}
                {slide.id === 2 ? (
                  // stacked layout for the open source card
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative bg-white w-80 h-96">
                      {slide.backgroundImages.map((img, imgIndex) => {
                        const config = slide.imageConfig?.[imgIndex] || { rotation: 0, scale: 1, translateX: 0, translateY: 0, width: 320, height: 384 };
                        return (
                          <div
                            key={imgIndex}
                            className={`absolute transition-transform duration-300 hover:scale-105`}
                            style={{
                              zIndex: imgIndex + 1,
                              width: `${config.width}px`,
                              height: `${config.height}px`,
                              left: '50%',
                              top: '50%',
                              transform: `translate(-50%, -50%) rotate(${config.rotation}deg) scale(${config.scale}) translateX(${config.translateX}px) translateY(${config.translateY}px)`,
                            }}
                          >
                            <img
                              src={img}
                              alt={`Stacked image ${imgIndex + 1}`}
                              className="w-full h-full object-cover"
                              crossOrigin="anonymous"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  // regular side by side for others
                  <div className="absolute inset-0 flex">
                    {slide.backgroundImages.map((img, imgIndex) => (
                      <div
                        key={imgIndex}
                        className="w-1/3 h-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${img}')` }}
                      />
                    ))}
                  </div>
                )}

                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 p-8 h-full flex flex-col justify-between text-white">
                  <div className="flex justify-start">
                    <div className="inline-block text-xs font-medium uppercase tracking-wider">
                      {slide.badge}
                    </div>
                  </div>

                  <div className="flex-1 flex items-center justify-center">
                    <h1 className="text-8xl font-bold text-center">{slide.title}</h1>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="max-w-sm">
                      <h2 className="text-3xl font-bold mb-3">{slide.subtitle}</h2>
                      <p className="text-lg leading-relaxed opacity-90">{slide.description}</p>
                    </div>

                    <div className="ml-8">
                      <button className="bg-white text-black hover:bg-gray-100 font-medium px-6 py-2.5 rounded-full transition-colors text-sm">
                        {slide.buttonText}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* slide indicators */}
      <div className="flex justify-center items-center gap-1.5 mt-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentSlide ? "bg-black" : "bg-gray-300"
            }`}
          />
        ))}

        {/* extra dots for design */}
        {[...Array(8)].map((_, index) => (
          <div key={`extra-${index}`} className="w-2 h-2 rounded-full bg-gray-300 mx-0.5" />
        ))}
      </div>

      {/* nav buttons */}
      <div className="absolute bottom-0 right-4 flex gap-2">
        <button
          onClick={prevSlide}
          className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

export default CardsSwipe;