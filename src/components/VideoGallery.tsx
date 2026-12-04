
import React, { useEffect, useState } from "react";
import SEO from "../components/SEO";
import {
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Video,
} from "lucide-react";

const videoItems = [
  
  {
    title: "Liposuction Surgery in Nashik",
    category: "Treatments",
    type: "youtube",
    videoId: "HJgQkBeG7dE",
    thumbnail: "https://img.youtube.com/vi/HJgQkBeG7dE/maxresdefault.jpg",
    description:
      "Learn about liposuction surgery in Nashik by Dr. Kiran Nerkar.",
  },
  {
    title: "Gynecomastia Surgery in Nashik",
    category: "Treatments",
    type: "youtube",
    videoId: "MivIRM6qeA0",
    thumbnail: "https://img.youtube.com/vi/MivIRM6qeA0/maxresdefault.jpg",
    description:
      "Learn about gynecomastia surgery in Nashik by Dr. Kiran Nerkar.",
  },

  {
    title: "Aakar Aesthetics",
    category: "Clinic",
    type: "youtube",
    videoId: "wSq-ZTLkxm4",
    thumbnail: "https://img.youtube.com/vi/wSq-ZTLkxm4/hqdefault.jpg",
    description:
      "Aakar Aesthetics — a centre for body and breast reshaping, liposuction and facial plastic surgeries.",
  },

  {
    title: "Varicose Veins Treatment in Nashik",
    category: "Treatments",
    type: "youtube",
    videoId: "8ZiT8S4aUX8",
    thumbnail: "https://img.youtube.com/vi/8ZiT8S4aUX8/maxresdefault.jpg",
    description:
      "Learn about varicose veins treatment and surgery in Nashik.",
  },
  {
    title: "What Plastic Surgeons Actually Do?",
    category: "Plastic Surgery",
    type: "youtube",
    videoId: "_QVHqedu-hU",
    thumbnail: "https://img.youtube.com/vi/_QVHqedu-hU/maxresdefault.jpg",
    description:
      "Learn about the scope of plastic surgery and what plastic surgeons actually do, explained by Dr. Kiran Nerkar.",
  },
];

const categories = [
  "All",
  // "Clinic",
  // "Doctor",
  // "Treatments",
  // "Education",
];

const VideoGallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const filteredVideos =
    activeCategory === "All"
      ? videoItems
      : videoItems.filter(
          (video) => video.category === activeCategory
        );

  const selectedIndex = filteredVideos.findIndex(
    (video) => video.title === selectedVideo?.title
  );

  const showPrevious = () => {
    if (selectedIndex < 0 || !filteredVideos.length) return;

    setSelectedVideo(
      filteredVideos[
        (selectedIndex - 1 + filteredVideos.length) %
          filteredVideos.length
      ]
    );
  };

  const showNext = () => {
    if (selectedIndex < 0 || !filteredVideos.length) return;

    setSelectedVideo(
      filteredVideos[(selectedIndex + 1) % filteredVideos.length]
    );
  };

  useEffect(() => {
    if (!selectedVideo) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedVideo(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedVideo, selectedIndex, filteredVideos]);

  const getYouTubeEmbedUrl = (videoId) =>
    `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

  return (
    <>
      <SEO page="videoGallery" />

      <main className="min-h-screen bg-[#F7FBF3] text-gray-800">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#3F720F]">
          <div className="mx-auto grid min-h-[300px] max-w-7xl items-center px-5 py-12 sm:px-8 lg:min-h-[370px] lg:grid-cols-2 lg:px-12">
            <div className="relative z-10 text-center lg:py-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                Aakar Aesthetics · Nashik
              </p>

              <h1 className="font-serif text-4xl font-medium text-white sm:text-5xl">
                Video Gallery
              </h1>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-white/80" />
                <Leaf className="h-5 w-5 -rotate-12 fill-white text-white" />
                <span className="h-px w-16 bg-white/80" />
              </div>

              <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/80">
                Discover our clinic, meet our team and explore
                educational videos about aesthetic treatments.
              </p>
            </div>

            <div className="hidden items-center justify-center lg:flex">
              <div className="flex h-56 w-56 items-center justify-center rounded-full border border-white/25 bg-white/10">
                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-white/15">
                  <Video className="h-16 w-16 text-white" strokeWidth={1.2} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEO GRID */}
        <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F873D]">
                  Watch & Discover
                </p>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#253B20] sm:text-3xl">
                  Explore Our Videos
                </h2>
              </div>

            </div>

            {/* FILTERS */}
            <div className="mb-8 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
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

            {/* CARDS */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {filteredVideos.map((video) => (
                <article
                  key={video.title}
                  className="overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(video)}
                    className="group relative block aspect-video w-full overflow-hidden bg-[#E8EDE3] text-left"
                    aria-label={`Play ${video.title}`}
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/35">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#456D30] shadow-lg transition group-hover:scale-110">
                        <Play className="ml-1 h-6 w-6 fill-current" />
                      </span>
                    </div>

                    <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white">
                      {video.category}
                    </span>
                  </button>

                  <div className="p-5">
                    <h3 className="font-serif text-lg font-semibold text-[#253B20]">
                      {video.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {video.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedVideo(video)}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] hover:text-[#2E501E]"
                    >
                      <Play className="h-4 w-4" />
                      Watch video
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredVideos.length === 0 && (
              <p className="py-12 text-center text-sm text-gray-500">
                No videos are available in this category yet.
              </p>
            )}
          </div>
        </section>

        {/* VIDEO MODAL */}
        {selectedVideo && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedVideo.title}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedVideo(null);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
              className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous video"
              className="absolute left-2 z-20 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6 sm:p-3"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="w-full max-w-5xl">
              <div className="aspect-video overflow-hidden rounded-xl bg-black shadow-2xl">
                {selectedVideo.type === "youtube" ? (
                  <iframe
                    key={selectedVideo.videoId}
                    src={getYouTubeEmbedUrl(selectedVideo.videoId)}
                    title={selectedVideo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={selectedVideo.src}
                    src={selectedVideo.src}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full"
                  >
                    Your browser does not support video playback.
                  </video>
                )}
              </div>

              <h3 className="mt-4 text-center font-serif text-xl font-semibold text-white">
                {selectedVideo.title}
              </h3>

              <p className="mt-2 text-center text-sm text-white/65">
                {selectedVideo.description}
              </p>

              <p className="mt-2 text-center text-xs text-white/45">
                Video {selectedIndex + 1} of {filteredVideos.length}
              </p>
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next video"
              className="absolute right-2 z-20 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6 sm:p-3"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </main>
    </>
  );
};

export default VideoGallery;