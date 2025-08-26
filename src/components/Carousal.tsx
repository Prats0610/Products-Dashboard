"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";

const slides = [
  {
    title: "Durable Products for Your Business",
    desc: "Find the best quality industrial supplies and equipment.",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
  },
  {
    title: "Exclusive Beauty & Fragrances",
    desc: "Shop from a wide range of luxury beauty products.",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
  },
  {
    title: "Smart Electronics & Gadgets",
    desc: "Upgrade your lifestyle with our latest tech products.",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
  },
];

export default function Carousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Auto-scroll
  useEffect(() => {
    if (!emblaApi) return;
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(autoplay);
  }, [emblaApi]);

  // Track active slide
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <div className="embla">
      {/* Carousel wrapper */}
      <div className="embla relative mb-8">
        <div className="overflow-hidden rounded-xl shadow-md" ref={emblaRef}>
          <div className="flex">
            {slides.map((slide, index) => (
              <div
                className="flex-[0_0_100%] relative h-64 md:h-80 lg:h-96 bg-gray-200 dark:bg-gray-800"
                key={index}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover rounded-xl opacity-80"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-center p-4 rounded-xl">
                  <h2 className="text-2xl md:text-4xl font-bold text-white">
                    {slide.title}
                  </h2>
                  <p className="mt-2 text-white text-sm md:text-lg">
                    {slide.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi && emblaApi.scrollTo(index)}
              className={`w-3 h-3 rounded-full ${
                index === selectedIndex
                  ? "bg-blue-600"
                  : "bg-gray-400 dark:bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
