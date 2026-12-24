/**
 * Post-build SEO pass.
 *
 * The app is a client-rendered SPA, so without this every route would be served
 * the same index.html — one <title> and one description shared by 30 URLs, which
 * is the classic reason a tools site never gets indexed. This writes a real
 * static HTML file per route with its own head (title, description, canonical,
 * Open Graph, JSON-LD), plus sitemap.xml and robots.txt.
 *
 * Vercel serves matching static files before applying the SPA rewrite, so
 * dist/merge-pdf/index.html is what a crawler gets for /merge-pdf; React then
 * hydrates and useSeo keeps the head correct across client-side navigation.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const toolContent = JSON.parse(
  readFileSync(path.join(root, "src/lib/tool-content.json"), "utf8")
);

const guides = JSON.parse(readFileSync(path.join(root, "src/lib/guides.json"), "utf8"));

const SITE_NAME = "PDFRobin";
const DEFAULT_TITLE = "PDFRobin — 38 Free PDF Tools That Don’t Keep Your Files";
const DEFAULT_DESCRIPTION =
  "Merge, split, compress, convert, sign, OCR and edit PDFs free. Most tools run in your browser. A few send a file for conversion only — PDFRobin does not store it.";

/** Production origin, no trailing slash. SITE_URL overrides it (e.g. for previews). */
const siteUrl = (
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  "https://pdfrobin.com"
).replace(/\/+$/, "");

/** Legal and marketing routes, kept in step with LegalPage's own titles. */
const staticRoutes = {
  "/": {
    h1: "Free PDF Tools That Run in Your Browser",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    priority: "1.0",
    changefreq: "weekly",
  },
  "/about": {
    h1: "About PDFRobin",
    title: `About Us | ${SITE_NAME}`,
    description:
      "PDFRobin is a set of free PDF tools that run in your browser. Convert, merge, split, compress, OCR, and edit PDFs without creating an account.",
    priority: "0.4",
    changefreq: "yearly",
  },
  "/privacy": {
    h1: "Privacy Policy",
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      "How PDFRobin handles your files: almost every tool runs in your browser, there are no accounts, and we do not keep your documents.",
    priority: "0.4",
    changefreq: "yearly",
  },
  "/terms": {
    h1: "Terms of Service",
    title: `Terms of Service | ${SITE_NAME}`,
    description: "The terms that apply when you use the free PDF tools on PDFRobin.",
    priority: "0.3",
    changefreq: "yearly",
  },
  "/contact": {
    h1: "Contact",
    title: `Contact | ${SITE_NAME}`,
    description:
      "How to reach PDFRobin with bug reports, feature requests and questions about the site.",
    priority: "0.3",
    changefreq: "yearly",
  },
};

const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(
    /</g,
    "\\u003c"
  )}</script>`;

const organization = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: SITE_NAME,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/icon-512.png`,
};

function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: SITE_NAME,
        alternateName: ["PDF Robin", "pdfrobin.com"],
        description: DEFAULT_DESCRIPTION,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "ItemList",
        name: "Free PDF tools",
        itemListElement: Object.entries(toolContent).map(([route, tool], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: `${siteUrl}${route}`,
        })),
      },
    ],
  };
}

function toolGraph(route, tool) {
  const url = `${siteUrl}${route}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: `${tool.name} — ${SITE_NAME}`,
        url,
        description: tool.description,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript. Works in any modern browser.",
        isAccessibleForFree: true,
        publisher: { "@id": `${siteUrl}/#organization` },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: tool.name, item: url },
        ],
      },
      {
        "@type": "HowTo",
        name: tool.h1 || `How to ${tool.name.toLowerCase()}`,
        description: tool.intro,
        step: tool.steps.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: tool.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}

function head({ route, title, description, graph, noindex }) {
  const url = `${siteUrl}${route === "/" ? "/" : route}`;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    noindex ? `<meta name="robots" content="noindex, follow" />` : "",
    `<meta name="author" content="${SITE_NAME}" />`,
    `<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />`,
    `<meta name="theme-color" content="#0b0f14" media="(prefers-color-scheme: dark)" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`,
    graph ? jsonLd(graph) : "",
  ]
    .filter(Boolean)
    .join("\n    ");
}

