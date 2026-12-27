---
name: router-segments
description: "Define routes in nested segments, find the route of a pathname and generate URLs from route keys with router-segments, including paths that differ by locale. Load when adding or changing a route, a route parameter or a localized path, reading route parameters, building a link, handling a not found page, or when the code imports router-segments or calls createRouterBuilder."
sources:
  - src/index.ts
  - src/builder/createRouterBuilder.ts
  - src/builder/createSegmentRouterBuilderCreator.ts
  - src/router/createRouter.ts
  - src/router/findMatch.ts
  - src/routes/create.ts
  - src/routes/createRoutePath.ts
---

# router-segments

```ts
import { createRouterBuilder } from "router-segments";

// <Locales, RouteRef>: give both, refs are unknown otherwise
const router = createRouterBuilder<never, string>()
  .add("/", "HomePage", "home") // path, ref, key
  .addSegment("/posts", (segment) => {
    segment.defaultRoute("PostListPage", "posts"); // "/posts" itself
    segment.add("/new", "NewPostPage", "post.new");
    segment.add("/:id", "PostPage", "post");
  })
  .createRouter();

const match = router.find(new URL("https://example.com/posts/42").pathname);
if (match) {
  const id = decodeURIComponent(match.namedParams?.get("id") ?? "");
  console.log(match.ref, id); // "PostPage" "42"
}

router.toPath("post", { id: String(42) }); // "/posts/42"
```

Localized paths:

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<"en" | "fr", string>(["en", "fr"])
  .addLocalizedSegment({ en: "/posts", fr: "/articles" }, (segment) => {
    segment.addLocalized({ en: "/top", fr: "/populaires" }, "TopPage", "top");
    segment.add("/:id", "PostPage", "post"); // same text in every locale
  })
  .createRouter();

router.find("/articles/42", "fr");
router.toLocalizedPath("fr", "post", { id: "42" }); // "/articles/42"
```

## Rules

- The first route that matches wins, in the order added: fixed paths before parameters, a `/*path` "not found" route last.
- A segment without `defaultRoute` does not match its own path.
- Inside a segment, paths are relative. A segment path never ends with `/`, and routes of the root go on the builder, not in `addSegment("/")`.
- A ref is any truthy value. A key is unique in the whole router. Without one, it is the complete path as written (`/posts/:id`), in the first locale for a localized route.
- Path syntax is path-to-regexp 9: `:name`, optional `{/:name}`, wildcard `*name`. No regular expression: `/:id(\\d+)`, `/:id?` and `/*` throw. Validate the value after `find`.
- `find` is case-sensitive, and a trailing slash does not match, except on the path of a segment with a default route.
- Fixed text with accents or spaces is written encoded in the route: `/caf%C3%A9`.
- Keys and `args` are not type-checked: an unknown key or a missing parameter throws at runtime.
- An absent optional parameter is `undefined` in `namedParams`, despite its type.

## Common mistakes

### CRITICAL: `find` without the locale

It uses `"en"`, not the first locale of the router. It throws or returns the wrong result for the others.

```ts
import type { Router } from "router-segments";

declare const router: Router<"en" | "fr", string>;

// Wrong
router.find("/articles/42");

// Correct
router.find("/articles/42", "fr");
```

### HIGH: a full URL or an undecoded parameter

The query string and the hash become part of the last parameter, and values stay percent-encoded.

```ts
import type { Router } from "router-segments";

declare const router: Router<never, string>;
declare const request: { url: string }; // "/posts/caf%C3%A9?page=2"

// Wrong: "caf%C3%A9?page=2"
router.find(request.url)?.namedParams?.get("id");

// Correct: "café"
const { pathname } = new URL(request.url, "https://example.com");
decodeURIComponent(router.find(pathname)?.namedParams?.get("id") ?? "");
```

### HIGH: numbers and strings in `toPath`

A parameter must be a non-empty string, a wildcard a non-empty array of strings. The types accept anything.

```ts
import type { Router } from "router-segments";

declare const router: Router<never, string>;

// Wrong: both throw
router.toPath("post", { id: 42 });
router.toPath("file", { path: "docs/guide.md" });

// Correct
router.toPath("post", { id: "42" });
router.toPath("file", { path: ["docs", "guide.md"] });
```

### HIGH: `toPath` for a localized route

It throws `Missing locale`. In a localized app use `toLocalizedPath(locale, key, args)` everywhere: it also accepts routes that are not localized.
