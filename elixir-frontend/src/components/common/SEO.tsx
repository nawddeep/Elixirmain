import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SEOProps } from '../../types';

const defaultSEO = {
  title: 'Elixir Education Group - Where Precision Meets Elegance',
  description: 'Premier education platform offering JEE/NEET coaching through Elixir Institute and international curriculum through Elixir School. Excellence in competitive exam preparation and global education.',
  image: '/images/og-image.jpg',
  url: 'https://elixir-education.com',
  type: 'website' as const,
  keywords: [
    'JEE coaching',
    'NEET preparation',
    'IIT coaching',
    'medical entrance',
    'international school',
    'CBSE',
    'IB curriculum',
    'IGCSE',
    'competitive exams',
    'education',
    'coaching institute',
    'online classes'
  ]
};

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image,
  url,
  type = 'website',
  keywords = []
}) => {
  const seo = {
    title: title ? `${title} | Elixir Education Group` : defaultSEO.title,
    description: description || defaultSEO.description,
    image: image || defaultSEO.image,
    url: url || defaultSEO.url,
    type,
    keywords: [...defaultSEO.keywords, ...keywords]
  };

  // Ensure absolute URL for image
  const absoluteImage = seo.image.startsWith('http') 
    ? seo.image 
    : `${window.location.origin}${seo.image}`;

  // Ensure absolute URL
  const absoluteUrl = seo.url.startsWith('http') 
    ? seo.url 
    : `${window.location.origin}${seo.url}`;

  // Generate structured data based on page type
  const getStructuredData = () => {
    const baseData = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Elixir Education Group",
      "description": seo.description,
      "url": absoluteUrl,
      "logo": `${window.location.origin}/images/logo.png`,
      "image": absoluteImage,
      "sameAs": [
        "https://facebook.com/elixireducation",
        "https://twitter.com/elixireducation",
        "https://instagram.com/elixireducation",
        "https://linkedin.com/company/elixireducation",
        "https://youtube.com/elixireducation"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Education Street",
        "addressLocality": "Mumbai",
        "addressRegion": "Maharashtra",
        "postalCode": "400001",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9876543210",
        "contactType": "customer service",
        "availableLanguage": ["English", "Hindi"]
      },
      "offers": [
        {
          "@type": "Offer",
          "name": "JEE Coaching Program",
          "description": "Comprehensive JEE Main and Advanced preparation",
          "category": "Educational Service"
        },
        {
          "@type": "Offer",
          "name": "NEET Coaching Program", 
          "description": "Complete NEET preparation for medical entrance",
          "category": "Educational Service"
        },
        {
          "@type": "Offer",
          "name": "International Curriculum",
          "description": "CBSE, IB, and IGCSE programs",
          "category": "Educational Service"
        }
      ]
    };

    // Add specific structured data based on page type
    if (type === 'article') {
      return {
        ...baseData,
        "@type": "Article",
        "headline": title,
        "author": {
          "@type": "Organization",
          "name": "Elixir Education Group"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Elixir Education Group",
          "logo": {
            "@type": "ImageObject",
            "url": `${window.location.origin}/images/logo.png`
          }
        },
        "datePublished": new Date().toISOString(),
        "dateModified": new Date().toISOString()
      };
    }

    return baseData;
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords.join(', ')} />
      <meta name="author" content="Elixir Education Group" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={absoluteUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={seo.type} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={seo.title} />
      <meta property="og:url" content={absoluteUrl} />
      <meta property="og:site_name" content="Elixir Education Group" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="hi_IN" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@elixireducation" />
      <meta name="twitter:creator" content="@elixireducation" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={absoluteImage} />
      <meta name="twitter:image:alt" content={seo.title} />
      
      {/* Additional Meta Tags for Education */}
      <meta name="category" content="Education" />
      <meta name="coverage" content="Worldwide" />
      <meta name="distribution" content="Global" />
      <meta name="rating" content="General" />
      <meta name="target" content="Students, Parents, Educators" />
      
      {/* Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="Elixir Education" />
      
      {/* Theme Colors */}
      <meta name="theme-color" content="#0a192f" />
      <meta name="msapplication-TileColor" content="#0a192f" />
      <meta name="msapplication-navbutton-color" content="#0a192f" />
      
      {/* Favicons */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
      
      {/* Preconnect to External Domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://api.elixir.com" />
      
      {/* DNS Prefetch */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      <link rel="dns-prefetch" href="//api.elixir.com" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(getStructuredData())}
      </script>
      
      {/* Additional Structured Data for Courses */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          "name": "JEE Main & Advanced Coaching",
          "description": "Comprehensive coaching program for JEE Main and Advanced examinations",
          "provider": {
            "@type": "EducationalOrganization",
            "name": "Elixir Institute",
            "sameAs": absoluteUrl
          },
          "courseMode": ["online", "offline"],
          "educationalLevel": "Higher Secondary",
          "teaches": ["Physics", "Chemistry", "Mathematics"],
          "timeRequired": "P2Y",
          "offers": {
            "@type": "Offer",
            "category": "Educational Service",
            "availability": "https://schema.org/InStock"
          }
        })}
      </script>
      
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course", 
          "name": "NEET Medical Entrance Coaching",
          "description": "Complete preparation program for NEET medical entrance examination",
          "provider": {
            "@type": "EducationalOrganization",
            "name": "Elixir Institute",
            "sameAs": absoluteUrl
          },
          "courseMode": ["online", "offline"],
          "educationalLevel": "Higher Secondary",
          "teaches": ["Physics", "Chemistry", "Biology"],
          "timeRequired": "P2Y",
          "offers": {
            "@type": "Offer",
            "category": "Educational Service",
            "availability": "https://schema.org/InStock"
          }
        })}
      </script>
      
      {/* Breadcrumb Structured Data */}
      {window.location.pathname !== '/' && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": window.location.origin
              },
              {
                "@type": "ListItem", 
                "position": 2,
                "name": title || "Page",
                "item": absoluteUrl
              }
            ]
          })}
        </script>
      )}
      
      {/* Performance Hints */}
      <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/fonts/poppins.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      
      {/* Security Headers */}
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="DENY" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      
      {/* Cache Control */}
      <meta httpEquiv="Cache-Control" content="public, max-age=31536000" />
      
      {/* Language Alternatives */}
      <link rel="alternate" hrefLang="en" href={absoluteUrl} />
      <link rel="alternate" hrefLang="hi" href={`${absoluteUrl}?lang=hi`} />
      <link rel="alternate" hrefLang="x-default" href={absoluteUrl} />
    </Helmet>
  );
};

