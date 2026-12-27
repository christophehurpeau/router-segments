---
title: Generating a URL
description: Generate the path of a route from its key and its parameters with toPath, and the errors it throws.
sources:
  - src/router/createRouter.ts
  - src/routes/createRoutePath.ts
  - src/routes/LocalizedEndRoute.ts
---

# Generating a URL

`router.toPath(key, args?)` returns the path of a route from its [key](./routes.md#ref-and-key).

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .addSegment("/posts", (segment) => {
    segment.defaultRoute("PostListPage", "posts");
    segment.add("/:id", "PostPage", "post");
  })
  .createRouter();

const post = { id: 42 };

console.log(router.toPath("posts")); // "/posts"
console.log(router.toPath("post", { id: String(post.id) })); // "/posts/42"
console.log(router.toPath("post", { id: "a b/c" })); // "/posts/a%20b%2Fc"
```

- Values are **strings**. A number throws: convert it with `String`. A [wildcard](./parameters.md#wildcards) takes a non-empty array of strings.
- Values are encoded with `encodeURIComponent`. The fixed text of the path is not.
- An optional parameter can be omitted or `undefined`, but not empty.
- Other names in `args` are ignored. Add a query string yourself:

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/search", "SearchPage", "search")
  .createRouter();

const query = new URLSearchParams({ q: "segments", page: "2" });
console.log(`${router.toPath("search")}?${query}`); // "/search?q=segments&page=2"
```

For a localized route, use [`toLocalizedPath`](./localized.md#generating-a-url).

## Errors

Keys and parameters are not checked by the types. At runtime:

| Error                                     | Cause                                                                 |
| ----------------------------------------- | --------------------------------------------------------------------- |
| `No route named "posts.view"`             | Unknown key. `get` and `toLocalizedPath` throw it too.                |
| `Missing parameters: id`                  | A required parameter is absent or `undefined`.                        |
| `Expected "id" to be a non-empty string`  | The value is a number, an empty string or another type.               |
| `Expected "path" to be a non-empty array` | The value of a wildcard is a string or an empty array.                |
| `Missing locale`                          | `toPath` was called for a localized route.                            |
| `Unknown localized route for locale it`   | `toLocalizedPath` was called with a locale the route has no path for. |
