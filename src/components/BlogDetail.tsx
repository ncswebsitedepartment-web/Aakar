// import React, { useMemo } from "react";
// import { Link, useParams } from "react-router-dom";
// import SEO from "../components/SEO";

// import {
//   ArrowLeft,
//   ArrowRight,
//   CalendarDays,
//   Clock,
//   UserRound,
//   Leaf,
//   BookOpen,
//   ChevronRight,
//   CheckCircle2,
// } from "lucide-react";

// import { blogPosts } from "../data/blogData";

// const SITE_URL = "https://aakaraesthetics.com/";
// const BLOG_INDEX_PATH = "/blogs";
// const BlogDetail = () => {
//   const { slug } = useParams<{ slug: string }>();

//   /*

//    * ============================================================
//    * FIND BLOG POST
//    * ============================================================
//    */

//   const post = blogPosts.find((item) => item.slug === slug);

//   /*
//    * ============================================================
//    * ARTICLE NOT FOUND
//    * ============================================================
//    */

//   if (!post) {
//     return (
//       <>
//         {/* <SEO
//           page="blogDetail"
//           title="Article Not Found | Aakar Aesthetics"
//           description="The requested blog article could not be found."
//           canonical={`${SITE_URL}/blog/`}
//           robots="index, follow"
//         /> */}
//          <SEO
//           title="Article Not Found | Aakar Aesthetics"
//           description="The requested blog article could not be found."
//           canonical={`${SITE_URL}${BLOG_INDEX_PATH}/`}
//           robots="noindex, follow"
//         />

//         <main className="flex min-h-[65vh] items-center justify-center bg-[#F7FBF3] px-5 py-16">
//           <div className="max-w-lg text-center">
//             <BookOpen className="mx-auto h-14 w-14 text-[#4F873D]" />

//             <h1 className="mt-5 font-serif text-3xl font-semibold text-[#253B20]">
//               Article Not Found
//             </h1>

//             <p className="mt-3 text-sm leading-6 text-gray-500">
//               The article may have been moved or the URL may be incorrect.
//             </p>

//             <Link
//               to="/blog"
//               className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#456D30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#345522]"
//             >
//               <ArrowLeft className="h-4 w-4" />
//               Back to Blog
//             </Link>
//           </div>
//         </main>
//       </>
//     );
//   }

//   /*
//    * ============================================================
//    * RELATED POSTS
//    * ============================================================
//    */

//   const relatedPosts = useMemo(() => {
//     const sameCategory = blogPosts.filter(
//       (item) =>
//         item.slug !== post.slug &&
//         item.category === post.category
//     );

//     const otherCategory = blogPosts.filter(
//       (item) =>
//         item.slug !== post.slug &&
//         item.category !== post.category
//     );

//     return [...sameCategory, ...otherCategory].slice(0, 3);
//   }, [post]);

//   /*
//    * ============================================================
//    * SEO DATA
//    * ============================================================
//    */

//   const seo = post.seo;

//   const seoTitle =
//     seo?.title?.trim() || post.title;

//   const seoDescription =
//     seo?.description?.trim() || post.excerpt;

//   const seoCanonical =
//     seo?.canonical?.trim() ||
//     `${SITE_URL}/blog/${post.slug}`;

//   const seoKeywords =
//     seo?.keywords?.length
//       ? seo.keywords.join(", ")
//       : post.tags.join(", ");

//   const seoOgTitle =
//     seo?.ogTitle?.trim() || seoTitle;

//   const seoOgDescription =
//     seo?.ogDescription?.trim() || seoDescription;

//   const seoTwitterTitle =
//     seo?.twitterTitle?.trim() || seoTitle;

//   const seoTwitterDescription =
//     seo?.twitterDescription?.trim() || seoDescription;

//   const seoRobots =
//     seo?.robots?.trim() || "index, follow";

//   /*
//    * ============================================================
//    * NORMALIZE IMAGE URL
//    * ============================================================
//    */

//   const getImageUrl = (image: string) => {
//     if (!image) return "";

//     const markdownImageMatch = image.match(
//       /^\[.*?\]\((.*?)\)$/
//     );

//     if (markdownImageMatch?.[1]) {
//       return markdownImageMatch[1];
//     }

//     if (
//       image.startsWith("http://") ||
//       image.startsWith("https://")
//     ) {
//       return image;
//     }

