/**
 * AZExchange download-tracker read surface.
 * /v1 and /mcp do not increment DOWNLOADS. GET never enables mesh.
 * This Worker does not run preview-match and it is not a second FragGate door.
 * Author: Aziel Eliab only. SPDX-License-Identifier: Apache-2.0
 * This tracker is not deployed.
 */
import { classifyV1Path, doorTargetUrl } from "./door.js";

const PRODUCT = "azexchange";
const NAME = "AZExchange";
const VERSION = "0.1.0";
const SPEC = "preview-match";
const AUTHOR = "Aziel Eliab";
const HOST = "https://azexchange-download-tracker.vibelock.workers.dev";
const GITHUB = "https://github.com/AzielEliab/AZExchange";
const CATALOG_MCP = "https://aziel-runtime.vibelock.workers.dev/mcp";
const FRAGGATE_CALL = "https://aziel-runtime.vibelock.workers.dev/v1/fraggate/call";
const MOTTO =
  "Match an explicitly targeted resource offer and request without currency or settlement. The preview is advisory.";
const LIMITATION =
  "AZExchange 0.1.0 matches an explicitly targeted resource offer and request without currency or settlement. The checked-in preview is advisory only. Fixture times are caller-supplied Unix seconds and are not trusted timestamps. A positive result does not allocate a resource, authenticate a party, or mint a receipt. This Worker counts downloads and serves the source archive. It does not run preview-match. It is not deployed. Hosted FragGate on aziel-runtime remains the fabric door. GET never enables mesh. Author: Aziel Eliab only. Apache-2.0. Forks are always allowed.";

const READ_OPS = ["health", "skill", "doctor", "limitation", "describe"];
const DOOR_NOTE =
  "This Worker serves the counted source archive and read-only status. It does not run preview-match. Local preview: npm run preview -- fixtures/example.json. GET never enables mesh. /v1 and /mcp do not increment. This tracker is not deployed.";

const SKILL = `---
name: azexchange
description: >-
  Match an explicitly targeted resource offer and request without currency or
  settlement. Advisory preview only. Author Aziel Eliab. Not deployed.
---

# AZExchange

${MOTTO}

Author: **Aziel Eliab**. Identity is Aziel Eliab only.
Version: ${VERSION}
GitHub: ${GITHUB}
Download tracker: ${HOST}/download
Stats: ${HOST}/stats
Archive: azexchange-0.1.0.tar.gz (built from this repository; package.json ${VERSION})

${DOOR_NOTE}

Always send \`User-Agent: Mozilla/5.0\`.

## This Worker

| Method | Path | What |
|--------|------|------|
| GET | \`/download\` | Counted gzip of azexchange-0.1.0.tar.gz. HTTP 200. No GitHub redirect. |
| GET | \`/go\` | Same archive. HTTP 200. |
| GET | \`/stats\` | Full counter JSON. Does not increment. |
| GET | \`/count\` | Compact counter JSON. Does not increment. |
| GET | \`/v1/health\` | Tracker liveness. Does not increment. Not a deploy claim. |
| GET | \`/v1/skill\` | This markdown. Does not increment. |
| GET | \`/v1/doctor\` | Read-only self-check. Does not increment. |
| GET | \`/v1/limitation\` | Honesty text. Does not increment. |
| GET | \`/v1/describe\` | Read-only describe. Does not increment. |
| GET | \`/v1/fraggate/list\` | PROXY to aziel-runtime. Not a second door. |
| POST | \`/v1/fraggate/call\` | PROXY to aziel-runtime. FragGate remains the executable door. |
| GET | \`/v1/mesh\` | PROXY. Does not enable mesh. |
| GET | \`/mcp\` | MCP docs. Does not increment. |
| POST | \`/mcp\` | JSON-RPC for the read-only tools below. |

Catalog MCP: \`${CATALOG_MCP}\`. This tracker is not a Softwares-tab claim.
Local preview: \`npm test\` and \`npm run preview -- fixtures/example.json\`.

## Preview

- The library refuses a self-match, a different offer, an expired offer, and a quantity that is zero or larger than the offer.
- Kinds are storage, compute, bandwidth, research, and service.
- No currency. No settlement. Forks are always allowed.
`;

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders() },
  });
}

