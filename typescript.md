> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/router-segments/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/router-segments/llms-full.txt.

# TypeScript

`createRouterBuilder<Locales, RouteRef>()` takes the union of the locales and the type of the refs. Give both: `RouteRef` cannot be inferred from the routes added later, and refs would be `unknown`.

```ts
import type { RouteMatch, Router } from "router-segments";
import { createRouterBuilder } from "router-segments";

type Locale = "en" | "fr";
interface Page {
  title: string;
  render: (match: RouteMatch<Locale, Page>) => string;
}

const postPage: Page = {
  title: "Post",
  render: (match) => `Post ${match.namedParams?.get("id")}`,
};

const router: Router<Locale, Page> = createRouterBuilder<Locale, Page>([
  "en",
  "fr",
])
  .addLocalized({ en: "/posts/:id", fr: "/articles/:id" }, postPage, "post")
  .createRouter();

const match = router.find("/articles/42", "fr");
console.log(match?.ref.render(match)); // "Post 42"
```

Without localized routes, use `never` for the locales: `createRouterBuilder<never, Page>()`. The compiler then rejects a locale passed to `find` or `toLocalizedPath`.

## Splitting routes between files

A function that adds routes takes a `RouterBuilder`:

```ts
import type { RouterBuilder } from "router-segments";
import { createRouterBuilder } from "router-segments";

function addPostRoutes(builder: RouterBuilder<never, string>): void {
  builder.addSegment("/posts", (segment) => {
    segment.defaultRoute("PostListPage", "posts");
    segment.add("/:id", "PostPage", "post");
  });
}

const builder = createRouterBuilder<never, string>();
addPostRoutes(builder);

console.log(builder.createRouter().toPath("posts")); // "/posts"
```

The type of the segment builder is not exported. If you need it, derive it: `Parameters<Parameters<RouterBuilder<never, string>["addSegment"]>[1]>[0]`.

## What is not checked

- Route keys are `string` and the parameters of `toPath` are `any`: a wrong key, a missing parameter or a number only fails [at runtime](https://christophehurpeau.github.io/router-segments/urls.md#errors).
- `namedParams` is a `Map<string, string>`: the names are not checked, and an absent [optional parameter](https://christophehurpeau.github.io/router-segments/parameters.md#optional-parts) is `undefined`.