//     if (image.startsWith("/")) {
//       return `${SITE_URL}${image}`;
//     }

//     return `${SITE_URL}/${image}`;
//   };

//   /*
//    * ============================================================
//    * IMAGE URLS
//    * ============================================================
//    */

//   const imageUrl = getImageUrl(post.image);

//   const seoImage = getImageUrl(
//     seo?.ogImage || post.image
//   );

//   /*
//    * ============================================================
//    * INLINE CONTENT RENDERER
//    * ============================================================
//    */

//   const renderInlineContent = (text: string) => {
//     const parts: React.ReactNode[] = [];

//     const regex =
//       /(\*\*[^\*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

//     const matches = text.split(regex);

//     matches.forEach((part, index) => {
//       if (!part) return;

//       /*
//        * Bold text
//        */

//       if (
//         part.startsWith("**") &&
//         part.endsWith("**")
//       ) {
//         parts.push(
//           <strong
//             key={index}
//             className="font-semibold text-[#253B20]"
//           >
//             {part.slice(2, -2)}
//           </strong>
//         );

//         return;
//       }

//       /*
//        * Markdown link
//        */

//       const linkMatch = part.match(
//         /^\[([^\]]+)\]\(([^)]+)\)$/
//       );

//       if (linkMatch) {
//         const [, label, url] = linkMatch;

//         const renderedLabel = label
//           .split(/(\*\*[^\*]+\*\*)/g)
//           .map((item, labelIndex) => {
//             if (
//               item.startsWith("**") &&
//               item.endsWith("**")
//             ) {
//               return (
//                 <strong key={labelIndex}>
//                   {item.slice(2, -2)}
//                 </strong>
//               );
//             }

//             return item;
//           });

//         parts.push(
//           <a
//             key={index}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="font-semibold text-[#456D30] underline decoration-[#456D30]/30 underline-offset-2 transition hover:text-[#2E501E] hover:decoration-[#2E501E]"
//           >
//             {renderedLabel}
//           </a>
//         );

//         return;
//       }

//       parts.push(
//         <React.Fragment key={index}>
//           {part}
//         </React.Fragment>
//       );
//     });

//     return parts;
//   };

//   /*
//    * ============================================================
//    * ARTICLE HEADINGS
//    * ============================================================
//    */

//   const articleHeadings = useMemo(() => {
//     return post.content
//       .filter((item) => item.startsWith("## "))
//       .map((item) =>
//         item.replace(/^##\s+/, "")
//       );
//   }, [post]);

//   /*
//    * ============================================================
//    * BLOG POST STRUCTURED DATA
//    * ============================================================
//    */

//   const articleSchema = {
//     "@context": "https://schema.org",
//     "@type": "BlogPosting",

//     headline: post.title,

//     description: seoDescription,

//     image: seoImage ? [seoImage] : [],

//     datePublished: post.date,

//     author: {
//       "@type": "Person",
//       name: post.author,
//       url: `${SITE_URL}/doctor`,
//     },

//     publisher: {
//       "@type": "Organization",
//       name: "Aakar Aesthetics",
//       url: `${SITE_URL}/`,
//       logo: {
//         "@type": "ImageObject",
//         url: `${SITE_URL}/Web-Logo.webp`,
//       },
//     },

//     mainEntityOfPage: {
//       "@type": "WebPage",
//       "@id": seoCanonical,
//     },

//     url: seoCanonical,

//     keywords: seoKeywords,

//     articleSection: post.category,

//     inLanguage: "en-IN",
//   };

//   /*
//    * ============================================================
//    * PAGE
//    * ============================================================
//    */

//   return (
//     <>
//       <SEO
//         page="blogDetail"
//         title={seoTitle}
//         description={seoDescription}
//         canonical={seoCanonical}
//         image={seoImage}
//         keywords={seoKeywords}
//         ogTitle={seoOgTitle}
//         ogDescription={seoOgDescription}
//         twitterTitle={seoTwitterTitle}
//         twitterDescription={seoTwitterDescription}
//         robots={seoRobots}
//       />

//       <main className="min-h-screen bg-[#F7FBF3] text-gray-800">

//         {/* ======================================================
//             ARTICLE HERO
//         ====================================================== */}

//         <section className="relative overflow-hidden bg-[#3F720F]">

//           <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

//           <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

//           <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">

//             {/* Breadcrumb */}