function describeBody() {
  return {
    ok: true,
    product: PRODUCT,
    name: NAME,
    spec: SPEC,
    version: VERSION,
    author: AUTHOR,
    identity: "Aziel Eliab only",
    license: "Apache-2.0",
    forks: "always allowed",
    github: GITHUB,
    motto: MOTTO,
    surface: "download-tracker",
    asset: "azexchange-0.1.0.tar.gz",
    deployed: false,
    tracker_status: "not deployed",
    advisory: true,
    currency: false,
    settlement: false,
    software_tab: false,
    preview_runs_here: false,
    local: { command: "npm run preview -- fixtures/example.json" },
    door: "fraggate",
    slug: PRODUCT,
    read_ops_here: READ_OPS,
    agent_path: FRAGGATE_CALL,
    note: DOOR_NOTE,
  };
}

function healthBody() {
  return {
    ok: true,
    product: PRODUCT,
    name: NAME,
    spec: SPEC,
    version: VERSION,
    author: AUTHOR,
    surface: "download-tracker",
    deployed: false,
    tracker_status: "not deployed",
    software_tab: false,
    door: "fraggate",
    slug: PRODUCT,
    kv_increment: false,
    mesh_enabled_by_get: false,
    note: DOOR_NOTE,
  };
}

function doctorBody() {
  return {
    ok: true,
    product: PRODUCT,
    spec: SPEC,
    version: VERSION,
    author: AUTHOR,
    identity: "Aziel Eliab only",
    worker_local: true,
    fraggate_live: false,
    deployed: false,
    tracker_status: "not deployed",
    asset: "azexchange-0.1.0.tar.gz",
    preview_runs_here: false,
    currency: false,
    settlement: false,
    note: "Read-only self-check. preview-match stays in the local Node library after install. This response does not enable mesh, does not allocate a resource, and does not claim this tracker is deployed.",
  };
}

function doorRefusal(op) {
  return {
    ok: false,
    code: "AZEXCHANGE-DOOR",
    op,
    spec: SPEC,
    door: "fraggate",
    slug: PRODUCT,
    deployed: false,
    advisory: true,
    agent_path: FRAGGATE_CALL,
    local: "npm run preview -- fixtures/example.json",
    note: `This Worker does not run \`${op}\`. Use the local AZExchange preview. Nothing was allocated and nothing was enabled.`,
  };
}

function openapiSpec() {
  return {
    openapi: "3.0.3",
    info: {
      title: "AZExchange download tracker",
      version: VERSION,
      description: DOOR_NOTE,
      license: { name: "Apache-2.0", url: "https://www.apache.org/licenses/LICENSE-2.0" },
    },
    servers: [{ url: HOST }],
    paths: {
      "/download": { get: { operationId: "downloadArchive", summary: "Counted download of azexchange-0.1.0.tar.gz", responses: { "200": { description: "gzip archive" } } } },
      "/go": { get: { operationId: "goArchive", summary: "Same counted gzip. HTTP 200.", responses: { "200": { description: "gzip archive" } } } },
      "/stats": { get: { operationId: "stats", summary: "Full counter JSON. Does not increment.", responses: { "200": { description: "stats JSON" } } } },
      "/count": { get: { operationId: "downloadCount", summary: "Compact counter JSON. Does not increment.", responses: { "200": { description: "count JSON" } } } },
      "/v1/health": { get: { operationId: "health", summary: "Tracker liveness. Not a deploy claim.", responses: { "200": { description: "health" } } } },
      "/v1/skill": { get: { operationId: "skill", summary: "Skill markdown", responses: { "200": { description: "markdown" } } } },
      "/v1/doctor": { get: { operationId: "doctor", summary: "Read-only self-check", responses: { "200": { description: "doctor" } } } },
      "/v1/limitation": { get: { operationId: "limitation", summary: "Honesty text", responses: { "200": { description: "limitation" } } } },
      "/v1/describe": { get: { operationId: "describe", summary: "Read-only describe", responses: { "200": { description: "describe" } } } },
      "/mcp": { post: { operationId: "mcp", summary: "MCP JSON-RPC for read-only AZExchange tracker tools", responses: { "200": { description: "JSON-RPC" } } } },
    },
  };
}

