> For AI agents: the complete documentation index is available at https://christophehurpeau.github.io/router-segments/llms.txt, the full documentation bundle is available at https://christophehurpeau.github.io/router-segments/llms-full.txt.

# Defining routes

Routes are added to a builder, then `createRouter()` gives the router.

```ts
import { createRouterBuilder } from "router-segments";

type Handler = (params: Map<string, string> | undefined) => string;

const home: Handler = () => "Home";
const post: Handler = (params) => `Post ${params?.get("id")}`;

const builder = createRouterBuilder<never, Handler>();
builder.add("/", home, "home");
builder.add("/posts/:id", post, "post");

export const router = builder.createRouter();

const match = router.find("/posts/42");
console.log(match?.ref(match.namedParams)); // "Post 42"
```

The methods of the builder return it, so calls can be chained.

## Ref and key

`add(path, ref, key?)` takes:

- `path`: starts with `/`. See [Parameters and patterns](https://christophehurpeau.github.io/router-segments/parameters.md) for its syntax.
- `ref`: the value returned when the route matches. It must be truthy: `undefined`, `null`, `0`, `""` and `false` throw `Invalid ref`, except when `NODE_ENV` is `production`.
- `key`: the name of the route for [`toPath`](https://christophehurpeau.github.io/router-segments/urls.md) and `get`. By default, the complete path as written, such as `/posts/:id`.

A key can only be used once: the second route throws `"post" is already used`. Give explicit keys, so that a path can change without changing the code that links to it.

## Segments

`addSegment(path, buildSegment)` groups the routes that start with the same path. Inside the callback, paths are relative to the segment.

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .addSegment("/users/:userId", (user) => {
    user.defaultRoute("UserPage", "user");
    user.add("/edit", "UserEditPage", "user.edit");
    user.addSegment("/orders", (orders) => {
      orders.defaultRoute("OrderListPage", "user.orders");
      orders.add("/:orderId", "OrderPage", "user.order");
    });
  })
  .createRouter();

console.log(router.find("/users/7")?.ref); // "UserPage"
console.log(router.find("/users/7/orders/3")?.ref); // "OrderPage"
console.log(router.toPath("user.order", { userId: "7", orderId: "3" })); // "/users/7/orders/3"
```

- `defaultRoute(ref, key?)` is the route of the segment path itself. Without it, the segment path alone matches nothing: `/users/7` would not be found.
- A segment has no ref and no key. Only its routes do.
- Keys are shared by the whole router. The default key inside a segment is the complete path: `/users/:userId/edit`.
- The segment builder is only usable inside the callback. Adding a route to it later throws. Its methods return nothing, so they cannot be chained.
- Do not end a segment path with `/`. The routes of `addSegment("/", ...)` or `addSegment("/users/", ...)` would need a double slash. Add the routes of the root directly to the builder.

## Order

Routes are tried in the order they were added and **the first match wins**, even if a later route is more specific. Add fixed paths before parameters.

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .addSegment("/posts", (segment) => {
    segment.add("/new", "NewPostPage", "post.new");
    segment.add("/:id", "PostPage", "post");
  })
  .createRouter();

console.log(router.find("/posts/new")?.ref); // "NewPostPage"
```

With the two routes swapped, `/posts/new` would give `PostPage` with `id` set to `new`.

When a segment matches but none of its routes do, the routes added after the segment are tried. A route for "not found" is therefore a wildcard added last:

```ts
import { createRouterBuilder } from "router-segments";

const router = createRouterBuilder<never, string>()
  .add("/", "HomePage", "home")
  .addSegment("/posts", (segment) => {
    segment.add("/:id", "PostPage", "post");
  })
  .add("/*path", "NotFoundPage", "notFound")
  .createRouter();

console.log(router.find("/posts/42/unknown")?.ref); // "NotFoundPage"
```

You can also handle the `null` returned by `find`.
