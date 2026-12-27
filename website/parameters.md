---
title: Parameters and patterns
description: The syntax of route paths, with parameters, optional parts and wildcards.
sources:
  - src/routes/createRoutePath.ts
  - src/routes/create.ts
  - src/router/findMatch.ts
  - package.json
---

# Parameters and patterns

Paths use the syntax of [path-to-regexp](https://github.com/pillarjs/path-to-regexp) 9, in routes and in segments.

| Path                | Matches                    | Parameters                  |
| ------------------- | -------------------------- | --------------------------- |
| `/posts/:id`        | `/posts/42`                | `id`: `42`                  |
| `/posts/:id.:slug`  | `/posts/42.hello`          | `id`: `42`, `slug`: `hello` |
| `/posts{/:page}`    | `/posts`, `/posts/2`       | `page`: `undefined`, `2`    |
| `/files/*path`      | `/files/a/b`, not `/files` | `path`: `a/b`               |
| `/files{/*path}`    | `/files`, `/files/a/b`     | `path`: `undefined`, `a/b`  |
| `/posts/:"post-id"` | `/posts/42`                | `post-id`: `42`             |

## Parameters

`:name` matches at least one character, up to the next `/`. The name is a JavaScript identifier, or any string in double quotes: `/:post-id` is the parameter `post` followed by the text `-id`.

Several parameters can share a part of the path when text separates them. The first stops at the first separator, the last takes the rest:

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/posts/:id.:slug", "PostPage", "post")
  .createRouter();

const params = router.find("/posts/42.node.js")?.namedParams;
console.log(params?.get("id"), params?.get("slug")); // "42" "node.js"
```

So put the value that can contain the separator last. `/:a:b`, with no text between the two, throws.

Use a different name for each parameter of a route, segments included. With the same name twice, `find` only keeps the last value.

## Optional parts

Braces make a part of the path optional. A parameter that is absent is `undefined` in `namedParams`, although its type is `string`.

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/posts{/:page}", "PostListPage", "posts")
  .createRouter();

const page = router.find("/posts")?.namedParams?.get("page") ?? "1";
console.log(page); // "1"

console.log(router.toPath("posts")); // "/posts"
console.log(router.toPath("posts", { page: "2" })); // "/posts/2"
```

## Wildcards

`*name` matches one or more characters, `/` included. `find` gives one string, and `toPath` takes an **array** with one item for each part:

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/files/*path", "FilePage", "file")
  .createRouter();

const path = router.find("/files/docs/guide.md")?.namedParams?.get("path");
console.log(path); // "docs/guide.md"
console.log(router.toPath("file", { path: ["docs", "guide.md"] })); // "/files/docs/guide.md"
```

Use a wildcard at the end of a route, not in the path of a segment: it takes the whole rest of the path, so the routes of the segment never match.

## No regular expressions

A parameter cannot be restricted to a pattern. `/:id(\\d+)`, `/:id?`, `/:id+`, `/*` and `/(.*)` throw when the route is added. Validate the value after the match:

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/posts/:id", "PostPage", "post")
  .createRouter();

const match = router.find("/posts/abc");
const id = Number(match?.namedParams?.get("id"));
const found = match !== null && Number.isInteger(id);
console.log(found); // false
```

The characters `{}()[]+?!:*\` are reserved. Escape them with a backslash to match them literally: `"/wiki/\\(draft\\)"`.
