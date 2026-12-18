const siteUrl = "https://www.whiteboardtec.com";

type PageMetadata = { title: string; description: string; type?: "service" | "website" };

const pages: Record<string, PageMetadata> = {
  "/": {
    title: "Structural Steel Detailing & BIM Services | Whiteboard Technologies",
    description: "Whiteboard Technologies provides structural steel detailing, BIM, connection design, estimation, and project support for fabricators and contractors across the USA and Canada.",
  },
  "/our-firm": { title: "About Whiteboard Technologies | Steel Detailing Company", description: "Learn about Whiteboard Technologies, our structural steel detailing experience, project management approach, and engineering teams serving clients in the USA and Canada." },
  "/our-firm/gallery": { title: "Project Gallery | Whiteboard Technologies", description: "Explore structural steel, pre-engineered metal building, and detailing project images from Whiteboard Technologies." },
  "/our-firm/gallery/images": { title: "Steel Detailing Project Images | Whiteboard Technologies", description: "View project images from Whiteboard Technologies' structural steel and detailing work." },
  "/our-firm/gallery/pemb": { title: "PEMB Project Gallery | Whiteboard Technologies", description: "View pre-engineered metal building project examples from Whiteboard Technologies." },
  "/our-firm/gallery/Structural": { title: "Structural Steel Project Gallery | Whiteboard Technologies", description: "Browse structural steel project images from Whiteboard Technologies." },
  "/our-firm/leadership-teams": { title: "Our Leadership Team | Whiteboard Technologies", description: "Meet the leadership team at Whiteboard Technologies and learn about the people guiding our engineering and detailing services." },
  "/our-firm/business-model": { title: "Our Delivery Model | Whiteboard Technologies", description: "Learn how Whiteboard Technologies combines project management and on-site and offshore delivery to support steel detailing projects." },
  "/services": { title: "Steel Detailing Services | Whiteboard Technologies", description: "Explore steel detailing and engineering services from Whiteboard Technologies, including structural steel, PEMB, BIM, connection design, and estimation.", type: "service" },
  "/services/structural-steel-detailing": { title: "Structural Steel Detailing Services | Whiteboard Technologies", description: "Structural steel 3D modeling, shop drawings, erection drawings, BIM coordination, and project management for fabricators and contractors.", type: "service" },
  "/services/miscellaneous-steel-detailing": { title: "Miscellaneous Steel Detailing | Whiteboard Technologies", description: "Miscellaneous steel detailing support for stairs, rails, ladders, platforms, and related steel fabrication packages.", type: "service" },
  "/services/connection-design-and-pe-se-stamping": { title: "Connection Design & PE/SE Stamping | Whiteboard Technologies", description: "Connection design coordination and professional engineering review and stamping services for structural steel projects.", type: "service" },
  "/services/architectural-bim-services": { title: "Architectural BIM Services | Whiteboard Technologies", description: "Architectural BIM modeling and coordination services to help project teams align building information across design and construction.", type: "service" },
  "/services/pemb-detailing": { title: "PEMB Detailing Services | Whiteboard Technologies", description: "Pre-engineered metal building detailing support, including coordinated models and fabrication drawings for building systems.", type: "service" },
  "/services/rebar-estimation-and-detailing": { title: "Rebar Estimation & Detailing | Whiteboard Technologies", description: "Rebar quantity estimation and detailing support for construction projects, including reinforcement documentation and takeoffs.", type: "service" },
  "/services/steel-estimation-and-take-off": { title: "Steel Estimation & Takeoff Services | Whiteboard Technologies", description: "Structural steel estimating and quantity takeoff services to help fabricators plan project scope, material, and costs.", type: "service" },
  "/our-work": { title: "Structural Steel Project Portfolio | Whiteboard Technologies", description: "Review selected structural steel detailing and engineering projects completed by Whiteboard Technologies." },
  "/our-work/project-portfolio": { title: "Project Portfolio | Whiteboard Technologies", description: "Explore project examples and portfolio work from Whiteboard Technologies." },
  "/why-us": { title: "Why Work With Whiteboard Technologies?", description: "Learn about life at Whiteboard Technologies, our teams, and the values behind our engineering and detailing work." },
  "/why-us/life-at-wbt": { title: "Life at Whiteboard Technologies", description: "Get to know the people, culture, and working life at Whiteboard Technologies." },
  "/career": { title: "Careers | Whiteboard Technologies", description: "Explore career opportunities at Whiteboard Technologies and learn how to join our engineering and detailing teams." },
  "/connect": { title: "Contact Whiteboard Technologies | Request Project Information", description: "Contact Whiteboard Technologies to discuss structural steel detailing, BIM, estimation, or engineering support for your project." },
  "/resources": { title: "Resources | Whiteboard Technologies", description: "Read Whiteboard Technologies articles and case studies about steel detailing, engineering, construction, and project delivery." },
  "/resources/case-studies": { title: "Steel Detailing Case Studies | Whiteboard Technologies", description: "Read project case studies describing engineering challenges, detailing solutions, and outcomes for Whiteboard Technologies clients." },
  "/resources/wbt-blog": { title: "Steel Detailing & Construction Blog | Whiteboard Technologies", description: "Insights and updates from Whiteboard Technologies on structural steel detailing, BIM, estimation, and construction engineering." },
  "/portal": { title: "Client Project Portal | Whiteboard Technologies", description: "Whiteboard Technologies client project portal.", },
};

