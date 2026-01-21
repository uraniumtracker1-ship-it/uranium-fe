import { Helmet } from "react-helmet-async";
import { SITE_URL } from "../api/uraniumAPI";
import { validateTitle, validateDescription } from "../config/seoConfig";

const SEO = ({ 
  title, 
  description, 
  keywords, 
  path, 
  structuredData,
  ogImage,
  twitterImage,
  author = "Uranium Tracker",
  publishedTime,
  modifiedTime,
  articleSection,
  contentType = "website",
  h1 = ""
}) => {
  // Validate SEO parameters
  const validatedTitle = validateTitle(title);
  const validatedDescription = validateDescription(description);
  const url = `${SITE_URL}${path}`;
  const defaultOgImage = `${SITE_URL}/assets/og-image.jpg`;
  const defaultTwitterImage = `${SITE_URL}/assets/twitter-image.jpg`;

  // Default structured data for website
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Uranium Tracker",
    "alternateName": "Uranium Market Analysis Platform",
    "url": SITE_URL,
    "description": "Real-time uranium market news, stock prices, and investment analysis platform",
    "publisher": {
      "@type": "Organization",
      "name": "Uranium Tracker",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/assets/logo.png`,
        "width": 200,
        "height": 60
      },
      "sameAs": [
        "https://twitter.com/UraniumTracker",
        "https://linkedin.com/company/uranium-tracker"
      ]
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  const finalStructuredData = structuredData || defaultStructuredData;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{validatedTitle}</title>
      <meta name="description" content={validatedDescription} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={url} />
      
      {/* Language and Locale */}
      <html lang="en" />
      <meta httpEquiv="content-language" content="en-US" />
      
      {/* Viewport and Mobile */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
      <meta name="format-detection" content="telephone=no" />
      
      {/* Theme and App */}
      <meta name="theme-color" content="#01b98e" />
      <meta name="application-name" content="Uranium Tracker" />
      
      {/* Open Graph Enhanced */}
      <meta property="og:title" content={validatedTitle} />
      <meta property="og:description" content={validatedDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={contentType} />
      <meta property="og:site_name" content="Uranium Tracker" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image" content={ogImage || defaultOgImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${validatedTitle} - Uranium Tracker`} />
      
      {/* Article specific Open Graph */}
      {contentType === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {contentType === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {contentType === "article" && articleSection && (
        <meta property="article:section" content={articleSection} />
      )}
      {contentType === "article" && (
        <meta property="article:author" content={author} />
      )}
      
      {/* Twitter Enhanced */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@UraniumTracker" />
      <meta name="twitter:creator" content="@UraniumTracker" />
      <meta name="twitter:title" content={validatedTitle} />
      <meta name="twitter:description" content={validatedDescription} />
      <meta name="twitter:image" content={twitterImage || defaultTwitterImage} />
      <meta name="twitter:image:alt" content={`${validatedTitle} - Uranium Tracker`} />
      
      {/* Additional SEO Meta Tags */}
      <meta name="rating" content="general" />
      <meta name="distribution" content="global" />
      <meta name="revisit-after" content="1 day" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(finalStructuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
