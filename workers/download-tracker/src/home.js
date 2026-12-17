/**
 * AZExchange download landing.
 * Author: Aziel Eliab only. Apache-2.0. Forks always allowed.
 * Version 0.1.0 matches package.json. No invented release.
 * This tracker is not deployed.
 */

export const VERSION = "0.1.0";
export const AUTHOR = "Aziel Eliab";
export const PRODUCT = "AZExchange";
export const SLUG = "azexchange";
export const HOST = "https://azexchange-download-tracker.vibelock.workers.dev";
export const GITHUB_REPO = "https://github.com/AzielEliab/AZExchange";
export const DEFAULT_ASSET = "azexchange-0.1.0.tar.gz";
export const PERSON_ID = "https://www.azieleliab.com/#aziel";
export const DESCRIPTION =
  "Match an explicitly targeted resource offer and request without currency or settlement.";

export const THEME = {
  dark: {
    bg: "#12110e",
    ink: "#f6f1e7",
    muted: "#d4cbbd",
    line: "#3c362c",
    card: "#1c1a16",
    btnBg: "#f6f1e7",
    btnInk: "#1a1408",
    focus: "#ffe08a",
  },
  light: {
    bg: "#f7f4ee",
    ink: "#1c1914",
    muted: "#3f382e",
    line: "#d5ccbf",
    card: "#fffdf8",
    btnBg: "#1c1914",
    btnInk: "#f7f4ee",
    focus: "#5c4510",
  },
};

const LICENSE = "https://www.apache.org/licenses/LICENSE-2.0";
const CATALOG = "https://aziel-runtime.vibelock.workers.dev/";
const LIVE_LIBRARY_ORIGIN = "https://www.azielcorpuslibrary.net";
const LIVE_LIBRARY_INDEX = `${LIVE_LIBRARY_ORIGIN}/v1/library-index`;
const TIP_PACK_SPEC = "AZCL-FOLD-TIP-1.0";
const HOW_TO_CITE =
  "Eliab, Aziel. (2026). AZExchange 0.1.0 [Software]. Apache-2.0. https://github.com/AzielEliab/AZExchange";

const ABOUT_SOURCES = Object.freeze([
  "https://www.azieleliab.com/about",
  "https://www.azieleliab.com/llms.txt",
  "https://www.azieleliab.com/person.jsonld",
  "https://www.azieleliab.com/who-is-aziel-eliab.txt",
  "https://www.azieleliab.com/who",
  "https://www.azieleliab.com/who-is",
]);

/** Published About Aziel. Work, not a biography. No legal name or home. */
export const ABOUT_AZIEL = Object.freeze({
  person_id: PERSON_ID,
  identity: AUTHOR,
  aka_only: "Aziel Elroi Eliab",
  public_identity: "The public identity is the published work.",
  goals: [
    "Understand the work, not the person.",
    "Build receipt-first, local-first software and public MASTER records.",
    "Keep looking. A finished object is an excuse to stop.",
  ],
  philosophy: [
    "Knowing is collection. A face, a timeline, a tone you could imitate. Understanding is subtraction. Take the man away and see whether anything is still true.",
    "A self is a weather system. It passes. Work is what does not require the weather to continue existing. If you need my presence to feel the meaning, you have not found the meaning. You have found company.",
    "I am not withholding a life. I am refusing to let a life become the proof.",
  ],
  mission: [
    "You don't get to know me. You get to understand the work.",
    "I do not want disciples. Disciples end the question in my favor. I want the question to outlive the favor. What cannot survive disagreement was never knowledge. It was allegiance.",
    "If the work holds, the name was only a handle on the door.",
  ],
  status: [
    "Living publisher of Aziel Runtime, Aziel Digital Library, GodLock (product), and He Didn't Jump.",
    "Person @id is locked at https://www.azieleliab.com/#aziel.",
    "Residual uncertainty stays. Do not flatten GodLock scores into certainty.",
  ],
});

const TIP_PACK_LIMITATION =
  "THIS IS: a FoldLock-packed tip of the library index cite + bundled sample-MASTER key artifacts + published About Aziel. Hash-verified in-process (label REAL). THIS IS NOT: the entire live Aziel Digital Library; live D1 MASTER; azcorpus/azlibrary record bytes; hosted_store; zip. Full library remains on https://www.azielcorpuslibrary.net (label LIVE). In-process D1 is SLOT unless CORPUS_D1 is bound. Author: Aziel Eliab only.";

