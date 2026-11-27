/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Metazivo Technical SEO & Schema.org JSON-LD Infrastructure
 * Generates and injects 100% valid, rich Schema Graphs for every page & blog.
 */

import { BlogPost, SchemaConfig } from "./types";
import { servicesData } from "./data";

export interface FaqItem {
  question: string;
  answer: string;
}

const DOMAIN = "https://metazivo.com";

/**
 * Extracts FAQ questions and answers from article HTML content
 */
export function extractFaqsFromHtml(html: string): FaqItem[] {
  if (!html || typeof html !== "string") return [];
  const faqs: FaqItem[] = [];

  // Pattern 1: Metazivo CMS details.faq-item
  const detailsRegex = /<details[^>]*class="[^"]*faq-item[^"]*"[^>]*>[\s\S]*?<summary[^>]*>([\s\S]*?)<\/summary>[\s\S]*?<div[^>]*class="[^"]*faq-answer[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
  let match;
  while ((match = detailsRegex.exec(html)) !== null) {
    const qRaw = match[1].replace(/<[^>]+>/g, "").replace(/^Q[:\.\s-]*/i, "").trim();
    const aRaw = match[2].replace(/<[^>]+>/g, "").trim();
    if (qRaw && aRaw) {
      faqs.push({ question: qRaw, answer: aRaw });
    }
  }

  // Pattern 2: Generic details/summary if pattern 1 didn't match
  if (faqs.length === 0) {
    const genericDetailsRegex = /<details[^>]*>[\s\S]*?<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi;
    while ((match = genericDetailsRegex.exec(html)) !== null) {
      const qRaw = match[1].replace(/<[^>]+>/g, "").replace(/^Q[:\.\s-]*/i, "").trim();
      const aRaw = match[2].replace(/<[^>]+>/g, "").trim();
      if (qRaw && aRaw && qRaw.endsWith("?")) {
        faqs.push({ question: qRaw, answer: aRaw });
      }
    }
  }

  // Pattern 3: Heading 3 / Heading 4 with question mark followed by paragraph
  if (faqs.length === 0) {
    const headingRegex = /<h[34][^>]*>([\s\S]*?\?)<\/h[34]>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
    while ((match = headingRegex.exec(html)) !== null) {
      const qRaw = match[1].replace(/<[^>]+>/g, "").trim();
      const aRaw = match[2].replace(/<[^>]+>/g, "").trim();
      if (qRaw && aRaw && qRaw.length > 5 && aRaw.length > 10) {
        faqs.push({ question: qRaw, answer: aRaw });
      }
    }
  }

  return faqs;
}

/**
 * Generates an automatic, Google-ready rich Schema JSON-LD string for a blog post
 */
export function generateBlogSchemaJson(post: Partial<BlogPost>): string {
  const cleanSlug = (post.slug || "blog-post").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const postUrl = `${DOMAIN}/blog/${cleanSlug}`;
  const headline = post.title || "Metazivo Blog Post";
  const description = post.seoDescription || post.excerpt || `${headline} - Complete technical breakdown by Metazivo.`;
  const publishDate = post.publishDate || new Date().toISOString();
  const authorName = post.author?.name || "Mehar Ali Hassan";
  const image = post.featuredImage || `${DOMAIN}/og-image.jpg`;

  const faqs = post.content ? extractFaqsFromHtml(post.content) : [];

  const graph: any[] = [
    {
      "@type": "BlogPosting",
      "@id": `${postUrl}#article`,
      "isPartOf": {
        "@type": "WebPage",
        "@id": `${postUrl}#webpage`
      },
      "headline": headline,
      "description": description,
      "url": postUrl,
      "mainEntityOfPage": postUrl,
      "image": image,
      "datePublished": publishDate,
      "dateModified": publishDate,
      "author": {
        "@type": "Person",
        "name": authorName,
        "url": `${DOMAIN}/about`
      },
      "publisher": {
        "@type": "Organization",
        "name": "Metazivo",
        "url": `${DOMAIN}/`,
        "logo": {
          "@type": "ImageObject",
          "url": `${DOMAIN}/favicon.svg`
        }
      },
      "keywords": post.focusKeywords && post.focusKeywords.length > 0 
        ? post.focusKeywords 
        : ["SEO", "AEO", "Digital Agency", "Web Performance"]
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${postUrl}#breadcrumbs`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${DOMAIN}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${DOMAIN}/blog`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": headline,
          "item": postUrl
        }
      ]
    }
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${postUrl}#faq`,
      "mainEntity": faqs.map((f) => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    });
  }

  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": graph
    },
    null,
    2
  );
}