//             <nav
//               aria-label="Breadcrumb"
//               className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/70"
//             >
//               <Link
//                 to="/"
//                 className="transition hover:text-white"
//               >
//                 Home
//               </Link>

//               <ChevronRight className="h-3.5 w-3.5" />

//               <Link
//                 to="/blog"
//                 className="transition hover:text-white"
//               >
//                 Blog
//               </Link>

//               <ChevronRight className="h-3.5 w-3.5" />

//               <span
//                 className="max-w-[250px] truncate text-white sm:max-w-none"
//                 aria-current="page"
//               >
//                 {post.title}
//               </span>
//             </nav>

//             {/* Category */}

//             <div className="mx-auto max-w-4xl text-center">

//               <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
//                 {post.category}
//               </span>

//               <h1 className="mt-5 font-serif text-3xl font-medium leading-[1.15] text-white sm:text-4xl lg:text-5xl xl:text-[54px]">
//                 {post.title}
//               </h1>

//               <div className="mt-7 flex items-center justify-center gap-3">

//                 <span className="h-px w-12 bg-white/60" />

//                 <Leaf
//                   className="h-4 w-4 fill-white text-white"
//                 />

//                 <span className="h-px w-12 bg-white/60" />

//               </div>

//             </div>
//           </div>
//         </section>

//         {/* ======================================================
//             ARTICLE AREA
//         ====================================================== */}

//         <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">

//           <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">

//             {/* MAIN ARTICLE */}

//             <article className="min-w-0">

//               {/* Featured image */}

//               <div className="overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white shadow-sm">

//               <img
//                   src={post.image}
//                   alt={post.title}
//                   className="w-full h-auto object-cover"
//                   loading="eager"
//                   decoding="async"
//                 />

//               </div>

//               {/* Article body */}

//               <div className="mt-8 rounded-2xl border border-[#456D30]/10 bg-white p-5 shadow-sm sm:p-8 lg:p-10">

//                 <div className="article-content">

//                   {post.content.map(
//                     (content, index) => {

//                       {/* SECTION HEADING */}

//                       if (content.startsWith("## ")) {
//                         const heading =
//                           content.replace(
//                             /^##\s+/,
//                             ""
//                           );

//                         return (
//                           <div
//                             key={index}
//                             className="mt-12 first:mt-0"
//                           >

//                             <div className="mb-4 flex items-center gap-3">

//                               <span className="h-7 w-1 rounded-full bg-[#D4AF37]" />

//                               <h2 className="font-serif text-2xl font-semibold leading-tight text-[#253B20] sm:text-3xl">
//                                 {renderInlineContent(
//                                   heading
//                                 )}
//                               </h2>

//                             </div>

//                           </div>
//                         );
//                       }

//                       {/* SUBHEADING */}

//                       if (content.startsWith("### ")) {
//                         const heading =
//                           content.replace(
//                             /^###\s+/,
//                             ""
//                           );

//                         return (
//                           <h3
//                             key={index}
//                             className="mb-4 mt-8 font-serif text-xl font-semibold leading-tight text-[#35572B] sm:text-2xl"
//                           >
//                             {renderInlineContent(
//                               heading
//                             )}
//                           </h3>
//                         );
//                       }

//                       {/* BULLET ITEM */}

//                       if (content.startsWith("• ")) {
//                         const bulletText =
//                           content.replace(
//                             /^•\s+/,
//                             ""
//                           );

//                         return (
//                           <div
//                             key={index}
//                             className="my-3 flex items-start gap-3 rounded-xl bg-[#F7FBF3] px-4 py-3"
//                           >

//                             <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#456D30]" />

//                             <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
//                               {renderInlineContent(
//                                 bulletText
//                               )}
//                             </p>

//                           </div>
//                         );
//                       }

//                       {/* EMPTY CONTENT */}

//                       if (!content.trim()) {
//                         return (
//                           <div
//                             key={index}
//                             className="h-2"
//                           />
//                         );
//                       }

//                       {/* NORMAL PARAGRAPH */}

//                       return (
//                         <p
//                           key={index}
//                           className="mb-6 text-[15px] leading-8 text-gray-600 sm:text-base sm:leading-8"
//                         >
//                           {renderInlineContent(
//                             content
//                           )}
//                         </p>
//                       );
//                     }
//                   )}

//                 </div>

//               </div>

//               {/* Back to blog */}