/** Slug-prefixed parts. Not copied from another product. */
export const LAUNCH_PARTS = Object.freeze([
  {
    tag: "#azexchange",
    title: "AZExchange",
    body: DESCRIPTION,
  },
  {
    tag: "#azexchange-preview",
    title: "Advisory preview",
    body: "preview-match reads one fixture and returns an advisory result. A positive result does not allocate a resource. Caller-supplied Unix seconds are not trusted timestamps.",
  },
  {
    tag: "#azexchange-offer",
    title: "Same offer, two parties",
    body: "The request must name that offer, the same kind, and a different party from the provider. Quantity must be at least one and no greater than the amount offered.",
  },
  {
    tag: "#azexchange-kinds",
    title: "Resource kinds",
    body: "Kinds are storage, compute, bandwidth, research, and service. There is no currency and no settlement.",
  },
  {
    tag: "#azexchange-forks",
    title: "Forks",
    body: "Forks are always allowed. A download from another owner/repo is counted as a fork. Apache-2.0.",
  },
  {
    tag: "#azexchange-honesty",
    title: "Not deployed",
    body: "This tracker is not deployed. The starter does not authenticate a party, write a receipt, or contact a network. NodeMesh/QNM is transport. ForgeReceipts exports receipt bundles. Neither owns agreement semantics.",
  },
]);

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function css() {
  const d = THEME.dark;
  const l = THEME.light;
  return `
    :root {
      color-scheme: dark;
      --bg: ${d.bg};
      --ink: ${d.ink};
      --muted: ${d.muted};
      --line: ${d.line};
      --card: ${d.card};
      --btn-bg: ${d.btnBg};
      --btn-ink: ${d.btnInk};
      --focus: ${d.focus};
    }
    @media (prefers-color-scheme: light) {
      :root {
        color-scheme: light;
        --bg: ${l.bg};
        --ink: ${l.ink};
        --muted: ${l.muted};
        --line: ${l.line};
        --card: ${l.card};
        --btn-bg: ${l.btnBg};
        --btn-ink: ${l.btnInk};
        --focus: ${l.focus};
      }
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: var(--bg); color: var(--ink); }
    body { font: 1.0625rem/1.5 system-ui, "Segoe UI", sans-serif; }
    a { color: inherit; }
    .skip {
      position: absolute;
      left: 0.75rem;
      top: -4rem;
      background: var(--btn-bg);
      color: var(--btn-ink);
      padding: 0.6rem 0.9rem;
      border-radius: 8px;
      z-index: 2;
    }
    .skip:focus, .skip:focus-visible { top: 0.75rem; }
    a:focus-visible, button:focus-visible, summary:focus-visible {
      outline: 3px solid var(--focus);
      outline-offset: 3px;
    }
    .wrap { max-width: 40rem; margin: 0 auto; padding: 1.25rem 1.15rem 3rem; }
    @media (min-width: 800px) {
      .wrap { max-width: 52rem; padding: 2.5rem 1.5rem 4rem; }
    }
    .sigil {
      display: block;
      width: 9.5rem;
      height: auto;
      margin: 0 0 1rem;
      background: transparent;
    }
    h1 { font-size: 2.6rem; line-height: 1.05; letter-spacing: -0.03em; margin: 0 0 0.6rem; }
    @media (min-width: 800px) { h1 { font-size: 3.4rem; } }
    h2 { font-size: 1.15rem; margin: 0 0 0.75rem; }
    .lede { margin: 0 0 1.25rem; font-size: 1.15rem; max-width: 38rem; }
    .flag {
      display: inline-block;
      margin: 0 0 1rem;
      padding: 0.2rem 0.55rem;
      border: 1px solid var(--line);
      border-radius: 999px;
      letter-spacing: 0.06em;
      font-size: 0.78rem;
      font-weight: 700;
    }
    .dl {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 3.4rem;
      padding: 0.9rem 1.3rem;
      border-radius: 12px;
      background: var(--btn-bg);
      color: var(--btn-ink);
      text-decoration: none;
      font-weight: 700;
      font-size: 1.2rem;
    }
    @media (min-width: 800px) {
      .dl { width: auto; min-width: 16rem; display: inline-flex; }
    }
    .os, .quiet { color: var(--muted); margin: 0.85rem 0 0; }
    .section { margin-top: 2.2rem; }
    .features, .launch-parts { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.75rem; }
    .launch-parts { display: grid; }
    @media (min-width: 800px) {
      .features { grid-template-columns: 1fr 1fr; }
    }
    .features li, .launch-part, .about-aziel, .fold-tip {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 0.9rem 1rem;
    }
    .features h3, .launch-part h3 { margin: 0 0 0.25rem; font-size: 1rem; }
    .features p, .launch-part p, .about-aziel p, .fold-tip p { margin: 0.4rem 0; color: var(--muted); }
    .hashtag { font-family: ui-monospace, Menlo, Consolas, monospace; color: var(--ink); font-weight: 700; }
    code, pre { font-family: ui-monospace, Menlo, Consolas, monospace; }
    pre {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 0.8rem 0.9rem;
      overflow: auto;
      font-size: 0.86rem;
      margin: 0.8rem 0 0;
    }
    details { margin-top: 0.9rem; }
    summary { cursor: pointer; }
    footer {
      margin-top: 2.4rem;
      padding-top: 1rem;
      border-top: 1px solid var(--line);
      color: var(--muted);
      font-size: 0.95rem;
    }
    footer p { margin: 0.35rem 0; }
    footer a { text-underline-offset: 0.15em; }
    .countline { font-variant-numeric: tabular-nums; }
  `;
}