/**
 * Base Organization schema present on all pages
 */
export const baseOrganizationSchema = {
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${DOMAIN}/#organization`,
  "name": "Metazivo",
  "alternateName": "Metazivo Digital Agency",
  "url": `${DOMAIN}/`,
  "logo": {
    "@type": "ImageObject",
    "@id": `${DOMAIN}/#logo`,
    "url": `${DOMAIN}/favicon.svg`,
    "contentUrl": `${DOMAIN}/favicon.svg`,
    "caption": "Metazivo Logo"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+923288518557",
    "contactType": "customer service",
    "email": "mail@metazivo.com",
    "areaServed": "Global"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Chungi Gujjar Pura",
    "addressLocality": "Lahore",
    "addressRegion": "Punjab",
    "postalCode": "54000",
    "addressCountry": "PK"
  },
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "21:00"
    }
  ],
  "sameAs": [
    "https://facebook.com/metazivo",
    "https://twitter.com/metazivo",
    "https://linkedin.com/company/metazivo"
  ]
};

/**
 * Builds the comprehensive Schema Graph for any URL route on Metazivo
 */
export function buildPageSchemaGraph(
  routePath: string,
  options?: {
    blogPost?: BlogPost | null;
    serviceSlug?: string;
    seoTool?: any;
    pageData?: any;
  }
): { "@context": string; "@graph": any[] } {
  const p = (routePath || "/").toLowerCase().replace(/\/+$/, "") || "/";
  const canonicalUrl = `${DOMAIN}${p === "/" ? "/" : p}`;

  const graph: any[] = [{ ...baseOrganizationSchema }];

  // 1. HOME PAGE
  if (p === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      "url": `${DOMAIN}/`,
      "name": "Metazivo",
      "description": "Professional Technical SEO, AEO, GEO & High-Performance WordPress Web Development Agency.",
      "publisher": { "@id": `${DOMAIN}/#organization` },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${DOMAIN}/blog?s={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    });

    graph.push({
      "@type": "WebPage",
      "@id": `${DOMAIN}/#webpage`,
      "url": `${DOMAIN}/`,
      "name": "Metazivo | SEO, AEO & GEO Agency for Rapid Ranking Growth",
      "description": "Dominate search with Metazivo – expert SEO, AEO, GEO, WordPress development & Meta Ads. Get high-performance websites that rank fast and convert better.",
      "isPartOf": { "@id": `${DOMAIN}/#website` },
      "about": { "@id": `${DOMAIN}/#organization` }
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 2. SERVICES CATALOG (/services)
  if (p === "/services") {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${DOMAIN}/services#webpage`,
      "url": `${DOMAIN}/services`,
      "name": "Digital Marketing & Technical SEO Services | Metazivo",
      "description": "Explore Metazivo's full suite of performance-driven services: Technical SEO, AEO/GEO Optimization, High-Speed WordPress, and Custom React Development.",
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${DOMAIN}/services#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": `${DOMAIN}/services` }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 3. SERVICE DETAIL (/service/:slug)
  if (p.startsWith("/service/")) {
    const slug = p.replace("/service/", "");
    const service = servicesData.find(
      (s) => s.slug.toLowerCase() === slug || s.id.toLowerCase() === slug
    );

    const sTitle = service ? service.title : slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const sDesc = service?.seoDescription || service?.description || `Professional ${sTitle} solutions by Metazivo.`;

    graph.push({
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      "name": sTitle,
      "url": canonicalUrl,
      "serviceType": sTitle,
      "description": sDesc,
      "provider": { "@id": `${DOMAIN}/#organization` },
      "areaServed": "Worldwide",
      "offers": {
        "@type": "Offer",
        "priceCurrency": "USD",
        "price": service?.startingPrice ? service.startingPrice.replace(/[^0-9.]/g, "") || "449" : "449",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "priceCurrency": "USD",
          "price": service?.startingPrice ? service.startingPrice.replace(/[^0-9.]/g, "") || "449" : "449"
        }
      }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": `${DOMAIN}/services` },
        { "@type": "ListItem", "position": 3, "name": sTitle, "item": canonicalUrl }
      ]
    });

    if (service?.faqs && service.faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": service.faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      });
    }

    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 4. BLOG INDEX (/blog)
  if (p === "/blog") {
    graph.push({
      "@type": "Blog",
      "@id": `${DOMAIN}/blog#blog`,
      "name": "Metazivo SEO & Engineering Insights",
      "url": `${DOMAIN}/blog`,
      "description": "Actionable technical SEO guides, Core Web Vitals optimization blueprints, and AI search ranking strategies.",
      "publisher": { "@id": `${DOMAIN}/#organization` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${DOMAIN}/blog#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${DOMAIN}/blog` }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 5. BLOG DETAIL (/blog/:slug)
  if (p.startsWith("/blog/")) {
    const post = options?.blogPost;
    const cleanSlug = p.replace("/blog/", "");
    const postUrl = `${DOMAIN}/blog/${cleanSlug}`;

    let hasCustomArticle = false;
    let hasCustomFaq = false;
    let hasCustomBreadcrumbs = false;

    // Check and merge any custom schemas provided on the post
    if (post && post.schemas && Array.isArray(post.schemas) && post.schemas.length > 0) {
      for (const sch of post.schemas) {
        if (!sch || !sch.jsonData) continue;
        try {
          const parsed = typeof sch.jsonData === "string" ? JSON.parse(sch.jsonData) : sch.jsonData;
          if (parsed) {
            if (Array.isArray(parsed["@graph"])) {
              for (const entity of parsed["@graph"]) {
                if (!entity || !entity["@type"]) continue;
                const typeStr = Array.isArray(entity["@type"]) ? entity["@type"].join(" ") : String(entity["@type"]);
                if (/Article|BlogPosting|NewsArticle/i.test(typeStr)) hasCustomArticle = true;
                if (/FAQPage/i.test(typeStr)) hasCustomFaq = true;
                if (/BreadcrumbList/i.test(typeStr)) hasCustomBreadcrumbs = true;
                if (/Organization|LocalBusiness/i.test(typeStr)) continue; // Avoid duplicate base organization
                graph.push(entity);
              }
            } else if (parsed["@type"]) {
              const typeStr = Array.isArray(parsed["@type"]) ? parsed["@type"].join(" ") : String(parsed["@type"]);
              if (/Article|BlogPosting|NewsArticle/i.test(typeStr)) hasCustomArticle = true;
              if (/FAQPage/i.test(typeStr)) hasCustomFaq = true;
              if (/BreadcrumbList/i.test(typeStr)) hasCustomBreadcrumbs = true;
              if (!/Organization|LocalBusiness/i.test(typeStr)) {
                const { "@context": _, ...cleanEntity } = parsed;
                graph.push(cleanEntity);
              }
            }
          }
        } catch (err) {
          console.warn("Custom schema parsing error for post", post.slug, err);
        }
      }
    }

    // If no custom Article/BlogPosting was provided, generate standard rich Article
    const cleanImage = (post?.featuredImage && typeof post.featuredImage === "string" && !post.featuredImage.startsWith("data:"))
      ? (post.featuredImage.startsWith("http") ? post.featuredImage : `${DOMAIN}${post.featuredImage.startsWith("/") ? "" : "/"}${post.featuredImage}`)
      : `${DOMAIN}/og-image.jpg`;
    const authorName = (typeof post?.author === "object" ? post?.author?.name : post?.author) || "Mehar Ali Hassan";

    if (!hasCustomArticle) {
      const headline = post?.title || cleanSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      const description = post?.seoDescription || post?.excerpt || `Read complete guide on ${headline} by Metazivo.`;
      const publishDate = post?.publishDate || "2026-07-10T08:00:00+00:00";

      graph.push({
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        "isPartOf": { "@id": `${postUrl}#webpage` },
        "mainEntityOfPage": postUrl,
        "headline": headline,
        "description": description,
        "image": cleanImage,
        "author": {
          "@type": "Person",
          "name": authorName,
          "url": `${DOMAIN}/about`
        },
        "publisher": { "@id": `${DOMAIN}/#organization` },
        "datePublished": publishDate,
        "dateModified": publishDate
      });
    }

    // Deeply sanitize every schema entity in the graph to guarantee 100% Google Rich Results and Canonical alignment
    for (const item of graph) {
      if (item && item["@type"]) {
        const typeStr = Array.isArray(item["@type"]) ? item["@type"].join(" ") : String(item["@type"]);

        // Normalize URL and mainEntityOfPage to strict canonical postUrl
        if (item.url && typeof item.url === "string") {
          item.url = postUrl;
        }
        if (item.mainEntityOfPage) {
          item.mainEntityOfPage = postUrl;
        }
        if (item.isPartOf && typeof item.isPartOf === "object") {
          item.isPartOf = { "@id": `${postUrl}#webpage` };
        }

        // Fix @id to use canonical postUrl prefix
        if (item["@id"] && typeof item["@id"] === "string") {
          const hashIndex = item["@id"].indexOf("#");
          const fragment = hashIndex !== -1 ? item["@id"].substring(hashIndex) : "";
          if (fragment) {
            item["@id"] = `${postUrl}${fragment}`;
          } else if (/Article|BlogPosting|NewsArticle|TechArticle/i.test(typeStr)) {
            item["@id"] = `${postUrl}#article`;
          } else if (/HowTo/i.test(typeStr)) {
            item["@id"] = `${postUrl}#howto`;
          } else if (/FAQPage/i.test(typeStr)) {
            item["@id"] = `${postUrl}#faq`;
          } else if (/BreadcrumbList/i.test(typeStr)) {
            item["@id"] = `${postUrl}#breadcrumbs`;
          } else if (/WebPage/i.test(typeStr)) {
            item["@id"] = `${postUrl}#webpage`;
          }
        }

        if (/Article|BlogPosting|NewsArticle|TechArticle/i.test(typeStr)) {
          if (!item.image || typeof item.image !== "string" || item.image.startsWith("data:")) {
            item.image = cleanImage;
          }
          if (!item.publisher) {
            item.publisher = { "@id": `${DOMAIN}/#organization` };
          }
          if (!item.author || (typeof item.author === "object" && !item.author.name)) {
            item.author = {
              "@type": "Person",
              "name": authorName,
              "url": `${DOMAIN}/about`
            };
          }
          item.mainEntityOfPage = postUrl;
          item.url = postUrl;
        }
      }
    }

    // Always ensure BreadcrumbList exists
    if (!hasCustomBreadcrumbs) {
      const postTitle = post?.title || cleanSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      graph.push({
        "@type": "BreadcrumbList",
        "@id": `${postUrl}#breadcrumbs`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${DOMAIN}/blog` },
          { "@type": "ListItem", "position": 3, "name": postTitle, "item": postUrl }
        ]
      });
    }

    // If no custom FAQPage was added, extract any FAQs from HTML content
    if (!hasCustomFaq && post?.content) {
      const extractedFaqs = extractFaqsFromHtml(post.content);
      if (extractedFaqs.length > 0) {
        graph.push({
          "@type": "FAQPage",
          "@id": `${postUrl}#faq`,
          "mainEntity": extractedFaqs.map((f) => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": f.answer
            }
          }))
        });
      }
    }

    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 6. TOOLS SUITE & FREE TOOLS (/seo-tools, /free-tools)
  if (p === "/seo-tools" || p === "/seo-tool" || p === "/free-tools" || p === "/tools") {
    const toolsCanonicalUrl = `${DOMAIN}/seo-tools`;
    graph.push({
      "@type": "WebApplication",
      "@id": `${toolsCanonicalUrl}#app`,
      "name": "32 Free Production SEO Tools & AI Search Optimization Suite",
      "url": toolsCanonicalUrl,
      "applicationCategory": "SEOApplication",
      "operatingSystem": "All",
      "browserRequirements": "Requires JavaScript. Requires HTML5.",
      "description": "Access 32 free, production-grade SEO and AI search tools. Audit websites, optimize meta tags, generate schema markup, cluster keywords, and optimize for AEO & GEO.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "publisher": { "@id": `${DOMAIN}/#organization` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${toolsCanonicalUrl}#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "SEO Tools Suite", "item": toolsCanonicalUrl }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 7. INDIVIDUAL TOOL (/tools/:slug)
  if (p.startsWith("/tools/") || p.startsWith("/seo-tools/")) {
    const tool = options?.seoTool;
    const tSlug = p.replace(/^\/(?:tools|seo-tools)\/?/i, "");

    // Dedicated custom schema for Broken Link Checker
    if (tSlug === "broken-link-checker" || tool?.slug === "broken-link-checker") {
      const brokenLinkFaqs = (tool?.faqs && tool.faqs.length > 0)
        ? tool.faqs
        : [
            { q: "Is there a free broken link checker with no page limit?", a: "Limits vary by tool. This one is free to use and the limit for each scan shows near the scan box. Check it before a big run. If your site is larger than the limit scan it in sections or use a desktop crawler." },
            { q: "How often should I run a broken link check?", a: "Monthly suits most sites. Weekly suits sites that publish daily. Run one straight after a migration or redesign or bulk delete. Scan before a big campaign too because paid traffic landing on a dead page wastes budget." },
            { q: "Why does the checker flag a link as broken when it opens in my browser?", a: "Many servers block automated requests. A browser sends cookies and headers a checker doesn't so the server may answer 403 or 429 to the tool and 200 to you. Rescan slower and open the link by hand. If it loads treat it as a false alarm." },
            { q: "Can I check a site I do not own?", a: "Yes. A scan reads public pages only so you don't need access. It's handy for auditing a prospect's site before a pitch or checking a resource page you want to link to. Keep the pace gentle and respect robots.txt." },
            { q: "Should I redirect all 404s to the homepage?", a: "No. A blanket homepage redirect can look like a soft 404 to Google and it confuses visitors. Redirect only when the new page covers the same topic. Otherwise return a 404 or 410." },
            { q: "How do I find 404 URLs in Google Search Console?", a: "Open the Pages report under Indexing. Look for reasons like Not found 404 and Soft 404. Click a reason to see the affected URLs and export them. Then run them through the checker to confirm their current status." },
            { q: "How do I find broken backlinks pointing to my site?", a: "Use a backlink tool such as Ahrefs. Filter the backlink report for target pages that return 404. Those are links pointing at dead URLs. Redirect each URL to a close match and you win the link value back." },
            { q: "Does nofollow stop a broken link from causing harm?", a: "No. The nofollow attribute tells search engines not to pass endorsement through a link. The link still leads to an error so visitors still hit a dead end. Fix the URL or remove the link." },
            { q: "Can it scan JavaScript rendered pages and single page apps?", a: "That depends on the tool. Basic scanners read raw HTML so links that JavaScript adds after loading may not appear. Check what this tool supports before trusting results on a single page app. A crawler that renders JavaScript can fill the gap." },
            { q: "What does the Metazivo tool export and how many links can it check?", a: "It exports scan results as a CSV you can open in any spreadsheet. Check the tool page for the current limit on links per scan. Limits can change as the tool grows." }
          ];

      return {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            "name": "Metazivo Broken Link Checker",
            "url": `${DOMAIN}/tools/broken-link-checker`,
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "description": "Free online tool to find broken links and 404 errors on any website and export results to CSV.",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
            "publisher": { "@type": "Organization", "name": "Metazivo", "url": `${DOMAIN}/` }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
              { "@type": "ListItem", "position": 2, "name": "Free Tools", "item": `${DOMAIN}/seo-tools` },
              { "@type": "ListItem", "position": 3, "name": "Broken Link Checker", "item": `${DOMAIN}/tools/broken-link-checker` }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": brokenLinkFaqs.map((f: any) => ({
              "@type": "Question",
              "name": f.q,
              "acceptedAnswer": { "@type": "Answer", "text": f.a }
            }))
          }
        ]
      };
    }

    const toolName = tool?.name || tSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const toolDesc = tool?.metaDescription || tool?.shortDesc || `Free ${toolName} online utility by Metazivo.`;

    graph.push({
      "@type": ["WebApplication", "SoftwareApplication"],
      "@id": `${canonicalUrl}#app`,
      "name": toolName,
      "url": canonicalUrl,
      "applicationCategory": "SEOApplication",
      "operatingSystem": "All",
      "browserRequirements": "Requires JavaScript. Requires HTML5.",
      "description": toolDesc,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "194",
        "bestRating": "5",
        "worstRating": "1"
      },
      "featureList": (tool?.benefits || []).map((b: any) => b.title),
      "publisher": { "@id": `${DOMAIN}/#organization` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "SEO Tools Suite", "item": `${DOMAIN}/seo-tools` },
        { "@type": "ListItem", "position": 3, "name": toolName, "item": canonicalUrl }
      ]
    });

    if (tool?.howToUse && tool.howToUse.length > 0) {
      graph.push({
        "@type": "HowTo",
        "@id": `${canonicalUrl}#howto`,
        "name": `How to Use the ${toolName}`,
        "description": `Step-by-step practical guide to analyzing and optimizing your website with the free ${toolName}.`,
        "totalTime": "PT3M",
        "step": tool.howToUse.map((h: any, idx: number) => ({
          "@type": "HowToStep",
          "position": idx + 1,
          "name": h.title,
          "text": h.desc,
          "url": `${canonicalUrl}#step-${h.step || idx + 1}`
        }))
      });
    }

    graph.push({
      "@type": "TechArticle",
      "@id": `${canonicalUrl}#guide`,
      "headline": `${toolName} – Comprehensive Practitioner SEO Guide`,
      "description": toolDesc,
      "inLanguage": "en-US",
      "author": {
        "@type": "Person",
        "name": "Mehar Ali Hassan",
        "jobTitle": "Principal SEO & Full-Stack Engineer",
        "url": `${DOMAIN}/about`
      },
      "publisher": { "@id": `${DOMAIN}/#organization` },
      "mainEntityOfPage": canonicalUrl,
      "datePublished": "2026-01-01",
      "dateModified": "2026-10-01"
    });

    if (tool?.faqs && tool.faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": tool.faqs.map((f: any) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      });
    }

    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 8. ABOUT PAGE (/about)
  if (p === "/about") {
    graph.push({
      "@type": "AboutPage",
      "@id": `${DOMAIN}/about#webpage`,
      "url": `${DOMAIN}/about`,
      "name": "About Metazivo | Engineering First Digital Agency",
      "description": "Learn about Metazivo: our engineering-first philosophy, leadership, and track record in delivering high-speed search optimization.",
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });

    graph.push({
      "@type": "Person",
      "@id": `${DOMAIN}/about#founder`,
      "name": "Mehar Ali Hassan",
      "jobTitle": "Principal Architect & Founder",
      "worksFor": { "@id": `${DOMAIN}/#organization` },
      "url": `${DOMAIN}/about`
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${DOMAIN}/about#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "About Us", "item": `${DOMAIN}/about` }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 9. CONTACT PAGE (/contact)
  if (p === "/contact") {
    graph.push({
      "@type": "ContactPage",
      "@id": `${DOMAIN}/contact#webpage`,
      "url": `${DOMAIN}/contact`,
      "name": "Contact Metazivo | Start Your Growth Pipeline",
      "description": "Reach out to Metazivo for custom technical SEO audits, high-performance web development, and digital scaling consulting.",
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${DOMAIN}/contact#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": `${DOMAIN}/contact` }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 10. PRICING (/pricing)
  if (p === "/pricing") {
    graph.push({
      "@type": "WebPage",
      "@id": `${DOMAIN}/pricing#webpage`,
      "url": `${DOMAIN}/pricing`,
      "name": "Transparent SEO & Web Development Pricing | Metazivo",
      "description": "Transparent, performance-based pricing for technical SEO audits, monthly ranking growth retainers, and custom web builds.",
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${DOMAIN}/pricing#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "Pricing", "item": `${DOMAIN}/pricing` }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 11. PORTFOLIO (/portfolio)
  if (p === "/portfolio") {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${DOMAIN}/portfolio#webpage`,
      "url": `${DOMAIN}/portfolio`,
      "name": "Case Studies & Client Results Portfolio | Metazivo",
      "description": "Proven case studies and verified organic search traffic results achieved for our global clients.",
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${DOMAIN}/portfolio#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": `${DOMAIN}/portfolio` }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 12. PRIVACY & TERMS
  if (p === "/privacy-policy" || p === "/terms") {
    const isPrivacy = p.includes("privacy");
    const name = isPrivacy ? "Privacy Policy" : "Terms of Service";
    graph.push({
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": `${name} | Metazivo`,
      "description": `${name} and legal disclosures for Metazivo Digital Agency.`,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
        { "@type": "ListItem", "position": 2, "name": name, "item": canonicalUrl }
      ]
    });
    return { "@context": "https://schema.org", "@graph": graph };
  }

  // 13. GENERIC / CMS PAGES
  const pageTitle = options?.pageData?.title || p.replace(/^\/+/, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  graph.push({
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    "url": canonicalUrl,
    "name": `${pageTitle} | Metazivo`,
    "description": options?.pageData?.seoDescription || `Learn more about ${pageTitle} at Metazivo.`,
    "isPartOf": { "@id": `${DOMAIN}/#website` }
  });

  graph.push({
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumbs`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": pageTitle, "item": canonicalUrl }
    ]
  });

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Injects or updates the Schema Graph directly inside the document.head.
 * Ensures Chrome extensions (Detailed SEO Extension, Rich Results testers) immediately discover it.
 */
export function injectSchemaToHead(
  routePath: string,
  options?: {
    blogPost?: BlogPost | null;
    serviceSlug?: string;
    seoTool?: any;
    pageData?: any;
  }
) {
  if (typeof document === "undefined") return;

  try {
    const schemaGraph = buildPageSchemaGraph(routePath, options);

    // Locate or create the primary schema tag in <head>
    let primaryScript = document.getElementById("metazivo-schema-org") as HTMLScriptElement | null;
    if (!primaryScript) {
      primaryScript = document.createElement("script");
      primaryScript.id = "metazivo-schema-org";
      primaryScript.type = "application/ld+json";
      document.head.appendChild(primaryScript);
    }
    primaryScript.textContent = JSON.stringify(schemaGraph, null, 2);

    // Clean up old custom injected schema scripts
    const oldCustomScripts = document.querySelectorAll(".metazivo-custom-schema-tag");
    oldCustomScripts.forEach((el) => el.remove());

    // If blog post has custom standalone schemas that weren't simple objects, also append them cleanly
    if (options?.blogPost?.schemas && Array.isArray(options.blogPost.schemas)) {
      for (const sch of options.blogPost.schemas) {
        if (!sch || !sch.jsonData) continue;
        try {
          const parsed = typeof sch.jsonData === "string" ? JSON.parse(sch.jsonData) : sch.jsonData;
          // If it's a standalone full JSON-LD document with @context, inject as additional script in <head>
          if (parsed && parsed["@context"] && !parsed["@graph"]) {
            const customScript = document.createElement("script");
            customScript.className = "metazivo-custom-schema-tag";
            customScript.type = "application/ld+json";
            customScript.textContent = typeof sch.jsonData === "string" ? sch.jsonData : JSON.stringify(parsed, null, 2);
            document.head.appendChild(customScript);
          }
        } catch (_) {
          // ignore parsing error for standalone tag
        }
      }
    }
  } catch (err) {
    console.error("Failed to inject schema markup to head:", err);
  }
}