//               <Link
//                 to="/blog"
//                 className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] transition hover:text-[#2E501E]"
//               >
//                 <ArrowLeft className="h-4 w-4" />
//                 Back to All Articles
//               </Link>

//             </article>

//             {/* SIDEBAR */}

//             <aside className="space-y-6">

//               <div className="rounded-2xl border border-[#456D30]/10 bg-white p-6 shadow-sm lg:sticky lg:top-6">

//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F873D]/10">

//                   <BookOpen className="h-6 w-6 text-[#456D30]" />

//                 </div>

//                 <h2 className="mt-4 font-serif text-xl font-semibold text-[#253B20]">
//                   Article Overview
//                 </h2>

//                 <div className="mt-5 space-y-4 text-sm">

//                   <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">

//                     <span className="text-gray-500">
//                       Category
//                     </span>

//                     <span className="max-w-[160px] text-right font-medium text-[#253B20]">
//                       {post.category}
//                     </span>

//                   </div>

//                   <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">

//                     <span className="text-gray-500">
//                       Author
//                     </span>

//                     <span className="text-right font-medium text-[#253B20]">
//                       {post.author}
//                     </span>

//                   </div>

//                   <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">

//                     <span className="text-gray-500">
//                       Published
//                     </span>

//                     <span className="text-right font-medium text-[#253B20]">
//                       {post.date}
//                     </span>

//                   </div>

//                 </div>

//                 <Link
//                   to="/contact"
//                   className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[#456D30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#345522]"
//                 >
//                   Book a Consultation
//                   <ArrowRight className="h-4 w-4" />
//                 </Link>

//                 <p className="mt-3 text-center text-xs leading-5 text-gray-400">
//                   Personalised assessment and advice
//                 </p>

//               </div>

//               {/* Related posts */}

//               {/* {relatedPosts.length > 0 && (
//                 <div className="rounded-2xl border border-[#456D30]/10 bg-white p-6 shadow-sm">

//                   <h2 className="font-serif text-xl font-semibold text-[#253B20]">
//                     Related Articles
//                   </h2>

//                   <div className="mt-5 space-y-4">

//                     {relatedPosts.map((related) => (
//                       <Link
//                         key={related.id}
//                         to={`/blog/${related.slug}`}
//                         className="group block border-b border-gray-100 pb-4 last:border-0 last:pb-0"
//                       >

//                         <p className="text-xs font-medium text-[#4F873D]">
//                           {related.category}
//                         </p>

//                         <h3 className="mt-1 text-sm font-semibold leading-6 text-[#253B20] transition group-hover:text-[#456D30]">
//                           {related.title}
//                         </h3>

//                       </Link>
//                     ))}

//                   </div>

//                 </div>
//               )} */}

//             </aside>

//           </div>
//         </section>

//         {/* FINAL CTA */}

//         <section className="bg-[#1F2925] px-5 py-14 text-center sm:px-8 lg:py-16">

//           <div className="mx-auto max-w-3xl">

//             <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
//               Aakar Aesthetics · Nashik
//             </p>

//             <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
//               Want to Learn More About Your Options?
//             </h2>

//             <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65">
//               Discuss your concerns and treatment options with
//               Dr. Kiran Nerkar during a personalised consultation.
//             </p>

//             <Link
//               to="/contact"
//               className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#456D30] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#345522]"
//             >
//               Contact Aakar Aesthetics
//               <ArrowRight className="h-4 w-4" />
//             </Link>

//           </div>

//         </section>

//         {/* STRUCTURED DATA */}

//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify(articleSchema),
//           }}
//         />

//       </main>
//     </>
//   );
// };

// export default BlogDetail;

import React from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";

