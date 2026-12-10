import type { Presentation } from "./presentations";

export function changedRoutes(
  presentations: Presentation[],
  paths: string[],
): Set<string> {
  if (paths.some((path) => !/^\d{4}\/[^/]+\//.test(path))) {
    return new Set(presentations.map((presentation) => presentation.route));
  }
  return new Set(
    presentations
      .filter((presentation) =>
        paths.some((path) =>
          path.startsWith(
            `${presentation.route.split("/").slice(0, 2).join("/")}/`,
          ),
        ),
      )
      .map((presentation) => presentation.route),
  );
}