// Predefined SEO configurations for common pages
export const seoConfigs = {
  home: {
    title: 'Home',
    description: 'Premier education platform offering JEE/NEET coaching and international curriculum. Where precision meets elegance in education.',
    keywords: ['home', 'education platform', 'coaching institute']
  },
  
  institute: {
    title: 'Elixir Institute - JEE & NEET Coaching',
    description: 'Top-rated JEE and NEET coaching institute with proven track record. Expert faculty, comprehensive study material, and personalized attention.',
    keywords: ['JEE coaching', 'NEET coaching', 'IIT preparation', 'medical entrance']
  },
  
  school: {
    title: 'Elixir School - International Curriculum',
    description: 'Premium international school offering CBSE, IB, and IGCSE curricula. Nurturing global citizens with academic excellence.',
    keywords: ['international school', 'CBSE', 'IB curriculum', 'IGCSE', 'global education']
  },
  
  admin: {
    title: 'Admin Dashboard',
    description: 'Administrative dashboard for Elixir Education Group management.',
    keywords: ['admin', 'dashboard', 'management'],
    type: 'website' as const
  },
  
  inquiries: {
    title: 'Inquiries Management',
    description: 'Manage student inquiries and admissions for Elixir Education Group.',
    keywords: ['inquiries', 'admissions', 'student management'],
    type: 'website' as const
  }
};

export default SEO;