---
title: Localized routes
description: Give a route or a segment a different path in each locale, then match and generate paths for a locale.
sources:
  - src/builder/createRouterBuilder.ts
  - src/builder/createSegmentRouterBuilderCreator.ts
  - src/router/createRouter.ts
  - src/router/findMatch.ts
  - src/routes/LocalizedEndRoute.ts
  - src/routes/LocalizedSegmentRoute.ts
---

# Localized routes

Pass the locales to `createRouterBuilder`, then use `addLocalized` and `addLocalizedSegment` with one path for each locale.

```ts
import { createRouterBuilder } from "router-segments";

type Locale = "en" | "fr";

const router = createRouterBuilder<Locale, string>(["en", "fr"])
  .add("/", "HomePage", "home")
  .addLocalized({ en: "/about", fr: "/a-propos" }, "AboutPage", "about")
  .addLocalizedSegment({ en: "/posts", fr: "/articles" }, (segment) => {
    segment.defaultRoute("PostListPage", "posts");
    segment.add("/:id", "PostPage", "post");
    segment.addLocalized(
      { en: "/:id/edit", fr: "/:id/modifier" },
      "PostEditPage",
      "post.edit",
    );
  })
  .createRouter();

console.log(router.find("/articles/42", "fr")?.ref); // "PostPage"
console.log(router.find("/articles/42", "en")); // null

console.log(router.toLocalizedPath("fr", "post.edit", { id: "42" })); // "/articles/42/modifier"
```

- Give a path for **every** locale. The types require it, and a missing one throws when the route is defined, matched or generated.
- Without locales, these two methods throw `Invalid locales`.
- Without a `key`, the key is the complete path in the **first** locale of the list: `/posts/:id/edit` above.

## Mixing localized and common paths

- `add`, `defaultRoute` and `addSegment` inside a localized segment use the same text in every locale. The routes are still localized, because their complete path differs.
- `addLocalized` and `addLocalizedSegment` can be used inside an `addSegment`.
- A route added with `add` at the root, or inside segments that are all common, is not localized. It matches whatever the locale.

## Matching

Always pass the locale to `find`. Only the paths of that locale are tried. Without it, `find` uses the first locale of your list. With an unknown locale, the first localized route tried throws `Unknown localized route for locale it`.

The locale is not read from the path. When it is a prefix such as `/fr/articles`, or comes from the domain or a cookie, resolve it first:

```ts
import { createRouterBuilder } from "router-segments";

const locales = ["en", "fr"] as const;
type Locale = (typeof locales)[number];

const router = createRouterBuilder<Locale, string>([...locales])
  .addLocalized({ en: "/about", fr: "/a-propos" }, "AboutPage", "about")
  .createRouter();

function findPage(pathname: string) {
  const locale = locales.find((value) => pathname.startsWith(`/${value}/`));
  if (!locale) return null;
  return router.find(pathname.slice(locale.length + 1), locale);
}

console.log(findPage("/fr/a-propos")?.ref); // "AboutPage"
```

## Generating a URL

`router.toLocalizedPath(locale, key, args?)` works like [`toPath`](./urls.md), for a locale. It also accepts the key of a route that is not localized, and then ignores the locale: use it everywhere in a localized app. `toPath` throws `Missing locale` for a localized route, and `toLocalizedPath` throws `Unknown localized route for locale it` when the route has no path in that locale.

To link to the same page in another locale, use the key of the route and the parameters of the current page:

```ts
import { createRouterBuilder } from "router-segments";

type Locale = "en" | "fr";

const router = createRouterBuilder<Locale, string>(["en", "fr"])
  .addLocalized({ en: "/posts/:id", fr: "/articles/:id" }, "PostPage", "post")
  .createRouter();

const id = router.find("/posts/42", "en")?.namedParams?.get("id");
console.log(router.toLocalizedPath("fr", "post", { id })); // "/articles/42"
```

A match does not contain the key of its route. If you need it, put it in the ref.