/** Drop the shell's placeholder SEO tags so per-route ones are unambiguous. */
function stripExistingSeo(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta[^>]*\bname="(description|author|twitter:[^"]*|robots|theme-color)"[^>]*>\s*/gi, "")
    .replace(/<meta[^>]*\bproperty="og:[^"]*"[^>]*>\s*/gi, "")
    .replace(/<link[^>]*rel="canonical"[^>]*>\s*/gi, "");
}

const shell = readFileSync(path.join(dist, "index.html"), "utf8");
const base = stripExistingSeo(shell);


/**
 * Crawlable markup for the #root container.
 *
 * Google reported 21 URLs as "Discovered/Crawled - currently not indexed".
 * Every prerendered file carried a correct <head> but an empty
 * <div id="root"></div>, so a crawler that does not execute JavaScript saw a
 * page with no content, no headings and no outgoing links - and the AI
 * crawlers robots.txt invites (GPTBot, PerplexityBot, ClaudeBot) run no JS at
 * all, so they saw nothing whatsoever.
 *
 * main.tsx mounts with createRoot().render(), which REPLACES the container's
 * children rather than hydrating them, so React discards this markup on mount.
 * It has to stay plain: no classes, nothing that depends on the app's styles,
 * and the same content the rendered page shows - markup that differs from what
 * users see is cloaking.
 */
const LEGAL_LINKS = [
  ["/about", "About Us"],
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms of Service"],
  ["/contact", "Contact"],
];

const siteHeader = () => `<header><a href="/">${esc(SITE_NAME)}</a></header>`;

const toolsNav = () =>
  `<nav aria-label="All PDF tools"><h2>All PDF tools</h2><ul>` +
  Object.entries(toolContent)
    .map(([route, tool]) => `<li><a href="${esc(route)}">${esc(tool.name)}</a></li>`)
    .join("") +
  `</ul></nav>`;

const siteFooter = () =>
  `<footer><ul>` +
  LEGAL_LINKS.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join("") +
  `</ul></footer>`;

function toolBody(tool) {
  return (
    siteHeader() +
    `<main>` +
    `<h1>${esc(tool.h1)}</h1>` +
    `<p>${esc(tool.intro)}</p>` +
    `<h2>How to ${esc(tool.name)}</h2>` +
    `<ol>${tool.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>` +
    tool.sections
      .map((section) => `<h2>${esc(section.heading)}</h2><p>${esc(section.body)}</p>`)
      .join("") +
    `<h2>Frequently asked questions</h2>` +
    tool.faqs.map((faq) => `<h3>${esc(faq.q)}</h3><p>${esc(faq.a)}</p>`).join("") +
    `<p>${esc(tool.conclusion)}</p>` +
    `<h2>Related tools</h2><ul>` +
    tool.internalLinks
      .map((link) => `<li><a href="${esc(link.route)}">${esc(link.anchor)}</a></li>`)
      .join("") +
    `</ul></main>` +
    toolsNav() +
    siteFooter()
  );
}

function staticBody(meta) {
  return (
    siteHeader() +
    `<main><h1>${esc(meta.h1)}</h1><p>${esc(meta.description)}</p></main>` +
    toolsNav() +
    siteFooter()
  );
}

const guideLinks = (list) =>
  `<ul>${list.map((g) => `<li><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a></li>`).join("")}</ul>`;

function guidesIndexBody() {
  return (
    siteHeader() +
    `<main><h1>PDF Guides</h1>` +
    `<p>Practical, tested advice for everyday PDF jobs, written by the team that builds PDFRobin’s tools.</p>` +
    guides
      .map(
        (g) =>
          `<h2><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a></h2><p>${esc(g.description)}</p>` +
          `<p>${esc(g.author)} · ${esc(g.published)} · ${g.readMinutes} min read</p>`
      )
      .join("") +
    `</main>` +
    toolsNav() +
    siteFooter()
  );
}

