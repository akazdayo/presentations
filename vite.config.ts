import { defineConfig } from "vite-plus";
import { presentations } from "./scripts/lib/presentations";

const builds = Object.fromEntries(
  presentations.map((presentation) => {
    const directory = presentation.route.split("/").slice(0, 2).join("/");
    return [
      `presentation-${presentation.name}`,
      {
        command: `bun run scripts/build-presentation.ts ${JSON.stringify(presentation.route)}`,
        cache: {
          env: ["PAGES_BASE_PATH"],
          input: [
            `${directory}/**`,
            `!${directory}/**/node_modules/**`,
            `!${directory}/**/dist/**`,
            `!${directory}/**/.slidev/**`,
            "shared/**",
            "scripts/build-presentation.ts",
            "scripts/lib/presentations.ts",
            "flake.nix",
            "flake.lock",
            "vite.config.ts",
            "package.json",
            "bun.lock",
          ],
          output: [`.site-build/${presentation.route}/**`],
        },
      },
    ];
  }),
);

export default defineConfig({
  run: {
    tasks: {
      ...builds,
      site: {
        command: "bun run scripts/build-site.ts",
        dependsOn: Object.keys(builds),
        cache: false,
      },
      build: { command: "bun run scripts/task.ts build", cache: false },
      dev: { command: "bun run scripts/task.ts dev", cache: false },
      test: { command: "bun test scripts/lib", cache: false },
      create: { command: "bun run scripts/create.ts", cache: false },
      format: { command: "nix fmt", cache: false },
      check: {
        command: "nix flake check",
        dependsOn: ["test"],
        cache: false,
      },
    },
  },
});
