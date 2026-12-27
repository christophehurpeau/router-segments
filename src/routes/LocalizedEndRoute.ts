import type { EndRoute, LocalizedRoute } from "./interfaces.ts";
import type { EndRoutePath, LocaleType } from "./types.ts";

export class LocalizedEndRoute<Locales extends LocaleType, RouteRef>
  implements
    EndRoute<Locales, RouteRef>,
    LocalizedRoute<EndRoutePath, Locales, RouteRef>
{
  localizedPaths: Map<LocaleType, EndRoutePath>;

  ref: RouteRef;

  constructor(localizedPaths: Map<LocaleType, EndRoutePath>, ref: RouteRef) {
    this.localizedPaths = localizedPaths;

    this.ref = ref;
    Object.freeze(this);
  }

  getPath(locale?: Locales): EndRoutePath {
    if (!locale) throw new Error("Missing locale");
    const path = this.localizedPaths.get(locale);
    if (!path) {
      throw new Error(`Unknown localized route for locale ${locale}`);
    }
    return path;
  }

  isSegment(): false {
    return false;
  }

  isLocalized(): true {
    return true;
  }

  toJSON(): unknown[] {
    return [...this.localizedPaths.entries()];
  }

  toString(): string {
    return JSON.stringify(this.toJSON());
  }
}
