import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { createRouterBuilder } from "./index.ts";

test("export default", () => {
  expect(typeof createRouterBuilder).toBe("function");
});

test.each(["node", "browser"])("the package has a build for %s", (target) => {
  const { exports } = JSON.parse(
    readFileSync(new URL("../package.json", import.meta.url), "utf8"),
  ) as { exports: Record<string, Record<string, unknown>> };
  expect(exports["."]).toHaveProperty([target, "import"]);
});
