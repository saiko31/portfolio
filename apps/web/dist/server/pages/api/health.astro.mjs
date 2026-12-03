import { i as isFailing, g as getFailureRemainingSeconds } from '../../chunks/chaos_BWYhhWEu.mjs';
export { renderers } from '../../renderers.mjs';

const GET = async () => {
  if (isFailing()) {
    return new Response(
      JSON.stringify({
        status: "degraded",
        simulatedFailure: true,
        remainingSeconds: getFailureRemainingSeconds(),
        nodeId: process.env.NODE_ID || "local-node"
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
  return new Response(
    JSON.stringify({
      status: "healthy",
      timestamp: Date.now(),
      nodeId: process.env.NODE_ID || "local-node",
      nodeRegion: process.env.NODE_REGION || "local"
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" }
    }
  );
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
