
import React, { useState } from "react";
import SEO from "../components/SEO";
import {
  Newspaper,
  Award,
  Leaf,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ExternalLink,
} from "lucide-react";
import pressAcknowledgement1 from "../assets/press-acknowledgement/press-acknowledgement1.webp";
import pressAcknowledgement2 from "../assets/press-acknowledgement/press-acknowledgement2.webp";
import pressAcknowledgement3 from "../assets/press-acknowledgement/press-acknowledgement3.webp";
import pressAcknowledgement4 from "../assets/press-acknowledgement/press-acknowledgement4.webp";
import pressAcknowledgement5 from "../assets/press-acknowledgement/press-acknowledgement5.webp";
import pressAcknowledgement6 from "../assets/press-acknowledgement/press-acknowledgement6.webp";
import pressAcknowledgement7 from "../assets/press-acknowledgement/press-acknowledgement7.webp";
import pressAcknowledgement8 from "../assets/press-acknowledgement/press-acknowledgement8.webp";
import pressAcknowledgement9 from "../assets/press-acknowledgement/press-acknowledgement9.webp";
import pressAcknowledgement10 from "../assets/press-acknowledgement/press-acknowledgement10.webp";
import pressAcknowledgement11 from "../assets/press-acknowledgement/press-acknowledgement11.webp";


const pressItems = [
  {
    title: "Newspaper Feature",
    publication: "Newspaper Publication",
    category: "Press Coverage",
    image: pressAcknowledgement1 ,
    alt: "Newspaper feature about Aakar Aesthetics",
    date: "",
    link: "",
  },
  {
    title: "Media Recognition",
    publication: "Media Publication",
    category: "Media Recognition",
    image: pressAcknowledgement2,
    alt: "Media recognition for Aakar Aesthetics",
    date: "",
    link: "",
  },
  {
    title: "Professional Appreciation",
    publication: "Professional Organisation",
    category: "Acknowledgements",
    image: pressAcknowledgement3,
    alt: "Professional appreciation certificate",
    date: "",
    link: "",
  },
  {
    title: "Professional Appreciation",
    publication: "Professional Organisation",
    category: "Acknowledgements",
    image: pressAcknowledgement4,
    alt: "Professional appreciation certificate",
    date: "",
    link: "",
  },
  {
    title: "Healthcare News Feature",
    publication: "Healthcare Publication",
    category: "Press Coverage",
    image: pressAcknowledgement5,
    alt: "Healthcare news feature about aesthetic surgery",
    date: "",
    link: "",
  },
  {
    title: "Award & Recognition",
    publication: "Awarding Organisation",
    category: "Recognition",
    image:pressAcknowledgement6,
    alt: "Award or recognition received by the clinic",
    date: "",
    link: "",
  },
  {
    title: "Special Acknowledgement",
    publication: "Professional Organisation",
    category: "Acknowledgements",
    image: pressAcknowledgement7,
    alt: "Special acknowledgement for professional contributions",
    date: "",
    link: "",
  },
  {
    title: "Special Acknowledgement",
    publication: "Professional Organisation",
    category: "Acknowledgements",
    image: pressAcknowledgement8,
    alt: "Special acknowledgement for professional contributions",
    date: "",
    link: "",
  },  {
    title: "Special Acknowledgement",
    publication: "Professional Organisation",
    category: "Acknowledgements",
    image: pressAcknowledgement9,
    alt: "Special acknowledgement for professional contributions",
    date: "",
    link: "",
  },  {
    title: "Special Acknowledgement",
    publication: "Professional Organisation",
    category: "Acknowledgements",
    image: pressAcknowledgement10,
    alt: "Special acknowledgement for professional contributions",
    date: "",
    link: "",
  },  {
    title: "Special Acknowledgement",
    publication: "Professional Organisation",
    category: "Acknowledgements",
    image: pressAcknowledgement11,
    alt: "Special acknowledgement for professional contributions",
    date: "",
    link: "",
  }, 
];

const categories = [
  "All",
  "Press Coverage",
  "Media Recognition",
  "Acknowledgements",
  "Recognition",
];

