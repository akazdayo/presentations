import { expect, test } from "bun:test";
import config from "../../vite.config";
import { presentations } from "./presentations";

test("creates a cached build task for every presentation", () => {
  const tasks = config.run!.tasks!;
  for (const presentation of presentations) {
    const task = tasks[`presentation-${presentation.name}`] as {
      cache: { input: string[]; output: string[]; env: string[] };
    };
    expect(task.cache.input).toContain(
      `${presentation.route.split("/").slice(0, 2).join("/")}/**`,
    );
    expect(task.cache.input).toContain("shared/**");
    expect(task.cache.env).toContain("PAGES_BASE_PATH");
    expect(task.cache.output).toEqual([`.site-build/${presentation.route}/**`]);
  }
  expect((tasks.site as { dependsOn: string[] }).dependsOn).toHaveLength(
    presentations.length,
  );
  expect((tasks.check as { dependsOn: string[] }).dependsOn).toContain("test");
});

test("rejects missing or unknown presentation names", () => {
  for (const args of [["dev"], ["build", "unknown-presentation"]]) {
    const result = Bun.spawnSync(["bun", "run", "scripts/task.ts", ...args], {
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(result.success).toBe(false);
    expect(result.stderr.toString()).toContain(
      args.length === 1 ? "資料名を指定してください" : "資料が見つかりません",
    );
  }
});
