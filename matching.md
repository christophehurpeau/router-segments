> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/router-segments/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/router-segments/llms-full.txt.

# Matching a path

`router.find(path, locale?)` returns the match, or `null` when no route matches. The locale is for [localized routes](https://christophehurpeau.github.io/router-segments/localized.md).

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/", "HomePage", "home")
  .add("/posts/:id", "PostPage", "post")
  .createRouter();

const url = new URL("https://example.com/posts/caf%C3%A9?page=2");
const match = router.find(url.pathname);

if (match) {
  const id = decodeURIComponent(match.namedParams?.get("id") ?? "");
  console.log(match.ref, id); // "PostPage" "café"
}
```

| Property | Value |
| - | - |
| `ref` | The ref of the route. |
| `path` | The path passed to `find`. |
| `namedParams` | A `Map` of the parameters, or `undefined` when there are none. |
| `route` | The route, the same object as `router.get(key)`. |
| `routePath` | The [path](https://christophehurpeau.github.io/router-segments/api.md#paths) that matched. For the default route of a segment, the path of the segment. |

Compare `match.route` with `router.get(key)` to know which route matched, for example to highlight a link.

## What `find` expects

- **A pathname only.** A query string or a hash is not removed: `/posts/42?page=2` gives an `id` of `42?page=2`, and `/?page=2` matches nothing.
- **Parameters are not decoded.** Values are given as they are in the path. Use `decodeURIComponent`, which throws a `URIError` on malformed input such as `%E0`.
- **Fixed text is compared as is**, and `URL` encodes it. For a path with an accent or a space, write it encoded in the route: `/caf%C3%A9`, not `/café`.
- **Case matters.** `/Posts` does not match `/posts`.
- **A trailing slash matters.** `/posts/42/` does not match `/posts/:id`. The only exception is the path of a segment with a default route, which matches with or without it.

## Reading parameters

Read parameters by name instead of iterating the map. It includes those of the parent segments, and it can also include those of a segment that was tried first and did not match in the end.

An [optional parameter](https://christophehurpeau.github.io/router-segments/parameters.md#optional-parts) that is absent is in the map with the value `undefined`.