function mcpTools() {
  return [
    { name: "azexchange_health", description: "Tracker liveness. Does not run preview-match or enable mesh. Does not claim deploy.", inputSchema: { type: "object", properties: {} } },
    { name: "azexchange_skill", description: "Skill markdown for AZExchange 0.1.0.", inputSchema: { type: "object", properties: {} } },
    { name: "azexchange_doctor", description: "Read-only self-check of this download tracker.", inputSchema: { type: "object", properties: {} } },
    { name: "azexchange_limitation", description: "AZExchange honesty text. Advisory preview. No currency or settlement.", inputSchema: { type: "object", properties: {} } },
    { name: "azexchange_describe", description: "Read-only describe of the local preview and this tracker.", inputSchema: { type: "object", properties: {} } },
  ];
}

function mcpInitialize() {
  return {
    protocolVersion: "2025-03-26",
    capabilities: { tools: { listChanged: false } },
    serverInfo: { name: "azexchange-download-tracker", version: VERSION },
    instructions: DOOR_NOTE + " Catalog MCP remains " + CATALOG_MCP + ". This tracker does not execute preview-match.",
  };
}

function readTool(name) {
  if (name === "azexchange_health" || name === "health") return healthBody();
  if (name === "azexchange_skill" || name === "skill") return { skill: SKILL };
  if (name === "azexchange_doctor" || name === "doctor") return doctorBody();
  if (name === "azexchange_limitation" || name === "limitation") return { ok: true, limitation: LIMITATION, version: VERSION, spec: SPEC };
  if (name === "azexchange_describe" || name === "describe") return describeBody();
  return null;
}

async function handleMcp(request) {
  if (request.method === "GET" || request.method === "HEAD") {
    const docs = {
      product: PRODUCT,
      spec: SPEC,
      version: VERSION,
      author: AUTHOR,
      protocol: "mcp",
      door: "fraggate",
      slug: PRODUCT,
      catalog_mcp: CATALOG_MCP,
      tools: mcpTools().map((t) => t.name),
      deployed: false,
      note: DOOR_NOTE,
    };
    if (request.method === "HEAD") return new Response(null, { status: 200, headers: corsHeaders() });
    return json(docs);
  }
  if (request.method !== "POST") return json({ error: "method not allowed" }, 405);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }
  const id = body && Object.prototype.hasOwnProperty.call(body, "id") ? body.id : null;
  const method = body && body.method;
  const params = (body && body.params) || {};
  if (method === "initialize") return json({ jsonrpc: "2.0", id, result: mcpInitialize() });
  if (method === "notifications/initialized" || method === "initialized") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }
  if (method === "ping") return json({ jsonrpc: "2.0", id, result: {} });
  if (method === "tools/list") return json({ jsonrpc: "2.0", id, result: { tools: mcpTools() } });
  if (method === "tools/call") {
    const name = params.name;
    const data = readTool(name);
    if (!data) {
      return json({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{
            type: "text",
            text: JSON.stringify({
              ok: false,
              code: "AZEXCHANGE-DOOR",
              error: "Unknown or non-local tool. preview-match stays on the local library. This Worker did not execute it.",
              agent_path: FRAGGATE_CALL,
              catalog_mcp: CATALOG_MCP,
            }, null, 2),
          }],
        },
      });
    }
    if (name === "azexchange_skill" || name === "skill") {
      return json({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: SKILL }] } });
    }
    return json({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] } });
  }
  return json({
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: "Method not found. Use initialize, tools/list, tools/call." },
  });
}

function runtimeFetcher(env) {
  if (env && env.AZIEL_RUNTIME && typeof env.AZIEL_RUNTIME.fetch === "function") return env.AZIEL_RUNTIME;
  return null;
}