const PressAcknowledgement = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? pressItems
      : pressItems.filter(
          (item) => item.category === activeCategory
        );

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === 0 ? filteredItems.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === filteredItems.length - 1 ? 0 : current + 1
    );
  };

  return (
    <>
      <SEO page="pressAcknowledgement" />

      <main className="min-h-screen bg-[#F7FBF3] text-gray-800">
        {/* HERO BANNER */}
        <section className="relative overflow-hidden bg-[#3F720F]">
          <div className="mx-auto grid min-h-[290px] max-w-7xl items-center px-5 py-12 sm:px-8 lg:min-h-[350px] lg:grid-cols-2 lg:px-12">
            <div className="relative z-10 text-center lg:py-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                Aakar Aesthetics · Nashik
              </p>

              <h1 className="font-serif text-4xl font-medium text-white sm:text-5xl">
                Press &amp; Acknowledgements
              </h1>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-white/80" />
                <Leaf className="h-5 w-5 -rotate-12 fill-white text-white" />
                <span className="h-px w-16 bg-white/80" />
              </div>

              <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/80">
                Explore media features, professional recognition
                and acknowledgements associated with Aakar Aesthetics.
              </p>
            </div>

            <div className="mt-8 hidden items-center justify-center lg:flex">
              <div className="flex h-52 w-52 items-center justify-center rounded-full border border-white/25 bg-white/10">
                <Newspaper
                  className="h-24 w-24 text-white"
                  strokeWidth={1.1}
                />
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        {/* <section className="bg-white px-5 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4F873D]/10">
              <Award className="h-7 w-7 text-[#4F873D]" />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4F873D]">
              Media & Professional Recognition
            </p>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#253B20] sm:text-3xl">
              In the News & Beyond
            </h2>

            <div className="mx-auto mt-5 h-0.5 w-14 bg-[#D4AF37]" />

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-gray-600">
              Browse published articles, media coverage,
              acknowledgements and professional recognition
              related to Aakar Aesthetics and Dr. Kiran Nerkar.
            </p>
          </div>
        </section> */}

        {/* PRESS AND ACKNOWLEDGEMENT GRID */}
        <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F873D]">
                Our Media Collection
              </p>

              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#253B20] sm:text-3xl">
                Press &amp; Recognition Gallery
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                Browse the collection or select an item to view
                its image in a larger format.
              </p>
            </div>

            {/* CATEGORY FILTERS */}
            <div className="mb-8 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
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

            {/* GALLERY CARDS */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, index) => (
                <article
                  key={item.image}
                  className="overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`View ${item.title}`}
                    className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#F0F2E9] p-4"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                    />

                    <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-medium text-[#35572B] shadow">
                      <ZoomIn className="h-4 w-4" />
                      View item
                    </span>
                  </button>

                  <div className="p-5">
                    <span className="inline-block rounded-full bg-[#4F873D]/10 px-3 py-1 text-xs font-medium text-[#456D30]">
                      {item.category}
                    </span>

                    <h3 className="mt-3 font-serif text-lg font-semibold text-[#253B20]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.publication}
                    </p>

                    {item.date && (
                      <p className="mt-2 text-xs text-gray-400">
                        {item.date}
                      </p>
                    )}

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] hover:text-[#2E501E]"
                      >
                        Read article
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <p className="py-12 text-center text-sm text-gray-500">
                No items are available in this category yet.
              </p>
            )}
          </div>
        </section>

        {/* IMAGE LIGHTBOX */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedIndex(null);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close viewer"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous item"
              className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6 sm:p-3"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex max-h-full max-w-5xl flex-col items-center">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="max-h-[75vh] max-w-full rounded-lg bg-white object-contain"
              />

              <h3 className="mt-4 text-center font-serif text-lg font-semibold text-white">
                {selectedItem.title}
              </h3>

              <p className="mt-1 text-sm text-white/60">
                {selectedIndex + 1} of {filteredItems.length}
              </p>

              {selectedItem.link && (
                <a
                  href={selectedItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white underline underline-offset-4"
                >
                  Read original article
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next item"
              className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6 sm:p-3"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </main>
    </>
  );
};

export default PressAcknowledgement;