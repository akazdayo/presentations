import { rmSync } from "node:fs";
import { join } from "node:path";
import {
  buildPresentationForSite,
  presentations,
  repositoryRoot,
} from "./lib/presentations";

const presentation = presentations.find(
  ({ route }) => route === process.argv[2],
);
if (!presentation) throw new Error(`Unknown presentation: ${process.argv[2]}`);
const output = join(repositoryRoot, ".site-build");
rmSync(join(output, presentation.route), { force: true, recursive: true });
buildPresentationForSite(
  presentation,
  output,
  (process.env.PAGES_BASE_PATH ?? "").replace(/\/+$/, ""),
);