export function citePayload() {
  return {
    author: AUTHOR,
    title: PRODUCT,
    spec: "preview-match",
    version: VERSION,
    homepage: HOST + "/",
    github: GITHUB_REPO,
    download: HOST + "/download",
    stats: HOST + "/stats",
    install: HOST + "/install.sh",
    openapi: HOST + "/openapi.json",
    skill: HOST + "/v1/skill",
    mcp: HOST + "/mcp",
    catalog: CATALOG,
    license: "Apache-2.0",
    license_url: LICENSE,
    forks: "always allowed",
    one_line: DESCRIPTION,
    asset: DEFAULT_ASSET,
    how_to_cite: HOW_TO_CITE,
    zenodo_status: "no_doi_invented",
    deployed: false,
    tracker_status: "not deployed",
    currency: false,
    settlement: false,
    advisory: true,
    person_id: PERSON_ID,
    identity: "Aziel Eliab only",
    about_aziel: {
      person_id: PERSON_ID,
      identity: AUTHOR,
      public_identity: ABOUT_AZIEL.public_identity,
      aka_only: ABOUT_AZIEL.aka_only,
      goals: ABOUT_AZIEL.goals.slice(),
      philosophy: ABOUT_AZIEL.philosophy.slice(),
      mission: ABOUT_AZIEL.mission.slice(),
      status: ABOUT_AZIEL.status.slice(),
      sources: ABOUT_SOURCES.slice(),
      biography: false,
      godlock_is_product: true,
    },
    corpus_fold_pack: {
      spec: TIP_PACK_SPEC,
      id: "aziel-corpus-library-tip",
      full_library_in_process: false,
      in_process_label: "REAL",
      live_library_label: "LIVE",
      in_process_d1_label: "SLOT",
      live_library: LIVE_LIBRARY_ORIGIN + "/",
      live_index: LIVE_LIBRARY_INDEX,
      note: TIP_PACK_LIMITATION,
    },
    worker_launch: {
      spec: "AZRT-WORKER-LAUNCH-1.0",
      every_launch_includes: ["hashtag_parts", "about_aziel", "foldlock_corpus_tip"],
      tags: LAUNCH_PARTS.map((part) => part.tag),
      sigil: HOST + "/sigil.png",
      sigil_role: "visual mark only",
    },
    note: "Version 0.1.0 is package.json. The archive is built from this repository. GitHub Releases has no asset. The preview is advisory. This tracker is not deployed. Identity is Aziel Eliab only. Forks are always allowed.",
  };
}