import {
  ArrowLeft,
  ArrowRight,
  Leaf,
  BookOpen,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

import { blogPosts } from "../data/blogData";

// No trailing slash here, so `${SITE_URL}/path` never produces "//"
const SITE_URL = "https://aakaraesthetics.com";

// Blog listing URL. Must match your route, seoConfig.blog.canonical and footer link.
const BLOG_INDEX_PATH = "/blogs";

// Where posts are served. Use "" for root-level URLs (/my-post/)
// or "/blog" if your route is /blog/:slug
const POST_PATH_PREFIX = "";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();

  // Find blog post
  const post = blogPosts.find((item) => item.slug === slug);

  // Article not found (no hooks are used below this point, so the early return is safe)
  if (!post) {
    return (
      <>
        <SEO
          title="Article Not Found | Aakar Aesthetics"
          description="The requested blog article could not be found."
          canonical={`${SITE_URL}$/`}
          robots="noindex, follow"
        />

        <main className="flex min-h-[65vh] items-center justify-center bg-[#F7FBF3] px-5 py-16">
          <div className="max-w-lg text-center">
            <BookOpen className="mx-auto h-14 w-14 text-[#4F873D]" />

            <h1 className="mt-5 font-serif text-3xl font-semibold text-[#253B20]">
              Article Not Found
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              The article may have been moved or the URL may be incorrect.
            </p>

            <Link
              to={BLOG_INDEX_PATH}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#456D30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#345522]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </div>
        </main>
      </>
    );
  }

  // SEO data
  const seo = post.seo;

  const seoTitle = seo?.title?.trim() || post.title;

  const seoDescription = seo?.description?.trim() || post.excerpt;

  const seoCanonical =
    seo?.canonical?.trim() ||
    `${SITE_URL}${POST_PATH_PREFIX}/${post.slug}/`;

  const seoKeywords = seo?.keywords?.length
    ? seo.keywords.join(", ")
    : post.tags.join(", ");

  const seoOgTitle = seo?.ogTitle?.trim() || seoTitle;

  const seoOgDescription = seo?.ogDescription?.trim() || seoDescription;

  const seoTwitterTitle = seo?.twitterTitle?.trim() || seoTitle;

  const seoTwitterDescription =
    seo?.twitterDescription?.trim() || seoDescription;

  const seoRobots = seo?.robots?.trim() || "index, follow";

  // Normalize image URL
  const getImageUrl = (image: string) => {
    if (!image) return "";

    const markdownImageMatch = image.match(/^\[.*?\]\((.*?)\)$/);

    if (markdownImageMatch?.[1]) {
      return markdownImageMatch[1];
    }

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    if (image.startsWith("/")) {
      return `${SITE_URL}${image}`;
    }

    return `${SITE_URL}/${image}`;
  };

  const seoImage = getImageUrl(seo?.ogImage || post.image);

  // Inline content renderer (bold + markdown links)
  const renderInlineContent = (text: string) => {
    const parts: React.ReactNode[] = [];

    const regex = /(\*\*[^\*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

    const matches = text.split(regex);

    matches.forEach((part, index) => {
      if (!part) return;

      // Bold text
      if (part.startsWith("**") && part.endsWith("**")) {
        parts.push(
          <strong key={index} className="font-semibold text-[#253B20]">
            {part.slice(2, -2)}
          </strong>
        );

        return;
      }

      // Markdown link
      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

      if (linkMatch) {
        const [, label, url] = linkMatch;

        const renderedLabel = label
          .split(/(\*\*[^\*]+\*\*)/g)
          .map((item, labelIndex) => {
            if (item.startsWith("**") && item.endsWith("**")) {
              return <strong key={labelIndex}>{item.slice(2, -2)}</strong>;
            }

            return item;
          });

        parts.push(
          <a
            key={index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#456D30] underline decoration-[#456D30]/30 underline-offset-2 transition hover:text-[#2E501E] hover:decoration-[#2E501E]"
          >
            {renderedLabel}
          </a>
        );

        return;
      }

      parts.push(<React.Fragment key={index}>{part}</React.Fragment>);
    });

    return parts;
  };

  // Blog post structured data
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: seoDescription,
    image: seoImage ? [seoImage] : [],
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.author,
      url: `${SITE_URL}/doctor/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Aakar Aesthetics",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/Web-Logo.webp`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": seoCanonical,
    },
    url: seoCanonical,
    keywords: seoKeywords,
    articleSection: post.category,
    inLanguage: "en-IN",
  };

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={seoCanonical}
        image={seoImage}
        keywords={seoKeywords}
        ogTitle={seoOgTitle}
        ogDescription={seoOgDescription}
        twitterTitle={seoTwitterTitle}
        twitterDescription={seoTwitterDescription}
        robots={seoRobots}
      />

      <main className="min-h-screen bg-[#F7FBF3] text-gray-800">
        {/* ARTICLE HERO */}
        <section className="relative overflow-hidden bg-[#3F720F]">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/70"
            >
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>

              <ChevronRight className="h-3.5 w-3.5" />

              <Link
                to={BLOG_INDEX_PATH}
                className="transition hover:text-white"
              >
                Blog
              </Link>

              <ChevronRight className="h-3.5 w-3.5" />

              <span
                className="max-w-[250px] truncate text-white sm:max-w-none"
                aria-current="page"
              >
                {post.title}
              </span>
            </nav>

            {/* Category + title */}
            <div className="mx-auto max-w-4xl text-center">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
                {post.category}
              </span>

              <h1 className="mt-5 font-serif text-3xl font-medium leading-[1.15] text-white sm:text-4xl lg:text-5xl xl:text-[54px]">
                {post.title}
              </h1>

              <div className="mt-7 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-white/60" />

                <Leaf className="h-4 w-4 fill-white text-white" />

                <span className="h-px w-12 bg-white/60" />
              </div>
            </div>
          </div>
        </section>

        {/* ARTICLE AREA */}
        <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
            {/* MAIN ARTICLE */}
            <article className="min-w-0">
              {/* Featured image */}
              <div className="overflow-hidden rounded-2xl border border-[#456D30]/10 bg-white shadow-sm">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-auto w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Article body */}
              <div className="mt-8 rounded-2xl border border-[#456D30]/10 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <div className="article-content">
                  {post.content.map((content, index) => {
                    // Section heading
                    if (content.startsWith("## ")) {
                      const heading = content.replace(/^##\s+/, "");

                      return (
                        <div key={index} className="mt-12 first:mt-0">
                          <div className="mb-4 flex items-center gap-3">
                            <span className="h-7 w-1 rounded-full bg-[#D4AF37]" />

                            <h2 className="font-serif text-2xl font-semibold leading-tight text-[#253B20] sm:text-3xl">
                              {renderInlineContent(heading)}
                            </h2>
                          </div>
                        </div>
                      );
                    }

                    // Subheading
                    if (content.startsWith("### ")) {
                      const heading = content.replace(/^###\s+/, "");

                      return (
                        <h3
                          key={index}
                          className="mb-4 mt-8 font-serif text-xl font-semibold leading-tight text-[#35572B] sm:text-2xl"
                        >
                          {renderInlineContent(heading)}
                        </h3>
                      );
                    }

                    // Bullet item
                    if (content.startsWith("• ")) {
                      const bulletText = content.replace(/^•\s+/, "");

                      return (
                        <div
                          key={index}
                          className="my-3 flex items-start gap-3 rounded-xl bg-[#F7FBF3] px-4 py-3"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#456D30]" />

                          <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                            {renderInlineContent(bulletText)}
                          </p>
                        </div>
                      );
                    }

                    // Empty content
                    if (!content.trim()) {
                      return <div key={index} className="h-2" />;
                    }

                    // Normal paragraph
                    return (
                      <p
                        key={index}
                        className="mb-6 text-[15px] leading-8 text-gray-600 sm:text-base sm:leading-8"
                      >
                        {renderInlineContent(content)}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* Back to blog */}
              <Link
                to={BLOG_INDEX_PATH}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#456D30] transition hover:text-[#2E501E]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Articles
              </Link>
            </article>

            {/* SIDEBAR */}
            <aside className="space-y-6">
              <div className="rounded-2xl border border-[#456D30]/10 bg-white p-6 shadow-sm lg:sticky lg:top-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4F873D]/10">
                  <BookOpen className="h-6 w-6 text-[#456D30]" />
                </div>

                <h2 className="mt-4 font-serif text-xl font-semibold text-[#253B20]">
                  Article Overview
                </h2>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
                    <span className="text-gray-500">Category</span>

                    <span className="max-w-[160px] text-right font-medium text-[#253B20]">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
                    <span className="text-gray-500">Author</span>

                    <span className="text-right font-medium text-[#253B20]">
                      {post.author}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
                    <span className="text-gray-500">Published</span>

                    <span className="text-right font-medium text-[#253B20]">
                      {post.date}
                    </span>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[#456D30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#345522]"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <p className="mt-3 text-center text-xs leading-5 text-gray-400">
                  Personalised assessment and advice
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#1F2925] px-5 py-14 text-center sm:px-8 lg:py-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              Aakar Aesthetics · Nashik
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Want to Learn More About Your Options?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65">
              Discuss your concerns and treatment options with Dr. Kiran Nerkar
              during a personalised consultation.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#456D30] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#345522]"
            >
              Contact Aakar Aesthetics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* STRUCTURED DATA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
      </main>
    </>
  );
};

export default BlogDetail;