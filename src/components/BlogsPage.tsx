
import React, { useMemo, useState } from "react";
import { PageView, BlogPost } from "../types";
import { blogPosts } from "../data/blogData";
import { doctorProfile } from "../data/siteData";

import {
  BookOpen,
  Search,
  Clock,
  User,
  Calendar,
  ChevronRight,
  ArrowRight,
  X,
  Tag,
  CheckCircle2,
} from "lucide-react";

interface BlogsPageProps {
  setActivePage: (page: PageView) => void;
  onOpenAppointment: () => void;
}

export const BlogsPage: React.FC<BlogsPageProps> = ({
  setActivePage,
  onOpenAppointment,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  /*
   * Generate categories automatically from blogData.ts
   */
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(blogPosts.map((post) => post.category))
    );

    return ["All", ...uniqueCategories];
  }, []);

  /*
   * Filter blogs
   */
  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" ||
        post.category === selectedCategory;

      if (!query) {
        return matchesCategory;
      }

      const searchableText = [
        post.title,
        post.excerpt,
        post.category,
        post.author,
        ...(post.tags || []),
        ...(post.content || []),
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableText.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  /*
   * Open article
   */
  const openArticle = (post: BlogPost) => {
    setActiveArticle(post);

    // Prevent background page scrolling
    document.body.style.overflow = "hidden";
  };

  /*
   * Close article
   */
  const closeArticle = () => {
    setActiveArticle(null);

    // Restore scrolling
    document.body.style.overflow = "";
  };

  /*
   * Reset filters
   */
  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#F9F8F3] pb-16 text-gray-800">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#161d1f] via-[#222e31] to-[#161d1f] px-4 pb-20 pt-16 text-white sm:px-6 lg:px-8">

        <div className="mx-auto max-w-7xl">

          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#D4AF37]">

            <button
              type="button"
              onClick={() => setActivePage("home")}
              className="transition hover:text-white"
            >
              Home
            </button>

            <ChevronRight className="h-3 w-3 text-white/40" />

            <span className="text-white/80">
              Plastic Surgery Insights & Blogs
            </span>

          </div>

          {/* Hero content */}
          <div className="max-w-4xl space-y-5">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#456D30]/30 px-3 py-1.5 text-xs font-semibold text-[#D4AF37]">
              <BookOpen className="h-4 w-4" />

              <span>
                Medical Knowledge Base & Patient Guides
              </span>
            </div>

            <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Plastic Surgery{" "}
              <span className="italic text-[#D4AF37]">
                Insights & Articles
              </span>
            </h1>

            <p className="max-w-3xl text-sm font-light leading-relaxed text-gray-300 sm:text-base">
              Explore educational articles about plastic surgery,
              facial aesthetics, body contouring, recovery and
              treatment options, authored by Dr. Kiran Nerkar.
            </p>

          </div>

        </div>
      </section>

      {/* =========================================================
          SEARCH + FILTER
      ========================================================= */}
      <section className="relative z-20 mx-auto -mt-7 max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-xl sm:p-6">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            {/* Categories */}
            <div className="flex flex-wrap gap-2">

              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === category
                      ? "bg-[#456D30] text-white shadow-sm"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}

            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">

              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full rounded-full border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#456D30] focus:ring-2 focus:ring-[#456D30]/20"
              />

            </div>

          </div>

          {/* Result count */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-4">

            <p className="text-xs text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {filteredPosts.length}
              </span>{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </p>

            {(searchQuery || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#456D30] hover:underline"
              >
                Clear filters
              </button>
            )}

          </div>

        </div>

      </section>

      {/* =========================================================
          BLOG POSTS
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {filteredPosts.length === 0 ? (

          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">

            <BookOpen className="mx-auto h-10 w-10 text-gray-300" />

            <h2 className="mt-4 font-serif text-xl font-bold text-gray-800">
              No Articles Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try a different search term or category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#456D30] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#345522]"
            >
              View All Articles
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

            {filteredPosts.map((post) => (

              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* IMAGE */}
                <button
                  type="button"
                  onClick={() => openArticle(post)}
                  className="relative block h-56 w-full overflow-hidden bg-gray-900 text-left"
                  aria-label={`Read ${post.title}`}
                >

                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4">
                    <span className="rounded-md bg-[#456D30] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#D4AF37] shadow-md">
                      {post.category}
                    </span>
                  </div>

                </button>

                {/* BODY */}
                <div className="flex flex-1 flex-col p-6">

                  {/* Date / Read time */}
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-500">

                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#456D30]" />
                      {post.date}
                    </span>

                    <span>•</span>

                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#456D30]" />
                      {post.readTime}
                    </span>

                  </div>

                  {/* TITLE */}
                  <button
                    type="button"
                    onClick={() => openArticle(post)}
                    className="mt-4 text-left"
                  >
                    <h2 className="font-serif text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-[#456D30]">
                      {post.title}
                    </h2>
                  </button>

                  {/* EXCERPT */}
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
                    {post.excerpt}
                  </p>

                  {/* TAGS */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-medium text-gray-600"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* FOOTER */}
                  <div className="mt-auto border-t border-gray-100 pt-5">

                    <div className="flex items-center justify-between gap-3">

                      <div className="flex min-w-0 items-center gap-2">

                        {doctorProfile?.image ? (
                          <img
                            src={doctorProfile.image}
                            alt={post.author}
                            className="h-8 w-8 shrink-0 rounded-full border border-[#D4AF37] object-cover"
                          />
                        ) : (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#456D30]/10">
                            <User className="h-4 w-4 text-[#456D30]" />
                          </div>
                        )}

                        <span className="truncate text-xs font-medium text-gray-700">
                          {post.author}
                        </span>

                      </div>

                      <button
                        type="button"
                        onClick={() => openArticle(post)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#456D30] transition hover:text-[#345522]"
                      >
                        Read Article
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                    </div>

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

      {/* =========================================================
          FEATURED PROCEDURE
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#161d1f] to-[#222e31] p-8 text-white shadow-xl md:flex-row">

          <div className="space-y-2 text-center md:text-left">

            <span className="rounded-md bg-[#456D30] px-2.5 py-1 text-[10px] font-bold uppercase text-[#D4AF37]">
              Featured Procedure Guide
            </span>

            <h3 className="font-serif text-2xl font-bold">
              Buccal Fat Pad Reduction Guide
            </h3>

            <p className="max-w-xl text-xs font-light leading-relaxed text-gray-300">
              Learn about cheek contouring, treatment considerations,
              recovery and suitability for buccal fat pad reduction.
            </p>

          </div>

          <button
            type="button"
            onClick={() => setActivePage("buccal-fat")}
            className="flex shrink-0 items-center gap-2 rounded-full bg-[#456D30] px-6 py-3 text-xs font-semibold text-white shadow-md transition hover:bg-[#36671c]"
          >
            Explore Buccal Fat Guide
            <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
          </button>

        </div>

      </section>

      {/* =========================================================
          ARTICLE MODAL
      ========================================================= */}
      {activeArticle && (

        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeArticle();
            }
          }}
        >

          <div className="relative flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={closeArticle}
              aria-label="Close article"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            {/* ARTICLE IMAGE */}
            <div className="relative h-56 shrink-0 bg-gray-900 sm:h-72 lg:h-80">

              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-8 sm:right-8">

                <span className="inline-block rounded-md bg-[#456D30] px-3 py-1 text-[10px] font-bold uppercase text-[#D4AF37]">
                  {activeArticle.category}
                </span>

                <h1 className="mt-3 max-w-3xl font-serif text-2xl font-bold leading-tight sm:text-3xl">
                  {activeArticle.title}
                </h1>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-300">

                  <span>
                    By {activeArticle.author}
                  </span>

                  <span>•</span>

                  <span>
                    {activeArticle.date}
                  </span>

                  <span>•</span>

                  <span>
                    {activeArticle.readTime}
                  </span>

                </div>

              </div>

            </div>

            {/* SCROLLABLE CONTENT */}
            <div className="overflow-y-auto">

              <div className="space-y-7 p-5 sm:p-8 lg:p-10">

                {/* INTRO */}
                <div className="rounded-r-xl border-l-4 border-[#456D30] bg-[#F9F8F3] px-5 py-4">

                  <p className="text-sm font-medium leading-7 text-gray-800">
                    {activeArticle.excerpt}
                  </p>

                </div>

                {/* CONTENT */}
                <div className="space-y-6">

                  {activeArticle.content.map((paragraph, index) => (

                    <div
                      key={index}
                      className="border-b border-gray-100 pb-6 last:border-b-0"
                    >

                      <div className="mb-2 flex items-start gap-3">

                        <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#456D30]/10">
                          <CheckCircle2 className="h-4 w-4 text-[#456D30]" />
                        </div>

                        <p className="text-sm font-medium leading-7 text-gray-700 sm:text-base">
                          {paragraph}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

                {/* TAGS */}
                {activeArticle.tags &&
                  activeArticle.tags.length > 0 && (
                    <div className="border-t border-gray-100 pt-6">

                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-[#456D30]" />

                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                          Topics
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">

                        {activeArticle.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-gray-100 px-3 py-1.5 text-[11px] font-medium text-gray-600"
                          >
                            #{tag}
                          </span>
                        ))}

                      </div>

                    </div>
                  )}

                {/* AUTHOR */}
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-[#F9F8F3] p-6 sm:flex-row">

                  {doctorProfile?.image ? (
                    <img
                      src={doctorProfile.image}
                      alt={doctorProfile.name}
                      className="h-16 w-16 shrink-0 rounded-full border-2 border-[#D4AF37] object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#456D30]/10">
                      <User className="h-7 w-7 text-[#456D30]" />
                    </div>
                  )}

                  <div className="text-center sm:text-left">

                    <h3 className="font-serif text-base font-bold text-gray-900">
                      {doctorProfile.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#456D30]">
                      {doctorProfile.title}
                    </p>

                    <p className="mt-1 text-xs font-light leading-5 text-gray-600">
                      M.Ch Plastic Surgery • Founder at Aakar Aesthetics,
                      Nashik.
                    </p>

                  </div>

                </div>

                {/* CTA */}
                <div className="border-t border-gray-100 pt-6 text-center">

                  <button
                    type="button"
                    onClick={() => {
                      closeArticle();
                      onOpenAppointment();
                    }}
                    className="rounded-full bg-[#456D30] px-7 py-3.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#36671c]"
                  >
                    Schedule Consultation with Dr. Kiran Nerkar
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default BlogsPage;