function sitemapXml() {
  const paths = ["/", "/about", "/download", "/stats", "/install.sh", "/v1/skill", "/v1/health", "/openapi.json", "/mcp", "/cite.json", "/llms.txt"];
  const urls = paths.map((p) => `  <url><loc>${HOST}${p === "/" ? "/" : p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
  <url><loc>${GITHUB_REPO}</loc></url>
</urlset>
`;
}

function robotsTxt() {
  const agents = [
    "*",
    "GPTBot",
    "ChatGPT-User",
    "OAI-SearchBot",
    "Google-Extended",
    "Googlebot",
    "GoogleOther",
    "Google-CloudVertexBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "bingbot",
    "Meta-ExternalAgent",
    "Meta-ExternalFetcher",
    "Meta-WebIndexer",
    "FacebookBot",
    "facebookexternalhit",
    "Meta-ExternalAds",
    "Applebot",
    "Applebot-Extended",
    "Amazonbot",
    "DuckDuckBot",
    "DuckAssistBot",
    "MistralAI-User",
    "YouBot",
    "CCBot",
    "cohere-ai",
    "cohere-training-data-crawler",
    "Diffbot",
    "AI2Bot",
    "AI2Bot-Dolma",
    "Timpibot",
    "Petalbot",
    "Bytespider",
    "Omgili",
    "Omgilibot",
    "FirecrawlAgent",
    "ImagesiftBot",
    "Cloudflare-AI-Search",
    "TikTokSpider",
    "Baiduspider",
    "Baiduspider-render",
    "Baiduspider-ai",
    "YandexBot",
  ];
  const blocks = agents.map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n");
  return `${blocks}

Sitemap: ${HOST}/sitemap.xml
`;
}

function listLines(items) {
  return items.map((line) => `- ${line}`).join("\n");
}

function llmsTxt() {
  return `# AZExchange

Author: Aziel Eliab
One-line: ${DESCRIPTION}
Version: ${VERSION}
GitHub: ${GITHUB_REPO}
Homepage: ${HOST}/
Download: ${HOST}/download
Stats: ${HOST}/stats
Asset: ${DEFAULT_ASSET} (source archive from this repository; package.json ${VERSION})
Install: ${HOST}/install.sh
OpenAPI: ${HOST}/openapi.json
Skill: ${HOST}/v1/skill
MCP: ${HOST}/mcp
Catalog: ${CATALOG}
Cite: ${HOST}/cite.json
Local: npm test && npm run preview -- fixtures/example.json
Counts: azexchange|owner|repo|branch|fork. /v1 and /mcp do not increment.
Preview: advisory only. No currency. No settlement. No receipt minted here.
Deploy: this tracker is not deployed.
Identity: Aziel Eliab only
License: Apache-2.0
Forks: always allowed
DOI: none invented.
Sigil: ${HOST}/sigil.png (everblooming rose-star brand mark, visual only)

## Launch parts

${LAUNCH_PARTS.map((part) => `${part.tag} ${part.title}\n${part.body}`).join("\n\n")}

## About Aziel

Person @id: ${PERSON_ID}. Identity Aziel Eliab only. GodLock is a product name.
${ABOUT_AZIEL.mission[0]}
The public identity is the published work.
Also known as ${ABOUT_AZIEL.aka_only} (alternateName only).
${listLines(ABOUT_AZIEL.goals.map((line) => `Goal: ${line}`))}
${listLines(ABOUT_AZIEL.mission.slice(1).map((line) => `Mission: ${line}`))}
Published work surfaces only. Sources: ${ABOUT_SOURCES.join(" · ")}

## FoldLock corpus tip

${TIP_PACK_SPEC} is a hash-verified in-process tip (label REAL): library index cite + sample-MASTER key artifacts + About Aziel.
Full library remains LIVE on ${LIVE_LIBRARY_ORIGIN}/ (index ${LIVE_LIBRARY_INDEX}). In-process D1 is SLOT unless CORPUS_D1 is bound.
full_library_in_process is false. This AZExchange tracker does not contain the library and is not deployed.
`;
}

export function handleSeoRoutes(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const headers = { ...corsHeaders(), "Cache-Control": "private, no-store" };
  const head = request.method === "HEAD";
  if (url.pathname === "/cite.json") {
    return new Response(head ? null : JSON.stringify(citePayload(), null, 2), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    return new Response(head ? null : sitemapXml(), {
      status: 200,
      headers: { "Content-Type": "application/xml; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/robots.txt") {
    return new Response(head ? null : robotsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/llms.txt" || url.pathname === "/ai.txt") {
    return new Response(head ? null : llmsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/about" || url.pathname === "/about/") {
    return new Response(head ? null : renderAbout(), {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", ...headers },
    });
  }
  return null;
}

function breakdownList(stats) {
  const rows = stats.breakdown || [];
  if (!rows.length) return "<li>No downloads yet.</li>";
  return rows
    .map((b) => `<li><code>${escapeHtml(b.owner)}/${escapeHtml(b.repo)}</code> branch <code>${escapeHtml(b.branch)}</code> fork=${escapeHtml(b.fork)} → ${escapeHtml(b.count)}</li>`)
    .join("");
}

function sigilHtml() {
  return `<img class="sigil" src="/sigil.png" width="196" height="139" alt="Everblooming sigil">`;
}

function launchPartsHtml() {
  const items = LAUNCH_PARTS.map(
    (part) => `  <article class="launch-part" id="${escapeHtml(part.tag.slice(1))}">
    <h3><span class="hashtag">${escapeHtml(part.tag)}</span> ${escapeHtml(part.title)}</h3>
    <p>${escapeHtml(part.body)}</p>
  </article>`,
  ).join("\n");
  return `<section class="section launch-parts" id="launch-parts" data-slug="${SLUG}" aria-labelledby="launch-heading">
  <h2 id="launch-heading">Launch parts</h2>
  <p>Product-specific <code>#hashtag</code> parts for <strong>${PRODUCT}</strong> (<code>${SLUG}</code>). Not identical copy across Softwares. Shared About Aziel and the FoldLock corpus tip follow. Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>.</p>
${items}
</section>`;
}

function listHtml(items) {
  return items.map((line) => `<li>${escapeHtml(line)}</li>`).join("\n");
}

function aboutAzielSectionHtml() {
  const sources = ABOUT_SOURCES.map(
    (u) => `<a href="${escapeHtml(u)}">${escapeHtml(u.replace("https://www.azieleliab.com", ""))}</a>`,
  ).join(" · ");
  return `<section class="section about-aziel" id="about-aziel" aria-labelledby="about-aziel-heading">
  <h2 id="about-aziel-heading">About Aziel <span class="hashtag">#about-aziel</span></h2>
  <p>${escapeHtml(ABOUT_AZIEL.mission[0])} The public identity is the published work.</p>
  <p>Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>. Identity ${escapeHtml(ABOUT_AZIEL.identity)} only. Also known as ${escapeHtml(ABOUT_AZIEL.aka_only)} (alternateName only). GodLock is a product name.</p>
  <h3>Goals</h3>
  <ul>
${listHtml(ABOUT_AZIEL.goals)}
  </ul>
  <h3>Philosophy</h3>
  <ul>
${listHtml(ABOUT_AZIEL.philosophy)}
  </ul>
  <h3>Mission</h3>
  <ul>
${listHtml(ABOUT_AZIEL.mission)}
  </ul>
  <h3>Status</h3>
  <ul>
${listHtml(ABOUT_AZIEL.status)}
  </ul>
  <p>Published machine / Person surfaces only: ${sources}.</p>
</section>`;
}

function corpusFoldPackPanelHtml() {
  return `<section class="section fold-tip" id="foldlock-corpus-tip" aria-labelledby="fold-heading">
  <h2 id="fold-heading">FoldLock corpus tip <span class="hashtag">#foldlock-corpus-tip</span></h2>
  <p>${escapeHtml(TIP_PACK_SPEC)} — hash-verified in-process tip (label REAL). The full Aziel Digital Library remains on <a href="${LIVE_LIBRARY_ORIGIN}/">${LIVE_LIBRARY_ORIGIN}/</a> (label LIVE). In-process D1 is SLOT unless CORPUS_D1 is bound. This Worker does not contain the entire live library. <code>full_library_in_process</code> is false.</p>
  <p>${escapeHtml(TIP_PACK_LIMITATION)}</p>
  <p>Live index (not embedded): <a href="${LIVE_LIBRARY_INDEX}">${LIVE_LIBRARY_INDEX}</a>. Open and verify only through FragGate on aziel-runtime. This AZExchange tracker is not deployed and does not run the tip.</p>
</section>`;
}

function launchHtml() {
  return `${launchPartsHtml()}
${aboutAzielSectionHtml()}
${corpusFoldPackPanelHtml()}`;
}

function pageShell({ title, main }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(DESCRIPTION)}">
<meta name="author" content="${AUTHOR}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="${THEME.dark.bg}" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="${THEME.light.bg}" media="(prefers-color-scheme: light)">
<link rel="canonical" href="${HOST}/">
<link rel="icon" href="/sigil.png" type="image/png">
<style>${css()}</style>
</head>
<body>
  <a class="skip" href="#download">Skip to download</a>
  <div class="wrap">
    ${main}
  </div>
</body>
</html>
`;
}

export function renderAbout() {
  return pageShell({
    title: "About Aziel — AZExchange",
    main: `<header class="hero">
      ${sigilHtml()}
      <p class="flag">NOT DEPLOYED</p>
      <h1>AZExchange</h1>
      <p class="lede">${escapeHtml(DESCRIPTION)} Author ${AUTHOR}.</p>
      <a class="dl" id="download" href="/download">Download</a>
    </header>
    <main>
      ${launchHtml()}
    </main>
    <footer>
      <p>Apache-2.0 · forks always allowed · ${AUTHOR} · AZExchange ${VERSION}</p>
      <p><a href="${GITHUB_REPO}">GitHub</a> · <a href="/">Home</a> · <a href="/stats">Stats</a></p>
    </footer>`,
  });
}

export function renderHome(stats) {
  const downloads = Number(stats.downloads != null ? stats.downloads : stats.total) || 0;
  const views = Number(stats.views) || 0;
  const n = downloads.toLocaleString("en-US");
  const downloadWord = downloads === 1 ? "download" : "downloads";
  const viewWord = views === 1 ? "view" : "views";
  const gh = stats.github || {};
  return pageShell({
    title: "AZExchange",
    main: `<header class="hero">
      ${sigilHtml()}
      <p class="flag">NOT DEPLOYED</p>
      <h1>AZExchange</h1>
      <p class="lede">${escapeHtml(DESCRIPTION)} Advisory preview only. Version ${VERSION}.</p>
      <a class="dl" id="download" href="/download">Download</a>
      <p class="os" id="os-line">Node.js 20 or newer. No packages to install. One source archive, version ${VERSION}.</p>
    </header>
    <main>
      <section class="section" aria-labelledby="features-heading">
        <h2 id="features-heading">Features</h2>
        <ul class="features">
          <li>
            <h3>Explicit match</h3>
            <p>The request names one offer. A different offer, a different kind, or the same party on both sides is refused.</p>
          </li>
          <li>
            <h3>Quantity</h3>
            <p>Requested units must be available on that offer. Zero and overflow are refused. Nothing is reserved.</p>
          </li>
          <li>
            <h3>No settlement</h3>
            <p>No currency, token, payment, or transferable credit. A positive preview is advisory.</p>
          </li>
          <li>
            <h3>Forks</h3>
            <p>Forks are always allowed. Counts keep owner, repo, branch, and fork apart.</p>
          </li>
        </ul>
      </section>
      <section class="section" aria-labelledby="count-heading">
        <h2 id="count-heading">Counted downloads</h2>
        <p class="countline">${escapeHtml(n)} ${downloadWord} and ${escapeHtml(views.toLocaleString("en-US"))} ${viewWord} on this Worker, summed across branches and forks.</p>
        <p class="quiet">Archive ${escapeHtml(DEFAULT_ASSET)}. Version ${VERSION} is the version in package.json. Stars ${escapeHtml(gh.stars || 0)} · forks ${escapeHtml(gh.forks || 0)}. This tracker is not deployed. <code>GET /download</code> and <code>GET /go</code> serve the gzip with HTTP 200.</p>
        <pre id="install-cmd">curl -fsSL -A 'Mozilla/5.0' ${HOST}/install.sh | bash</pre>
        <details>
          <summary>Per owner, repo, branch, and fork</summary>
          <ul>${breakdownList(stats)}</ul>
        </details>
      </section>
      ${launchHtml()}
    </main>
    <footer>
      <p>Apache-2.0 · forks always allowed · ${AUTHOR} · AZExchange ${VERSION}</p>
      <p><a href="${GITHUB_REPO}">GitHub</a> · <a href="/about">About Aziel</a> · <a href="/stats">Stats</a> · <a href="/v1/skill">Skill</a> · <a href="/openapi.json">OpenAPI</a> · <a href="/mcp">MCP</a> · <a href="/count">Count</a></p>
    </footer>`,
  });
}