function upsertMeta(selector: string, attribute: string, key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function updateSeo(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const metadata = pages[path] ?? (path.startsWith("/resources/wbt-blog/")
    ? { title: "Whiteboard Technologies Blog", description: "Articles and insights from Whiteboard Technologies on steel detailing, BIM, and construction engineering." }
    : { title: "Page Not Found | Whiteboard Technologies", description: "The requested page could not be found." });
  const isArticle = path.startsWith("/resources/wbt-blog/") && path !== "/resources/wbt-blog";
  const privatePage = path === "/portal" || path.startsWith("/admin") || (!pages[path] && !isArticle);
  const canonicalPath = path === "/services" || path === "/our-work/project-portfolio" || path === "/why-us/life-at-wbt" ? ({
    "/services": "/services/structural-steel-detailing",
    "/our-work/project-portfolio": "/our-work",
    "/why-us/life-at-wbt": "/why-us",
  } as Record<string, string>)[path] : path;
  const canonical = `${siteUrl}${canonicalPath === "/" ? "/" : canonicalPath}`;

  document.title = metadata.title;
  upsertMeta('meta[name="description"]', "name", "description", metadata.description);
  upsertMeta('meta[name="robots"]', "name", "robots", privatePage ? "noindex, nofollow" : "index, follow");
  upsertMeta('meta[property="og:type"]', "property", "og:type", "website");
  upsertMeta('meta[property="og:site_name"]', "property", "og:site_name", "Whiteboard Technologies");
  upsertMeta('meta[property="og:title"]', "property", "og:title", metadata.title);
  upsertMeta('meta[property="og:description"]', "property", "og:description", metadata.description);
  upsertMeta('meta[property="og:url"]', "property", "og:url", canonical);
  upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonical;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Whiteboard Technologies",
      url: siteUrl,
      description: "Structural steel detailing and engineering services for clients in the USA and Canada.",
      sameAs: [
        "https://www.facebook.com/whiteboardtec/",
        "https://www.instagram.com/whiteboardtec/",
        "https://www.linkedin.com/company/whiteboardtec",
      ],
      telephone: "+1-612-605-5833",
      email: "sales@whiteboardtec.com",
      address: [
        { "@type": "PostalAddress", streetAddress: "#19904, 64th Avenue", addressLocality: "Corcoran", addressRegion: "MN", postalCode: "55340", addressCountry: "US" },
        { "@type": "PostalAddress", streetAddress: "No. 23/4, 1st Floor, Dr. Rajgopal Road, RMV 2nd Stage, Sanjaynagar", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560094", addressCountry: "IN" },
      ],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Whiteboard Technologies", publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: metadata.title, description: metadata.description, isPartOf: { "@id": `${siteUrl}/#website` } },
  ];
  if (metadata.type === "service") {
    graph.push({ "@type": "Service", name: metadata.title.split(" | ")[0], description: metadata.description, provider: { "@id": `${siteUrl}/#organization` }, areaServed: ["United States", "Canada"] });
  }
  let structuredData = document.head.querySelector<HTMLScriptElement>(
    "script#site-structured-data",
  );
  if (!structuredData) {
    structuredData = document.createElement("script");
    structuredData.id = "site-structured-data";
    structuredData.type = "application/ld+json";
    document.head.appendChild(structuredData);
  }
  structuredData.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

export function updateArticleSeo(pathname: string, title: string, html: string, createdAt: string, image?: string) {
  const canonical = `${siteUrl}${pathname}`;
  const parser = new DOMParser();
  const text = parser.parseFromString(html, "text/html").body.textContent?.replace(/\s+/g, " ").trim() ?? "";
  const description = text.slice(0, 155).trim() || `Read ${title} from Whiteboard Technologies.`;
  document.title = `${title} | Whiteboard Technologies`;
  upsertMeta('meta[name="description"]', "name", "description", description);
  upsertMeta('meta[property="og:title"]', "property", "og:title", document.title);
  upsertMeta('meta[property="og:description"]', "property", "og:description", description);
  upsertMeta('meta[property="og:url"]', "property", "og:url", canonical);
  upsertMeta('meta[property="og:type"]', "property", "og:type", "article");
  upsertMeta('meta[name="robots"]', "name", "robots", "index, follow");
  const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) canonicalLink.href = canonical;
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: createdAt,
    mainEntityOfPage: canonical,
    ...(image ? { image } : {}),
    author: { "@type": "Organization", name: "Whiteboard Technologies", url: siteUrl },
    publisher: { "@type": "Organization", name: "Whiteboard Technologies", url: siteUrl },
  };
  const script = document.getElementById("site-structured-data");
  if (script) script.textContent = JSON.stringify(data);
}
