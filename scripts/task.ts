import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { presentations, repositoryRoot, run } from "./lib/presentations";

const [action, name, ...extra] = process.argv.slice(2);
if ((action !== "build" && action !== "dev") || extra.length > 0) {
  throw new Error("Usage: vp run build [name] or vp run dev <name>");
}
if (action === "dev" && !name) {
  throw new Error("資料名を指定してください: vp run dev <name>");
}

const presentation = name && presentations.find((item) => item.name === name);
if (name && !presentation) {
  throw new Error(`資料が見つかりません: ${name}`);
}

if (action === "build") {
  run(
    "bun",
    ["x", "vp", "run", presentation ? `presentation-${name}` : "site"],
    repositoryRoot,
  );
  if (presentation) {
    const source = join(repositoryRoot, ".site-build", presentation.route);
    const output = join(repositoryRoot, "_site", presentation.route);
    rmSync(output, { force: true, recursive: true });
    mkdirSync(dirname(output), { recursive: true });
    cpSync(source, output, { recursive: true });
    console.log(`Generated ${output}`);
  }
} else if (presentation?.kind === "typst") {
  run("nix", ["run", `.#watch-${presentation.target}`], repositoryRoot);
} else if (presentation) {
  const cwd = join(repositoryRoot, presentation.source);
  run("bun", ["install", "--frozen-lockfile", "--ignore-scripts"], cwd);
  run("bun", ["run", "dev"], cwd);
}
