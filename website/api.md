---
title: API reference
description: Every export of router-segments, with the methods of the builder and the router.
sources:
  - src/index.ts
  - src/types.ts
  - src/builder/createRouterBuilder.ts
  - src/builder/createSegmentRouterBuilderCreator.ts
  - src/router/createRouter.ts
  - src/router/findMatch.ts
  - src/routes/interfaces.ts
  - src/routes/types.ts
---

# API reference

`createRouterBuilder` is the only value exported. The rest are types, where `Locales` is the union of the locales and `RouteRef` the type of the refs.

## createRouterBuilder

`createRouterBuilder<Locales, RouteRef>(locales?: Locales[]): RouterBuilder<Locales, RouteRef>`

Creates an empty builder. `locales` is required for [localized routes](./localized.md). Its first item is the locale used for default keys, and by `find` when none is given.

## RouterBuilder

`RouterBuilder<Locales, RouteRef>`. See [Defining routes](./routes.md).

| Method                                              | Description                                                                   |
| --------------------------------------------------- | ----------------------------------------------------------------------------- |
| `add(path, ref, key?)`                              | Adds a route. `key` defaults to `path`. Returns the builder.                  |
| `addSegment(path, buildSegment)`                    | Adds a segment and calls `buildSegment(segmentBuilder)`. Returns the builder. |
| `addLocalized(localizedPaths, ref, key?)`           | Adds a route with one path for each locale. Returns the builder.              |
| `addLocalizedSegment(localizedPaths, buildSegment)` | Adds a segment with one path for each locale. Returns the builder.            |
| `createRouter()`                                    | Returns the [`Router`](#router). Routes added afterwards are visible in it.   |
| `getRoutes()`                                       | Returns the [`Routes`](#routes) added at the root, in order.                  |

The segment builder has the same `add*` methods, which return nothing, and:

- `defaultRoute(ref, key?)`: sets the route of the segment path itself. `key` defaults to the complete path of the segment.

## Router

`Router<Locales, RouteRef>`

| Method                                | Description                                                                                                                   |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `find(path, locale?)`                 | Returns a [`RouteMatch`](#routematch) or `null`. `locale` defaults to the first locale. See [Matching a path](./matching.md). |
| `toPath(key, args?)`                  | Returns the path of a route that is not localized. See [Generating a URL](./urls.md).                                         |
| `toLocalizedPath(locale, key, args?)` | Returns the path of a route in a locale. See [Localized routes](./localized.md#generating-a-url).                             |
| `get(key)`                            | Returns the [`EndRoute`](#routes) with this key, or throws.                                                                   |

## RouteMatch

`RouteMatch<Locales, RouteRef>`, the frozen object returned by `find`: `ref`, `path`, `namedParams`, `route` and `routePath`, described in [Matching a path](./matching.md).

## Routes

The objects returned by `get`, `getRoutes` and in `match.route`. Useful to list the routes of a router, for example to build a sitemap.

| Type                                      | Description                                                                                                             |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Route<T, Locales, RouteRef>`             | Common to all routes: `isSegment()`, `isLocalized()`, `getPath(locale?)` which returns a `T`, `toJSON()`, `toString()`. |
| `EndRoute<Locales, RouteRef>`             | A route with a `ref`. `getPath` returns an `EndRoutePath`.                                                              |
| `SegmentRoute<Locales, RouteRef>`         | A segment, with `defaultRoute` (or `undefined`) and `nestedRoutes`. `getPath` returns a `SegmentRoutePath`.             |
| `LocalizedRoute<T, Locales, RouteRef>`    | A route whose `isLocalized()` is `true`. `getPath()` without a locale throws `Missing locale`.                          |
| `NotLocalizedRoute<T, Locales, RouteRef>` | A route whose `isLocalized()` is `false`. `getPath()` takes no locale.                                                  |
| `Routes<Locales, RouteRef>`               | An array of `Route`.                                                                                                    |
| `RouteMap<Locales, RouteRef>`             | A `Map` from key to `EndRoute`.                                                                                         |

`isSegment()` does not narrow the type, so listing the routes needs a cast:

```ts
import type { EndRoute, Routes, SegmentRoute } from "router-segments";
import { createRouterBuilder } from "router-segments";

const builder = createRouterBuilder<never, string>()
  .add("/", "HomePage")
  .addSegment("/posts", (segment) => {
    segment.defaultRoute("PostListPage");
    segment.add("/:id", "PostPage");
  });

function listPaths(routes: Routes<never, string>): string[] {
  return routes.flatMap((route) => {
    if (!route.isSegment()) {
      return [(route as EndRoute<never, string>).getPath().completePath];
    }
    const { defaultRoute, nestedRoutes } = route as SegmentRoute<never, string>;
    return [
      ...(defaultRoute ? [defaultRoute.getPath().completePath] : []),
      ...listPaths(nestedRoutes),
    ];
  });
}

console.log(listPaths(builder.getRoutes())); // ["/", "/posts", "/posts/:id"]
```

## Paths

| Type                            | Description                                                                                                                                               |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RoutePathInterface`            | `path` (relative to the parent segment), `completePath`, `regExp` (tests the relative path) and `namedParams` (the parameter names of the relative path). |
| `EndRoutePath`                  | `RoutePathInterface` with `toPath(args?)`, which generates the complete path.                                                                             |
| `SegmentRoutePath`              | Same as `RoutePathInterface`.                                                                                                                             |
| `LocalizedPathsRecord<Locales>` | `Record<Locales, string>`, the paths given to `addLocalized` and `addLocalizedSegment`.                                                                   |
| `LocaleType`                    | `string`, the constraint of `Locales`.                                                                                                                    |
