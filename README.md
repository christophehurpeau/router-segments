<h1 align="center">
  router-segments
</h1>

<p align="center">
  Router with segments
</p>

<p align="center">
  <a href="https://npmjs.org/package/router-segments"><img src="https://img.shields.io/npm/v/router-segments.svg?style=flat-square" alt="npm version"></a>
  <a href="https://npmjs.org/package/router-segments"><img src="https://img.shields.io/npm/dw/router-segments.svg?style=flat-square" alt="npm downloads"></a>
  <a href="https://npmjs.org/package/router-segments"><img src="https://img.shields.io/node/v/router-segments.svg?style=flat-square" alt="node version"></a>
  <a href="https://npmjs.org/package/router-segments"><img src="https://img.shields.io/npm/types/router-segments.svg?style=flat-square" alt="types"></a>
  <a href="https://codecov.io/gh/christophehurpeau/router-segments"><img src="https://img.shields.io/codecov/c/github/christophehurpeau/router-segments/main.svg?style=flat-square"></a>
  <a href="https://github.com/christophehurpeau/router-segments/actions/workflows/reviewtools.yml"><img src="https://reviewtools.chapplications.com/api/badges/github/christophehurpeau/router-segments/coverage.svg?project=router-segments" alt="coverage"></a>
  <a href="https://github.com/christophehurpeau/router-segments/actions/workflows/reviewtools.yml"><img src="https://reviewtools.chapplications.com/api/badges/github/christophehurpeau/router-segments/size.svg?project=router-segments" alt="bundle size"></a>
  <a href="https://christophehurpeau.github.io/router-segments/"><img src="https://img.shields.io/website.svg?down_color=lightgrey&down_message=offline&up_color=blue&up_message=online&url=https%3A%2F%2Fchristophehurpeau.github.io%2Frouter-segments%2F?style=flat-square"></a>
</p>

## Install

```sh
npm install router-segments
```

## Usage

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

The routes of a segment are only tried when the path starts with that segment, so a path is not tested against every route.

## Documentation

- [Introduction](https://christophehurpeau.github.io/router-segments/)
- [Defining routes](https://christophehurpeau.github.io/router-segments/routes.html)
- [Parameters and patterns](https://christophehurpeau.github.io/router-segments/parameters.html)
- [Matching a path](https://christophehurpeau.github.io/router-segments/matching.html)
- [Generating a URL](https://christophehurpeau.github.io/router-segments/urls.html)
- [Localized routes](https://christophehurpeau.github.io/router-segments/localized.html)
- [TypeScript](https://christophehurpeau.github.io/router-segments/typescript.html)
- [API reference](https://christophehurpeau.github.io/router-segments/api.html)
