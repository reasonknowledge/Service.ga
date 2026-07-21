import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Navigation, Autoplay } from "swiper/modules"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"

export function PanoramaSlider() {
  const baseSlides = [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&q=85",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=85",
    "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1200&q=85",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=85",
    "https://images.unsplash.com/photo-1540390769625-2fc3f8b1d50c?w=1200&q=85",
  ]
  const slides = [...baseSlides, ...baseSlides]

  return (
    <div className="relative flex h-75 w-xs items-center justify-center overflow-hidden rounded-xl sm:h-120 sm:w-full">
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        slidesPerView="auto"
        centeredSlides={true}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        watchSlidesProgress={true}
        pagination={{ clickable: true }}
        navigation={{ nextEl: ".panorama-next", prevEl: ".panorama-prev" }}
        onProgress={(swiper) => {
          for (let i = 0; i < swiper.slides.length; i++) {
            const slide = swiper.slides[i] as HTMLElement
            const progress = (slide as any).progress
            const absP = Math.abs(progress)

            const rotateY = progress * 10
            const transX = progress * 10
            const transZ = -absP * 80
            const scale = Math.max(0.7, 1 - absP * 0.1)

            slide.style.transform = `perspective(1200px) translateX(${transX}%) rotateY(${rotateY}deg) translateZ(${transZ}px) scale(${scale})`
            slide.style.zIndex = String(Math.round(10 - absP * 2))
          }
        }}
        onSetTransition={(swiper, speed) => {
          for (let i = 0; i < swiper.slides.length; i++) {
            const slide = swiper.slides[i] as HTMLElement
            slide.style.transition = `${speed}ms cubic-bezier(0.25,0.46,0.45,0.94)`
          }
        }}
        className="h-full w-full [&_.swiper-slide]:mt-[30px] [&_.swiper-slide]:h-[200px] [&_.swiper-slide]:w-[280px] [&_.swiper-slide]:overflow-hidden [&_.swiper-slide]:rounded-2xl [&_.swiper-slide]:transition-transform [&_.swiper-slide]:duration-300 [&_.swiper-slide]:ease-out [&_.swiper-slide]:will-change-transform sm:[&_.swiper-slide]:mt-[70px] sm:[&_.swiper-slide]:h-[320px] sm:[&_.swiper-slide]:w-[500px]"
      >
        {slides.map((url, i) => (
          <SwiperSlide
            key={i}
            style={{
              backgroundImage: `url(${url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "12px",
            }}
          />
        ))}

        {/* Custom Navigation */}
        <button
          aria-label="Image précédente"
          className="panorama-prev absolute top-3/5 left-2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-white/20 bg-black/20 text-white/85 backdrop-blur-md transition-all hover:border-white/40 hover:bg-black/40 sm:left-6 sm:h-12 sm:w-12"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="h-4 w-4 sm:h-5 sm:w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>
        <button
          aria-label="Image suivante"
          className="panorama-next absolute top-3/5 right-2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-white/20 bg-black/20 text-white/85 backdrop-blur-md transition-all hover:border-white/40 hover:bg-black/40 sm:right-6 sm:h-12 sm:w-12"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="h-4 w-4 sm:h-5 sm:w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </Swiper>

      <style>{`
        .swiper-pagination {
          position: absolute;
          bottom: 10px !important;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          z-index: 20;
        }
        @media (min-width: 640px) {
          .swiper-pagination {
            bottom: 24px !important;
          }
        }
        .swiper-pagination-bullet {
          margin: 0 !important;
          width: 7px;
          height: 7px;
          background: rgba(150, 150, 150, 0.4);
          opacity: 1;
          transition: width 0.3s, background 0.3s, border-radius 0.3s;
          cursor: pointer;
        }
        .dark .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.3);
        }
        .swiper-pagination-bullet-active {
          width: 22px;
          border-radius: 4px;
          background: rgba(50, 50, 50, 0.9);
        }
        .dark .swiper-pagination-bullet-active {
          background: rgba(255, 255, 255, 0.9);
        }
      `}</style>
    </div>
  )
}
