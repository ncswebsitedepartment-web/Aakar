
import React, { useEffect, useState } from "react";
import SEO from "../components/SEO";
import {
  Leaf,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  Video,
} from "lucide-react";
import image1 from "../assets/gallery/image1.webp";
import image2 from "../assets/gallery/image2.webp";
import image3 from "../assets/gallery/image3.webp";
import image4 from "../assets/gallery/image4.webp";
import image5 from "../assets/gallery/image5.webp";
import image6 from "../assets/gallery/image6.webp";
import image7 from "../assets/gallery/image7.webp";
import image8 from "../assets/gallery/image8.webp";
import image9 from "../assets/gallery/image9.webp";
import image10 from "../assets/gallery/image10.webp";
import image11 from "../assets/gallery/image11.webp";
import image12 from "../assets/gallery/image12.avif";
import image13 from "../assets/gallery/image13.webp";
import image14 from "../assets/gallery/image14.webp";
import image15 from "../assets/gallery/image15.avif";
import image16 from "../assets/gallery/image16.webp";
import image17 from "../assets/gallery/image17.webp";
import image18 from "../assets/gallery/image18.webp";
import image19 from "../assets/gallery/image19.webp";
import image20 from "../assets/gallery/image20.webp";
import image21 from "../assets/gallery/image21.webp";
import image22 from "../assets/gallery/image22.webp";
import image23 from "../assets/gallery/image23.webp";


const galleryImages = [
  {
    src: image1,
    alt: "Aakar Aesthetics clinic interior in Nashik",
    category: "Our Clinic",
  },
  {
    src: image2,
    alt: "Aesthetic treatment consultation",
    category: "Treatments",
  },
  {
    src: image3,
    alt: "Facial aesthetic treatment consultation",
    category: "Treatments",
  },
  {
    src: image4,
    alt: "Patient receiving an aesthetic consultation",
    category: "Treatments",
  },
  {
    src: image5,
    alt: "Dr. Kiran Nerkar at Aakar Aesthetics",
    category: "Treatments",
  },
  {
    src: image6,
    alt: "Aakar Aesthetics treatment facility",
    category: "Our Clinic",
  },
  {
    src: image7,
    alt: "Personalised aesthetic consultation",
    category: "Treatments",
  },
  {
    src: image8,
    alt: "Aesthetic treatment at Aakar Aesthetics",
    category: "Treatments",
  },
  {
    src: image9,
    alt: "Doctor discussing aesthetic treatment options",
    category: "Treatments",
  },
  {
    src: image10,
    alt: "Facial aesthetic care",
    category: "Treatments",
  },
  {
    src:image11,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image12,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image13,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image14,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image15,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image16,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image17,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image18,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image19,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image20,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image21,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image22,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
  {
    src:image23,
    alt: "Aakar Aesthetics clinic",
    category: "Treatments",
  },
];

const categories = ["All", "Treatments", "Our Clinic"];

const PhotoGallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (image) => image.category === activeCategory
        );

  const selectedIndex = filteredImages.findIndex(
    (image) => image.src === selectedImage?.src
  );

  const showPrevious = () => {
    if (selectedIndex < 0) return;

    const previousIndex =
      (selectedIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  };

  const showNext = () => {
    if (selectedIndex < 0) return;

    const nextIndex =
      (selectedIndex + 1) % filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, selectedIndex, filteredImages]);

  return (
    <>
      <SEO page="gallery" />

      <main className="min-h-screen bg-[#F7FBF3] text-gray-800">
        {/* HERO BANNER */}
        <section className="relative overflow-hidden bg-[#3F720F]">
          <div className="relative mx-auto grid min-h-[280px] max-w-7xl grid-cols-1 items-center px-5 sm:min-h-[320px] sm:px-8 lg:min-h-[385px] lg:grid-cols-2 lg:px-12">
            {/* Heading */}
            <div className="relative z-10 py-12 text-center lg:py-16">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                Aakar Aesthetics · Nashik
              </p>

              <h1 className="font-serif text-4xl font-medium tracking-wide text-white sm:text-5xl lg:text-[44px]">
                Photo Gallery
              </h1>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-white/80" />
                <Leaf className="h-5 w-5 -rotate-12 fill-white text-white" />
                <span className="h-px w-16 bg-white/80" />
              </div>

              <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/80">
                Explore our clinic, aesthetic treatments and
                patient care at Aakar Aesthetics.
              </p>
            </div>

            {/* Hero image */}
            <div className="hidden items-center justify-center lg:flex">
              <div className="flex h-56 w-56 items-center justify-center rounded-full border border-white/25 bg-white/10">
                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-white/15">
                  <Video className="h-16 w-16 text-white" strokeWidth={1.2} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="mx-auto max-w-[1500px]">
            {/* Section heading */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F873D]">
                  Our Visual Journey
                </p>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#253B20] sm:text-3xl">
                  Explore Our Gallery
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-gray-500">
                A glimpse into our clinic, facilities and
                aesthetic care experience.
              </p>
            </div>

            {/* Category filters */}
            <div className="mb-7 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    activeCategory === category
                      ? "border-[#4F873D] bg-[#4F873D] text-white"
                      : "border-[#4F873D]/20 bg-white text-[#35572B] hover:border-[#4F873D]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Responsive image grid */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
              {filteredImages.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Enlarge image: ${image.alt}`}
                  className={`group relative overflow-hidden rounded-lg bg-[#E8EDE3] text-left shadow-sm outline-none ring-[#4F873D] transition focus-visible:ring-2 ${
                    index === 0
                      ? "col-span-2 aspect-[1.65/1] sm:col-span-1 sm:aspect-[1/1]"
                      : "aspect-[1/1]"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-4">
                    <div className="flex items-center gap-2 text-white">
                      <Images className="h-4 w-4" />
                      <span className="text-xs font-medium sm:text-sm">
                        {image.category}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {filteredImages.length === 0 && (
              <p className="py-12 text-center text-sm text-gray-500">
                No images available in this category yet.
              </p>
            )}
          </div>
        </section>

        {/* LIGHTBOX */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedImage(null);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex max-h-full max-w-5xl flex-col items-center">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[78vh] max-w-full rounded-lg object-contain"
              />

              <p className="mt-4 text-center text-sm text-white/90">
                {selectedImage.alt}
              </p>

              <p className="mt-1 text-xs text-white/60">
                {selectedIndex + 1} of {filteredImages.length}
              </p>
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </main>
    </>
  );
};

export default PhotoGallery;