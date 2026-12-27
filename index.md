> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/router-segments/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/router-segments/llms-full.txt.

# router-segments

A router that finds the route of a path and generates the path of a route. It does not listen to requests or to the browser history: you give it a path, it gives back the value you attached to the route.

- Routes are grouped in segments. The routes of a segment are only tried when the path starts with that segment, so a path is not tested against every route.
- Routes have a name, used to generate their URL.
- A route can have a different path in each locale.

## Install

```sh
npm install router-segments
```

The package is ESM only. Its `exports` only declare the `node` condition: a bundler that targets the browser does not resolve it unless `node` is added to its resolve conditions.

## Example

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/", "HomePage", "home")
  .addSegment("/posts", (segment) => {
    segment.defaultRoute("PostListPage", "posts");
    segment.add("/:id", "PostPage", "post");
  })
  .createRouter();

const match = router.find("/posts/42");
console.log(match?.ref); // "PostPage"
console.log(match?.namedParams?.get("id")); // "42"

console.log(router.toPath("post", { id: "42" })); // "/posts/42"
```

`"PostPage"` is the **ref** of the route: any value you want back when the route matches, such as a handler, a component or a name. `"post"` is its **key**, the name used to generate a URL.

## Next

- [Defining routes](https://christophehurpeau.github.io/router-segments/routes.md): refs, keys, segments and the order in which routes are tried.
- [Parameters and patterns](https://christophehurpeau.github.io/router-segments/parameters.md): parameters, optional parts and wildcards.
- [Matching a path](https://christophehurpeau.github.io/router-segments/matching.md): what `find` returns, encoding, trailing slash.
- [Generating a URL](https://christophehurpeau.github.io/router-segments/urls.md): `toPath` and its errors.
- [Localized routes](https://christophehurpeau.github.io/router-segments/localized.md): one path for each locale.
- [TypeScript](https://christophehurpeau.github.io/router-segments/typescript.md): typing refs and locales.
- [API reference](https://christophehurpeau.github.io/router-segments/api.md): every export.