async function proxyDoor(request, url, env) {
  const dest = doorTargetUrl(url.pathname, request.url, env);
  if (!dest) return json({ ok: false, error: "not a door path", path: url.pathname, door: "fraggate" }, 404);
  const headers = new Headers();
  const pass = ["content-type", "accept", "authorization", "user-agent", "mcp-protocol-version", "mcp-session-id"];
  for (const name of pass) {
    const v = request.headers.get(name);
    if (v) headers.set(name, v);
  }
  if (!headers.has("user-agent") && !headers.has("User-Agent")) headers.set("User-Agent", "Mozilla/5.0 azexchange/0.1.0");
  const init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }
  try {
    const fetcher = runtimeFetcher(env);
    const res = fetcher ? await fetcher.fetch(dest, init) : await fetch(dest, init);
    const outHeaders = new Headers();
    const ctype = res.headers.get("content-type");
    if (ctype) outHeaders.set("content-type", ctype);
    for (const [k, v] of Object.entries(corsHeaders())) outHeaders.set(k, v);
    outHeaders.set("X-Aziel-Door", "proxy");
    outHeaders.set("X-Aziel-Door-Origin", dest);
    outHeaders.set("Cache-Control", "private, no-store");
    return new Response(res.body, { status: res.status, headers: outHeaders });
  } catch (exc) {
    return json({
      ok: false,
      error: "fraggate_proxy_failed",
      detail: String(exc && exc.message ? exc.message : exc).slice(0, 240),
      origin: dest,
      agent_path: FRAGGATE_CALL,
      door: "fraggate",
      slug: PRODUCT,
      note: "The proxy failed. Nothing was enabled on this Worker.",
    }, 502);
  }
}

export async function handleRuntimeApi(request, url, env) {
  const stripped = url.pathname.replace(/\/+$/, "") || "/";
  if (stripped === "/mcp") return handleMcp(request);

  const classified = classifyV1Path(url.pathname);
  if (classified.kind === "door") return proxyDoor(request, url, env);

  const path = stripped;
  const isApi = path === "/v1" || path.startsWith("/v1/") || path === "/openapi.json";
  if (!isApi) return null;

  if (classified.kind === "multi") {
    return json({
      ok: false,
      error: "not a local op",
      code: "NOT_LOCAL_OP",
      path: classified.path,
      note: "Local reads are a single /v1/{op} segment. FragGate and mesh paths proxy to aziel-runtime and do not increment downloads.",
    }, 404);
  }

  if (path === "/openapi.json" && request.method === "GET") return json(openapiSpec());
  if (path === "/v1" && request.method === "GET") {
    return json({
      ok: true,
      product: PRODUCT,
      spec: SPEC,
      version: VERSION,
      read_ops: READ_OPS,
      door: "fraggate",
      deployed: false,
      kv_increment: false,
      note: DOOR_NOTE,
    });
  }
  if (request.method === "GET" && path === "/v1/health") return json(healthBody());
  if (request.method === "GET" && path === "/v1/skill") {
    return new Response(SKILL, {
      status: 200,
      headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "private, no-store", ...corsHeaders() },
    });
  }
  if (request.method === "GET" && path === "/v1/doctor") return json(doctorBody());
  if (request.method === "GET" && path === "/v1/limitation") {
    return json({ ok: true, product: PRODUCT, spec: SPEC, version: VERSION, author: AUTHOR, limitation: LIMITATION, deployed: false, advisory: true });
  }
  if (request.method === "GET" && path === "/v1/describe") return json(describeBody());

  if (classified.kind === "local" && classified.op) {
    const op = classified.op;
    if (request.method === "GET" && !READ_OPS.includes(op)) {
      return json({ ...doorRefusal(op), hint: "Use the local AZExchange preview. GET does not enable this op." }, 405);
    }
    if (request.method === "POST") return json(doorRefusal(op), 400);
    if (request.method !== "GET") return json({ ok: false, code: "AZEXCHANGE-METHOD", note: "Method not allowed." }, 405);
  }

  return json({ error: "not found", product: PRODUCT, note: DOOR_NOTE }, 404);
}

export const RUNTIME_TEXT = { LIMITATION, MOTTO, VERSION, DOOR_NOTE, SPEC };
