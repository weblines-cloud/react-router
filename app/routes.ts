import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  // Resource route: no component, just a JSON response for the platform's health check.
  route("health", "routes/health.ts"),
] satisfies RouteConfig;
