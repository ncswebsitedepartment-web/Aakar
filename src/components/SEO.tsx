
// // import React from "react";
// // import { Helmet } from "react-helmet-async";
// // import { seoConfig, type SeoPage } from "../seo/seoConfig";

// // interface SEOProps {
// //   page: SeoPage;
// // }

// // const SEO: React.FC<SEOProps> = ({ page }) => {
// //   const seo = seoConfig[page];

// //   return (
// //     <Helmet>
// //       <title>{seo.title}</title>

// //       <meta
// //         name="description"
// //         content={seo.description}
// //       />

// //       <link
// //         rel="canonical"
// //         href={seo.canonical}
// //       />

// //       <meta
// //         name="robots"
// //         content="index, follow"
// //       />

// //       <meta property="og:title" content={seo.title} />
// //       <meta
// //         property="og:description"
// //         content={seo.description}
// //       />
// //       <meta property="og:url" content={seo.canonical} />
// //       <meta property="og:type" content="website" />

// //       <meta
// //         name="twitter:card"
// //         content="summary"
// //       />
// //       <meta name="twitter:title" content={seo.title} />
// //       <meta
// //         name="twitter:description"
// //         content={seo.description}
// //       />
// //     </Helmet>
// //   );
// // };

// // export default SEO;

// import React from "react";
// import { Head } from "vite-react-ssg";
// import { seoConfig, type SeoPage } from "../seo/seoConfig";

// interface SEOProps {
//   page: SeoPage;
// }

// const SEO: React.FC<SEOProps> = ({ page }) => {
//   const seo = seoConfig[page];

//   return (
//     <Head>
//       <title>{seo.title}</title>
//       <meta name="description" content={seo.description} />
//       <link rel="canonical" href={seo.canonical} />
//       <meta name="robots" content="index, follow" />

//       <meta property="og:title" content={seo.title} />
//       <meta property="og:description" content={seo.description} />
//       <meta property="og:url" content={seo.canonical} />
//       <meta property="og:type" content="website" />

//       <meta name="twitter:card" content="summary" />
//       <meta name="twitter:title" content={seo.title} />
//       <meta name="twitter:description" content={seo.description} />
//     </Head>
//   );
// };

// export default SEO;
import React from "react";
import { Head } from "vite-react-ssg";
import { seoConfig, type SeoPage } from "../seo/seoConfig";

const SITE_URL = "https://aakaraesthetics.com";

interface SEOProps {
  page?: SeoPage;
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  robots?: string;
}

// removes double slashes and guarantees one trailing slash
const normalize = (url: string) => {
  const clean = url.replace(/([^:]\/)\/+/g, "$1");
  return clean.endsWith("/") ? clean : `${clean}/`;
};

const SEO: React.FC<SEOProps> = (props) => {
  const base = props.page ? seoConfig[props.page] : undefined;

  const title = props.title ?? base?.title;
  const description = props.description ?? base?.description;
  const rawCanonical = props.canonical ?? base?.canonical;

  if (!title || !description || !rawCanonical) {
    throw new Error(`SEO: missing title/description/canonical (page="${props.page}")`);
  }
  const GA_ID = "G-NVWW1KW219";
  const GSC_VERIFICATION = "1FhcRDSG5oTwMfGZSywHjegh-xmQ9WlKimBPj3nyQAc";
  // <meta name="google-site-verification" content="1FhcRDSG5oTwMfGZSywHjegh-xmQ9WlKimBPj3nyQAc" />
  const canonical = normalize(rawCanonical);
  const robots = props.robots ?? "index, follow";
  const ogTitle = props.ogTitle ?? title;
  const ogDescription = props.ogDescription ?? description;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {props.keywords && <meta name="keywords" content={props.keywords} />}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonical} />

      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      {props.image && <meta property="og:image" content={props.image} />}

      <meta name="twitter:card" content={props.image ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={props.twitterTitle ?? title} />
      <meta name="twitter:description" content={props.twitterDescription ?? description} />
      {props.image && <meta name="twitter:image" content={props.image} />}

      <meta name="google-site-verification" content={GSC_VERIFICATION} />

      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <script>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}  
      </script>
    </Head>
  );
};

export default SEO;