import os from 'node:os';
export { renderers } from '../../renderers.mjs';

const GET = async () => {
  return new Response(
    JSON.stringify({
      nodeId: process.env.NODE_ID || "local-dev",
      nodeRegion: process.env.NODE_REGION || "local",
      uptime: Math.floor(process.uptime()),
      hostname: os.hostname(),
      arch: os.arch(),
      platform: os.platform(),
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    }
  );
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
