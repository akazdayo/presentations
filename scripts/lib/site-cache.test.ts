import { expect, test } from "bun:test";
import { presentations } from "./presentations";
import { changedRoutes } from "./site-cache";

test("rebuilds only changed presentations unless shared files change", () => {
  const routes = presentations.map(({ route }) => route);
  const route = routes.find((value) => value === "2026/nix-lt")!;
  expect([...changedRoutes(presentations, ["2026/nix-lt/slides.md"])]).toEqual([
    route,
  ]);
  expect(changedRoutes(presentations, ["shared/logo.svg"])).toEqual(
    new Set(routes),
  );
  expect(changedRoutes(presentations, ["2026/deleted/slides.md"]).size).toBe(0);
  expect(changedRoutes(presentations, []).size).toBe(0);
});
