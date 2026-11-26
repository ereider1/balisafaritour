"use client";

import Image from "next/image";
import { useState } from "react";
import ArrowIcon from "@/components/arrow-icon";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/thumbs";

type TourGalleryProps = {
  images: string[];
  tourName: string;
};

export default function TourGallery({ images, tourName }: TourGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mainSwiper, setMainSwiper] = useState<SwiperInstance | null>(null);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperInstance | null>(null);

  return (
    <div
      className="mt-7"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${tourName} photos`}
    >
      <div className="group/slider relative aspect-[1/1] overflow-hidden bg-[#263b27] sm:aspect-[1.65/1]">
        <Swiper
          modules={[Autoplay, Thumbs]}
          slidesPerView={1}
          loop={images.length > 1}
          autoplay={
            images.length > 1
              ? { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }
              : false
          }
          thumbs={{
            swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          onSwiper={setMainSwiper}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="h-full w-full"
        >
          {images.map((image, index) => (
            <SwiperSlide
              key={image}
              className="!relative !h-full !overflow-hidden !bg-[#263b27]"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${images.length}`}
            >
              <Image
                src={image}
                alt={`${tourName} photo ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {images.length > 1 ? (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-3 opacity-100 transition-opacity sm:px-4 sm:opacity-0 sm:group-hover/slider:opacity-100 sm:group-focus-within/slider:opacity-100">
            <button
              type="button"
              onClick={() => mainSwiper?.slidePrev()}
              aria-label="Previous photo"
              className="pointer-events-auto grid size-9 place-items-center rounded-full bg-black/35 text-white transition hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowIcon direction="left" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => mainSwiper?.slideNext()}
              aria-label="Next photo"
              className="pointer-events-auto grid size-9 place-items-center rounded-full bg-black/35 text-white transition hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowIcon direction="right" className="size-4" />
            </button>
          </div>
        ) : null}
      </div>

      {images.length > 1 ? (
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbsSwiper}
          slidesPerView={3}
          spaceBetween={8}
          watchSlidesProgress
          breakpoints={{
            640: { slidesPerView: 4, spaceBetween: 10 },
          }}
          className="tour-gallery-thumbs mt-3"
          aria-label={`${tourName} photo thumbnails`}
        >
          {images.map((image, index) => (
            <SwiperSlide
              key={image}
              className="!relative !aspect-[1.5/1] !overflow-hidden bg-[#263b27] [&.swiper-slide-thumb-active]:ring-2 [&.swiper-slide-thumb-active]:ring-inset [&.swiper-slide-thumb-active]:ring-[#79924f]"
            >
              <button
                type="button"
                onClick={() => mainSwiper?.slideToLoop(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className="absolute inset-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#79924f]"
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 16vw, 30vw"
                  className="object-cover"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : null}
    </div>
  );
}
