import { e as createComponent, k as renderHead, l as renderScript, r as renderTemplate, h as createAstro } from '../chunks/astro/server_CtsYB3PN.mjs';
import 'piccolore';
import 'clsx';
import os from 'node:os';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const nodeId = process.env.NODE_ID || "local-dev";
  const nodeRegion = process.env.NODE_REGION || "local";
  const hostname = os.hostname();
  const platform = `${os.type()} ${os.arch()}`;
  const activeNodeHeader = Astro2.request.headers.get("x-edge-active-node") || Astro2.request.headers.get("x-active-node") || "Direct (No Edge Worker)";
  const failoverHeader = Astro2.request.headers.get("x-failover-triggered") || "false";
  const edgeLatencyHeader = Astro2.request.headers.get("x-edge-latency-ms") || "N/A";
  return renderTemplate`<html lang="en" data-astro-cid-j7pv25f6> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Alexander San Agustin - HA Infrastructure Testbed</title>${renderHead()}</head> <body data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <header data-astro-cid-j7pv25f6> <h1 data-astro-cid-j7pv25f6>Alexander San Agustin</h1> <p class="sub" data-astro-cid-j7pv25f6>Software Engineer & DevOps • High Availability (HA) Hybrid Testbed</p> </header> <!-- 1. Edge & Node Telemetry --> <section class="card" data-astro-cid-j7pv25f6> <h2 data-astro-cid-j7pv25f6> <span data-astro-cid-j7pv25f6>Infrastructure Telemetry</span> <span id="health-badge" class="badge badge-green" data-astro-cid-j7pv25f6>CHECKING...</span> </h2> <div class="grid" data-astro-cid-j7pv25f6> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Active Node (Edge Router)</div> <div class="stat-value" id="val-active-node" data-astro-cid-j7pv25f6>${activeNodeHeader}</div> </div> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Failover Status</div> <div class="stat-value" id="val-failover" data-astro-cid-j7pv25f6>${failoverHeader === "true" ? "\u26A0\uFE0F ACTIVE" : "NORMAL"}</div> </div> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Edge Latency</div> <div class="stat-value" id="val-edge-latency" data-astro-cid-j7pv25f6>${edgeLatencyHeader} ms</div> </div> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Node Identifier</div> <div class="stat-value" id="val-node-id" data-astro-cid-j7pv25f6>${nodeId}</div> </div> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Region / Environment</div> <div class="stat-value" id="val-node-region" data-astro-cid-j7pv25f6>${nodeRegion}</div> </div> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Process Uptime</div> <div class="stat-value" id="val-uptime" data-astro-cid-j7pv25f6>0s</div> </div> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Host Hostname</div> <div class="stat-value" data-astro-cid-j7pv25f6>${hostname}</div> </div> <div class="stat-box" data-astro-cid-j7pv25f6> <div class="stat-label" data-astro-cid-j7pv25f6>Architecture & OS</div> <div class="stat-value" data-astro-cid-j7pv25f6>${platform}</div> </div> </div> </section> <!-- 2. Resilience Simulator & Chaos Testing --> <section class="card" data-astro-cid-j7pv25f6> <h2 data-astro-cid-j7pv25f6>Resilience Simulator (Chaos Testing)</h2> <p style="color: var(--text-muted); font-size: 0.85rem;" data-astro-cid-j7pv25f6>
Forces this node to respond with <code data-astro-cid-j7pv25f6>HTTP 503 Service Unavailable</code> for 30 seconds.
        When routed through the <strong data-astro-cid-j7pv25f6>Cloudflare Worker</strong>, the Edge will detect the failure
        and automatically reroute traffic to the secondary standby node in real time.
</p> <div id="chaos-status-banner" class="badge-red" data-astro-cid-j7pv25f6>
🚨 Active Failure Simulation on this node. Remaining: <span id="chaos-seconds" data-astro-cid-j7pv25f6>30</span>s
</div> <div class="btn-group" data-astro-cid-j7pv25f6> <button id="btn-trigger-chaos" class="btn-danger" data-astro-cid-j7pv25f6>🚨 Simulate Failure (30s)</button> <button id="btn-reset-chaos" class="btn-success" data-astro-cid-j7pv25f6>✅ Restore Node</button> </div> </section> <!-- 3. Verification Endpoints --> <section class="card" data-astro-cid-j7pv25f6> <h2 data-astro-cid-j7pv25f6>Internal API Endpoints</h2> <ul class="endpoints" data-astro-cid-j7pv25f6> <li data-astro-cid-j7pv25f6> <span data-astro-cid-j7pv25f6><code data-astro-cid-j7pv25f6>GET /api/health</code> (Node healthcheck)</span> <a href="/api/health" target="_blank" data-astro-cid-j7pv25f6>Open JSON &rarr;</a> </li> <li data-astro-cid-j7pv25f6> <span data-astro-cid-j7pv25f6><code data-astro-cid-j7pv25f6>GET /api/node-info</code> (System telemetry)</span> <a href="/api/node-info" target="_blank" data-astro-cid-j7pv25f6>Open JSON &rarr;</a> </li> <li data-astro-cid-j7pv25f6> <span data-astro-cid-j7pv25f6><code data-astro-cid-j7pv25f6>GET /api/simulate-failure</code> (Chaos state)</span> <a href="/api/simulate-failure" target="_blank" data-astro-cid-j7pv25f6>Open JSON &rarr;</a> </li> <li data-astro-cid-j7pv25f6> <span data-astro-cid-j7pv25f6><code data-astro-cid-j7pv25f6>GET /resume.pdf</code> (Curriculum Vitae)</span> <a href="/resume.pdf" target="_blank" data-astro-cid-j7pv25f6>View PDF &rarr;</a> </li> </ul> </section> <!-- 4. Profile & Links --> <footer class="card" data-astro-cid-j7pv25f6> <h2 data-astro-cid-j7pv25f6>Professional Links</h2> <div class="links-footer" data-astro-cid-j7pv25f6> <a href="https://github.com/saiko31" target="_blank" rel="noopener noreferrer" data-astro-cid-j7pv25f6>GitHub (saiko31)</a> <a href="https://www.linkedin.com/in/alexander-san-agustin-melendez-86a875347" target="_blank" rel="noopener noreferrer" data-astro-cid-j7pv25f6>LinkedIn</a> <a href="/resume.pdf" download="Alexander San Agustin - Resume.pdf" data-astro-cid-j7pv25f6>Download Resume</a> </div> </footer> </div> ${renderScript($$result, "/Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/src/pages/index.astro?astro&type=script&index=0&lang.ts")} </body> </html>`;
}, "/Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/src/pages/index.astro", void 0);

const $$file = "/Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
