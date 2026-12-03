import 'piccolore';
import { n as decodeKey } from './chunks/astro/server_CtsYB3PN.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_CjI6n_ha.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/","cacheDir":"file:///Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/node_modules/.astro/","outDir":"file:///Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/dist/","srcDir":"file:///Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/src/","publicDir":"file:///Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/public/","buildClientDir":"file:///Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/dist/client/","buildServerDir":"file:///Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/dist/server/","adapterName":"@astrojs/node","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"../../node_modules/astro/dist/assets/endpoint/node.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/health","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/health\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"health","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/health.ts","pathname":"/api/health","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/node-info","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/node-info\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"node-info","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/node-info.ts","pathname":"/api/node-info","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/simulate-failure","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/simulate-failure\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"simulate-failure","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/simulate-failure.ts","pathname":"/api/simulate-failure","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":":root{--bg: #12141a;--card-bg: #1c202a;--border: #2e3547;--text: #e2e8f0;--text-muted: #8b95a8;--accent: #38bdf8;--green: #22c55e;--red: #ef4444;--yellow: #f59e0b}[data-astro-cid-j7pv25f6]{box-sizing:border-box;margin:0;padding:0}body{background-color:var(--bg);color:var(--text);font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:14px;line-height:1.6;padding:2rem 1rem}.container[data-astro-cid-j7pv25f6]{max-width:860px;margin:0 auto;display:flex;flex-direction:column;gap:1.5rem}header[data-astro-cid-j7pv25f6]{border-bottom:1px solid var(--border);padding-bottom:1rem}h1[data-astro-cid-j7pv25f6]{font-size:1.5rem;color:var(--accent);margin-bottom:.25rem}p[data-astro-cid-j7pv25f6].sub{color:var(--text-muted);font-size:.95rem}.card[data-astro-cid-j7pv25f6]{background:var(--card-bg);border:1px solid var(--border);border-radius:8px;padding:1.25rem}.card[data-astro-cid-j7pv25f6] h2[data-astro-cid-j7pv25f6]{font-size:1.1rem;margin-bottom:1rem;display:flex;align-items:center;justify-content:space-between;color:#f1f5f9}.grid[data-astro-cid-j7pv25f6]{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.75rem}.stat-box[data-astro-cid-j7pv25f6]{background:#00000040;border:1px solid var(--border);padding:.75rem;border-radius:6px}.stat-label[data-astro-cid-j7pv25f6]{font-size:.75rem;text-transform:uppercase;color:var(--text-muted);letter-spacing:.5px}.stat-value[data-astro-cid-j7pv25f6]{font-size:1.05rem;font-weight:600;margin-top:.25rem;word-break:break-all}.badge[data-astro-cid-j7pv25f6]{display:inline-block;padding:.2rem .5rem;border-radius:4px;font-size:.8rem;font-weight:700}.badge-green[data-astro-cid-j7pv25f6]{background:#22c55e33;color:var(--green);border:1px solid var(--green)}.badge-red[data-astro-cid-j7pv25f6]{background:#ef444433;color:var(--red);border:1px solid var(--red)}.badge-yellow[data-astro-cid-j7pv25f6]{background:#f59e0b33;color:var(--yellow);border:1px solid var(--yellow)}.badge-blue[data-astro-cid-j7pv25f6]{background:#38bdf833;color:var(--accent);border:1px solid var(--accent)}.btn-group[data-astro-cid-j7pv25f6]{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1rem}button[data-astro-cid-j7pv25f6]{font-family:inherit;font-size:.9rem;font-weight:600;padding:.6rem 1rem;border-radius:6px;cursor:pointer;border:1px solid transparent;transition:opacity .2s}button[data-astro-cid-j7pv25f6]:hover{opacity:.85}.btn-danger[data-astro-cid-j7pv25f6]{background:var(--red);color:#fff}.btn-success[data-astro-cid-j7pv25f6]{background:var(--green);color:#fff}.btn-outline[data-astro-cid-j7pv25f6]{background:transparent;border-color:var(--border);color:var(--text)}ul[data-astro-cid-j7pv25f6].endpoints{list-style:none;display:flex;flex-direction:column;gap:.5rem}ul[data-astro-cid-j7pv25f6].endpoints li[data-astro-cid-j7pv25f6]{display:flex;justify-content:space-between;align-items:center;background:#0003;padding:.5rem .75rem;border-radius:4px;border:1px solid var(--border)}a[data-astro-cid-j7pv25f6]{color:var(--accent);text-decoration:none}a[data-astro-cid-j7pv25f6]:hover{text-decoration:underline}.links-footer[data-astro-cid-j7pv25f6]{display:flex;gap:1.5rem;margin-top:.5rem}#chaos-status-banner[data-astro-cid-j7pv25f6]{display:none;padding:.75rem 1rem;border-radius:6px;margin-top:.75rem;font-weight:600}\n"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/api/health@_@ts":"pages/api/health.astro.mjs","\u0000@astro-page:src/pages/api/node-info@_@ts":"pages/api/node-info.astro.mjs","\u0000@astro-page:src/pages/api/simulate-failure@_@ts":"pages/api/simulate-failure.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:../../node_modules/astro/dist/assets/endpoint/node@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_C1QEeCNf.mjs","/Users/alexsanagustin/Projectos/portfolio_web/portfolio/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_r9svL3b8.mjs","/Users/alexsanagustin/Projectos/portfolio_web/portfolio/node_modules/unstorage/drivers/fs-lite.mjs":"chunks/fs-lite_COtHaKzy.mjs","/Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/src/pages/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.tjdcTlMv.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/src/pages/index.astro?astro&type=script&index=0&lang.ts","const a=document.getElementById(\"health-badge\"),i=document.getElementById(\"chaos-status-banner\"),r=document.getElementById(\"chaos-seconds\"),m=document.getElementById(\"val-uptime\"),g=document.getElementById(\"btn-trigger-chaos\"),f=document.getElementById(\"btn-reset-chaos\");function h(e){const t=Math.floor(e/86400),l=Math.floor(e%(3600*24)/3600),o=Math.floor(e%3600/60),s=Math.floor(e%60);return`${t>0?t+\"d \":\"\"}${l}h ${o}m ${s}s`}async function c(){try{const e=performance.now(),t=await fetch(\"/api/health\"),l=Math.round(performance.now()-e);if(t.status===200)a.textContent=`200 OK (${l}ms)`,a.className=\"badge badge-green\",i.style.display=\"none\";else if(t.status===503){const n=await t.json();a.textContent=\"503 DEGRADED\",a.className=\"badge badge-red\",i.style.display=\"block\",r&&n.remainingSeconds!==void 0&&(r.textContent=n.remainingSeconds)}else a.textContent=`STATUS ${t.status}`,a.className=\"badge badge-yellow\";const o=t.headers.get(\"x-active-node\"),s=t.headers.get(\"x-failover-triggered\"),d=t.headers.get(\"x-edge-latency-ms\");if(o){const n=document.getElementById(\"val-active-node\");n&&(n.textContent=o)}if(s!==null){const n=document.getElementById(\"val-failover\");n&&(n.textContent=s===\"true\"?\"⚠️ ACTIVE\":\"NORMAL\")}if(d){const n=document.getElementById(\"val-edge-latency\");n&&(n.textContent=`${d} ms`)}}catch{a.textContent=\"UNREACHABLE\",a.className=\"badge badge-red\"}try{const e=await fetch(\"/api/node-info\");if(e.ok){const t=await e.json();m&&(m.textContent=h(t.uptime))}}catch{}}g?.addEventListener(\"click\",async()=>{try{await fetch(\"/api/simulate-failure?duration=30\",{method:\"POST\"}),c()}catch(e){alert(\"Failed to trigger failure simulation: \"+e.message)}});f?.addEventListener(\"click\",async()=>{try{await fetch(\"/api/simulate-failure\",{method:\"DELETE\"}),c()}catch(e){alert(\"Failed to restore node: \"+e.message)}});c();setInterval(c,2e3);"]],"assets":["/favicon.ico","/favicon.svg","/resume.pdf","/assets/GitHub_Invertocat_White.png","/assets/KSU_icon.png","/assets/homelab_icon.png","/assets/linkedin-logo-linkedin-icon-transparent-free-png.webp"],"buildFormat":"directory","checkOrigin":false,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"dtf/h85jiQ39p3jxaYnjtjQZ/HYYk+DvY7dBTmtaiJw=","sessionConfig":{"driver":"fs-lite","options":{"base":"/Users/alexsanagustin/Projectos/portfolio_web/portfolio/apps/web/node_modules/.astro/sessions"}}});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = () => import('./chunks/fs-lite_COtHaKzy.mjs');

export { manifest };
