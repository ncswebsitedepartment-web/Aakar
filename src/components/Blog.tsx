import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "./SEO";
import {
  Search,
  CalendarDays,
  Clock,
  ArrowRight,
  Leaf,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { blogPosts, blogCategories } from "../data/blogData";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // 8 articles per page
  // Desktop: 4 cards per row × 2 rows
  const postsPerPage = 8;

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;

      const searchableText = [
        post.title,
        post.excerpt,
        post.category,
        post.author,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        query === "" || searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / postsPerPage)
  );

  const visiblePosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handlePreviousPage = () => {
    setCurrentPage((page) => Math.max(1, page - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((page) => Math.min(totalPages, page + 1));
  };

  return (
    <>
      <SEO page="blog" />

      <main className="min-h-screen bg-[#F7FBF3] text-gray-800">

        {/* =========================================================
            HERO
        ========================================================= */}
        <section className="relative overflow-hidden bg-[#3F720F]">
          <div className="mx-auto grid min-h-[290px] max-w-7xl items-center px-5 py-12 sm:px-8 lg:min-h-[350px] lg:grid-cols-2 lg:px-12">

            {/* HERO CONTENT */}
            <div className="text-center lg:py-10">

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                Aakar Aesthetics · Nashik
              </p>

              <h1 className="mt-4 font-serif text-4xl font-medium text-white sm:text-5xl">
                Our Blog
              </h1>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-white/80" />

                <Leaf
                  className="h-5 w-5 -rotate-12 fill-white text-white"
                />

                <span className="h-px w-16 bg-white/80" />
              </div>

              <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/80">
                Explore educational articles about plastic surgery,
                facial aesthetics, procedures and recovery.
              </p>

            </div>

            {/* HERO ICON */}
            <div className="mt-8 hidden items-center justify-center lg:flex">
              <div className="flex h-52 w-52 items-center justify-center rounded-full border border-white/25 bg-white/10">

                <BookOpen
                  className="h-24 w-24 text-white"
                  strokeWidth={1.1}
                />

              </div>
            </div>

          </div>
        </section>

        {/* =========================================================
            BLOG LIST
        ========================================================= */}
        <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

          <div className="mx-auto max-w-7xl">

            {/* =====================================================
                SECTION HEADER
            ===================================================== */}
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F873D]">
                  Knowledge & Insights
                </p>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#253B20] sm:text-3xl">
                  Latest Articles
                </h2>
              </div>

              {/* SEARCH */}
              {/* <div className="relative w-full md:max-w-sm">

                <Search
                  className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) =>
                    handleSearchChange(event.target.value)
                  }
                  placeholder="Search articles..."
                  aria-label="Search blog articles"
                  className="w-full rounded-full border border-[#456D30]/15 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#456D30]"
                />

              </div> */}

            </div>

            {/* =====================================================
                CATEGORY FILTERS
            ===================================================== */}
            <div className="mt-7 flex flex-wrap gap-2">

              {blogCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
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

            {/* =====================================================
                ARTICLE CARDS
            ===================================================== */}
            {visiblePosts.length > 0 ? (

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                {visiblePosts.map((post) => (

                  <article
                    key={post.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >

                    {/* =================================================
                        CARD IMAGE
                    ================================================= */}
                    <Link
                      to={`/${post.slug}/`}
                      className="block aspect-[4/3] shrink-0 overflow-hidden bg-[#E9EEE3]"
                    >

                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                    </Link>

                    {/* =================================================
                        CARD CONTENT
                    ================================================= */}
                    <div className="flex flex-1 flex-col p-5">

                      {/* CATEGORY */}
                      <span className="inline-block w-fit rounded-full bg-[#4F873D]/10 px-3 py-1 text-xs font-medium text-[#456D30]">
                        {post.category}
                      </span>

                      {/* =================================================
                          TITLE
                          Fixed/minimum height keeps cards aligned.
                      ================================================= */}
                      <h3 className="mt-4 min-h-[84px] line-clamp-3 font-serif text-xl font-semibold leading-snug text-[#253B20]">

                        <Link
                          to={`/${post.slug}/`}
                          className="transition hover:text-[#456D30]"
                        >
                          {post.title}
                        </Link>

                      </h3>

                      {/* =================================================
                          EXCERPT
                          Fixed/minimum height keeps cards aligned.
                      ================================================= */}
                      <p className="mt-3 min-h-[72px] line-clamp-3 text-sm leading-6 text-gray-500">
                        {post.excerpt}
                      </p>

                      {/* =================================================
                          DATE + READ TIME
                      ================================================= */}
                      <div className="mt-5 flex min-h-[40px] flex-wrap content-start gap-x-4 gap-y-2 text-xs text-gray-500">

                        <span className="flex items-center gap-1.5">

                          <CalendarDays
                            className="h-4 w-4 shrink-0 text-[#4F873D]"
                          />

                          {post.date}

                        </span>

                  

                      </div>

                      {/* =================================================
                          READ ARTICLE
                          mt-auto pushes this to the bottom of every card.
                      ================================================= */}
                      <div className="mt-auto border-t border-gray-100 pt-4">

                        <Link
                          to={`/${post.slug}/`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] transition hover:text-[#2E501E]"
                        >

                          Read Article

                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />

                        </Link>

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            ) : (

              /* =====================================================
                 NO RESULTS
              ===================================================== */
              <div className="mt-8 rounded-2xl border border-[#456D30]/10 bg-white px-5 py-14 text-center">

                <BookOpen className="mx-auto h-10 w-10 text-[#4F873D]" />

                <h3 className="mt-4 font-serif text-xl font-semibold text-[#253B20]">
                  No articles found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try a different search term or category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                    setCurrentPage(1);
                  }}
                  className="mt-5 rounded-full bg-[#456D30] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#345522]"
                >
                  View All Articles
                </button>

              </div>

            )}

            {/* =========================================================
                PAGINATION
            ========================================================= */}
            {totalPages > 1 && (

              <div className="mt-10 flex items-center justify-center gap-2">

                {/* PREVIOUS */}
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={handlePreviousPage}
                  aria-label="Previous page"
                  className="rounded-full border border-[#456D30]/20 bg-white p-3 text-[#456D30] transition hover:bg-[#456D30] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#456D30]"
                >

                  <ChevronLeft className="h-4 w-4" />

                </button>

                {/* PAGE NUMBERS */}
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (

                  <button
                    type="button"
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    aria-current={
                      currentPage === page ? "page" : undefined
                    }
                    className={`h-10 min-w-10 rounded-full px-3 text-sm font-semibold transition ${
                      currentPage === page
                        ? "bg-[#456D30] text-white"
                        : "border border-[#456D30]/20 bg-white text-[#456D30] hover:bg-[#456D30] hover:text-white"
                    }`}
                  >
                    {page}
                  </button>

                ))}

                {/* NEXT */}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={handleNextPage}
                  aria-label="Next page"
                  className="rounded-full border border-[#456D30]/20 bg-white p-3 text-[#456D30] transition hover:bg-[#456D30] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#456D30]"
                >

                  <ChevronRight className="h-4 w-4" />

                </button>

              </div>

            )}

          </div>

        </section>

        {/* =========================================================
            CTA
        ========================================================= */}
        <section className="bg-[#1F2925] px-5 py-14 text-center sm:px-8 lg:py-16">

          <div className="mx-auto max-w-3xl">

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              Aakar Aesthetics · Nashik
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Have Questions About a Procedure?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65">
              Arrange a consultation with Dr. Kiran Nerkar to
              discuss your concerns, treatment options and
              individual suitability.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#456D30] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#345522]"
            >

              Request a Consultation

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

        </section>

      </main>
    </>
  );
};

export default Blog;