function guideBody(guide) {
  return (
    siteHeader() +
    `<main><h1>${esc(guide.title)}</h1>` +
    `<p>By ${esc(guide.author)} · ${esc(guide.published)} · ${guide.readMinutes} min read</p>` +
    guide.sections
      .map(
        (s, i) =>
          (s.heading ? `<h2>${esc(s.heading)}</h2>` : "") +
          (s.paragraphs ?? []).map((p) => `<p>${esc(p)}</p>`).join("") +
          (s.list ? `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : "") +
          (i === 0 && guide.image
            ? `<img src="${esc(guide.image)}" alt="${esc(guide.imageAlt ?? "")}" width="920" height="700" />`
            : "")
      )
      .join("") +
    `<h2>More guides</h2>` +
    guideLinks(guides.filter((g) => g.slug !== guide.slug)) +
    `</main>` +
    toolsNav() +
    siteFooter()
  );
}

function guideGraph(guide) {
  const url = `${siteUrl}/guides/${guide.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url,
    mainEntityOfPage: url,
    datePublished: guide.published,
    ...(guide.image ? { image: `${siteUrl}${guide.image}` } : {}),
    author: { "@type": "Organization", name: guide.author },
    publisher: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
  };
}

function writePage(route, meta, graph, { noindex = false, file, body = "" } = {}) {
  const html = base.replace(
    /<\/head>/i,
    `  ${head({ route, ...meta, graph, noindex })}\n  </head>`
  );
  const withBody = body
    ? html.replace('<div id="root"></div>', `<div id="root" data-prerendered>${body}</div>`)
    : html;
  const target = file ?? path.join(dist, route === "/" ? "index.html" : `${route.slice(1)}/index.html`);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, withBody);
}

const urls = [];

for (const [route, meta] of Object.entries(staticRoutes)) {
  writePage(route, meta, route === "/" ? homeGraph() : null, { body: staticBody(meta) });
  urls.push({ route, priority: meta.priority, changefreq: meta.changefreq });
}

for (const [route, tool] of Object.entries(toolContent)) {
  writePage(route, { title: tool.title, description: tool.description }, toolGraph(route, tool), {
    body: toolBody(tool),
  });
  urls.push({ route, priority: "0.9", changefreq: "monthly" });
}

writePage(
  "/guides",
  {
    title: `PDF Guides | ${SITE_NAME}`,
    description:
      "Practical guides to everyday PDF jobs: converting, compressing, signing, merging and making scans searchable.",
  },
  null,
  { body: guidesIndexBody() }
);
urls.push({ route: "/guides", priority: "0.7", changefreq: "weekly" });

for (const guide of guides) {
  const route = `/guides/${guide.slug}`;
  writePage(route, { title: `${guide.title} | ${SITE_NAME}`, description: guide.description }, guideGraph(guide), {
    body: guideBody(guide),
  });
  urls.push({ route, priority: "0.7", changefreq: "monthly" });
}

writePage(
  "/404",
  {
    title: `Page not found | ${SITE_NAME}`,
    description: "This page does not exist. Browse the free PDF tools on PDFRobin instead.",
  },
  null,
  { noindex: true, file: path.join(dist, "404.html") }
);

const lastmod = new Date().toISOString().slice(0, 10);
writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        ({ route, priority, changefreq }) =>
          `  <url>\n` +
          `    <loc>${siteUrl}${route === "/" ? "/" : route}</loc>\n` +
          `    <lastmod>${lastmod}</lastmod>\n` +
          `    <changefreq>${changefreq}</changefreq>\n` +
          `    <priority>${priority}</priority>\n` +
          `  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`
);

const robots = readFileSync(path.join(dist, "robots.txt"), "utf8").replace(
  /\s*Sitemap:.*$/gm,
  ""
);
writeFileSync(path.join(dist, "robots.txt"), `${robots.trimEnd()}\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(
  `prerender: ${urls.length} routes + 404 · sitemap.xml · robots.txt · origin ${siteUrl}`
);
