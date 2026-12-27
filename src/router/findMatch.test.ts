import { describe, expect, test } from "vitest";
import { createRoute, createSegmentRoute } from "../routes/create.ts";
import { LocalizedEndRoute } from "../routes/index.ts";
import type { Routes } from "../types.ts";
import { findMatch } from "./findMatch.ts";

test("find without routes returns null", () => {
  const routes: Routes<never, never> = [];
  expect(findMatch("/", routes)).toBe(null);
});

test("unknown localized route", () => {
  const ref = Symbol("ref");
  const routes = [new LocalizedEndRoute(new Map(), ref)];
  const findUnknownLocalizedMatch = () => findMatch("/", routes, "it");
  if (process.env.NODE_ENV === "production") {
    expect(findUnknownLocalizedMatch).toThrow();
  } else {
    expect(findUnknownLocalizedMatch).toThrow(
      "Unknown localized route for locale it",
    );
  }
});

test("find match segment without default route", () => {
  const routes = [createSegmentRoute("/post", "/post")];
  expect(findMatch("/post", routes)).toBe(null);
});

test("find segments with multiple named params", () => {
  const rootSegment = createSegmentRoute("/:param1", "/:param1");
  const routes = [rootSegment];

  const nestedSegment = createSegmentRoute("/:param2", "/:param1/:param2");
  rootSegment.nestedRoutes.push(nestedSegment);

  const ref = Symbol("ref");
  nestedSegment.defaultRoute = createRoute("", "/:param1/:param2", ref);

  const match = findMatch("/1/2", routes)!;
  expect(match).toBeTruthy();
  expect(match.path).toBe("/1/2");
  expect(match.namedParams).toEqual(
    new Map([
      ["param1", "1"],
      ["param2", "2"],
    ]),
  );
});

describe("params of a segment that does not match in the end", () => {
  const ref = Symbol("ref");

  test("are not kept for the next routes", () => {
    const userSegment = createSegmentRoute<never, symbol>("/:user", "/:user");
    userSegment.nestedRoutes.push(
      createRoute("/settings", "/:user/settings", ref),
    );
    const routes = [
      userSegment,
      createRoute<never, symbol>("/static/x", "/static/x", ref),
      createRoute<never, symbol>("/:page/about", "/:page/about", ref),
    ];

    expect(findMatch("/static/x", routes)!.namedParams).toBe(undefined);
    expect(findMatch("/team/about", routes)!.namedParams).toEqual(
      new Map([["page", "team"]]),
    );
  });

  test("are not kept inside a parent segment", () => {
    const teamSegment = createSegmentRoute<never, symbol>("/:team", "/:team");
    const userSegment = createSegmentRoute<never, symbol>(
      "/:user",
      "/:team/:user",
    );
    userSegment.nestedRoutes.push(
      createRoute("/settings", "/:team/:user/settings", ref),
    );
    teamSegment.nestedRoutes.push(
      userSegment,
      createRoute("/:page/about", "/:team/:page/about", ref),
    );

    expect(findMatch("/a/b/about", [teamSegment])!.namedParams).toEqual(
      new Map([
        ["team", "a"],
        ["page", "b"],
      ]),
    );
  });
});

describe("find with /*", () => {
  const ref = Symbol("ref");
  const routes = [createRoute("/test/{*rest}", "/test/{*rest}", ref)];

  test("/test/", () => {
    const match = findMatch("/test/", routes)!;
    expect(match).toBeTruthy();
    expect(match.namedParams).toEqual(new Map([["rest", undefined]]));
  });

  test("/test/1", () => {
    const match = findMatch("/test/1", routes)!;
    expect(match).toBeTruthy();
    expect(match.path).toBe("/test/1");
    expect(match.namedParams).toEqual(new Map([["rest", "1"]]));
  });

  test("/test/1/2", () => {
    const match = findMatch("/test/1/2", routes)!;
    expect(match).toBeDefined();
    expect(match.path).toBe("/test/1/2");
    expect(match.namedParams).toEqual(new Map([["rest", "1/2"]]));
  });
});
