import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    // Prefetch the route a visitor is aiming at, so navigation feels instant.
    // "intent" fires on pointer-down/focus rather than hover, which avoids
    // burning bandwidth on every cursor pass over a link.
    defaultPreload: "intent",
    defaultPreloadDelay: 80,
    defaultViewTransition: true,
    defaultPreloadStaleTime: 30_000,
  });

  return router;
};
