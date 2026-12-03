import { g as getFailureRemainingSeconds, i as isFailing, s as simulateFailure, r as resetFailure } from '../../chunks/chaos_BWYhhWEu.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async ({ url }) => {
  const duration = Number(url.searchParams.get("duration")) || 30;
  simulateFailure(duration);
  return new Response(
    JSON.stringify({
      message: `Simulated failure activated for ${duration} seconds.`,
      nodeId: process.env.NODE_ID || "local-node",
      remainingSeconds: duration
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" }
    }
  );
};
const DELETE = async () => {
  resetFailure();
  return new Response(
    JSON.stringify({
      message: "Simulated failure deactivated. Node is back to healthy.",
      nodeId: process.env.NODE_ID || "local-node"
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" }
    }
  );
};
const GET = async ({ url }) => {
  const action = url.searchParams.get("action");
  if (action === "trigger") {
    const duration = Number(url.searchParams.get("duration")) || 30;
    simulateFailure(duration);
  } else if (action === "reset") {
    resetFailure();
  }
  return new Response(
    JSON.stringify({
      isFailing: isFailing(),
      remainingSeconds: getFailureRemainingSeconds(),
      nodeId: process.env.NODE_ID || "local-node"
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" }
    }
  );
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
