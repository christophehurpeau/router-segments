# Changelog

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [15.0.0](https://github.com/christophehurpeau/router-segments/compare/v14.0.0...v15.0.0) (2026-12-27)

### ⚠ BREAKING CHANGES

* leave absent optional parameters out of namedParams ([#1249](https://github.com/christophehurpeau/router-segments/issues/1249))
* use the first locale by default in find, and throw a clear error for an unknown locale ([#1246](https://github.com/christophehurpeau/router-segments/issues/1246))

### Bug Fixes

* add a browser build, so that bundlers targeting browsers resolve the package ([#1248](https://github.com/christophehurpeau/router-segments/issues/1248))
* do not keep in namedParams the parameters of a segment that did not match ([#1245](https://github.com/christophehurpeau/router-segments/issues/1245))
* leave absent optional parameters out of namedParams ([#1249](https://github.com/christophehurpeau/router-segments/issues/1249))
* use the first locale by default in find, and throw a clear error for an unknown locale ([#1246](https://github.com/christophehurpeau/router-segments/issues/1246))

## [14.0.0](https://github.com/christophehurpeau/router-segments/compare/v13.0.0...v14.0.0) (2026-12-25)

### ⚠ BREAKING CHANGES

* **deps:** drop Node 22, engines.node is now ^24.24.0 || >=26.15.0

### Features

* **deps:** update dependency nightingale-logger to ^18.3.0 ([#1231](https://github.com/christophehurpeau/router-segments/issues/1231))
* **deps:** update nightingale-logger to ^19.0.0 ([#1241](https://github.com/christophehurpeau/router-segments/issues/1241))

### Bug Fixes

* **deps:** refresh parse5 ([#1238](https://github.com/christophehurpeau/router-segments/issues/1238))
* **deps:** update dependency path-to-regexp to ^9.0.1 ([#1219](https://github.com/christophehurpeau/router-segments/issues/1219))

### Miscellaneous Chores

* **deps:** update @pob/root to 30.0.0 ([#1239](https://github.com/christophehurpeau/router-segments/issues/1239))

## [13.0.0](https://github.com/christophehurpeau/router-segments/compare/v12.2.2...v13.0.0) (2026-12-05)

### ⚠ BREAKING CHANGES

* **deps:** update dependency path-to-regexp to v9 ([#1197](https://github.com/christophehurpeau/router-segments/issues/1197))

### Features

* **deps:** update dependency path-to-regexp to v9 ([#1197](https://github.com/christophehurpeau/router-segments/issues/1197))

### Bug Fixes

* **deps:** refresh cross-spawn and minimatch ([#1216](https://github.com/christophehurpeau/router-segments/issues/1216))

## [12.2.2](https://github.com/christophehurpeau/router-segments/compare/v12.2.1...v12.2.2) (2026-11-03)

### Bug Fixes

* add explicit .ts extension to type-only relative imports ([#1202](https://github.com/christophehurpeau/router-segments/issues/1202))

## [12.2.1](https://github.com/christophehurpeau/router-segments/compare/v12.2.0...v12.2.1) (2026-07-04)

Note: no notable changes


## [12.2.0](https://github.com/christophehurpeau/router-segments/compare/v12.1.2...v12.2.0) (2026-07-04)

### Features

* **deps:** update dependency path-to-regexp to v8.4.0 [security] ([#1136](https://github.com/christophehurpeau/router-segments/issues/1136))

### Bug Fixes

* **deps:** update dependency path-to-regexp to ^8.4.2 ([#1155](https://github.com/christophehurpeau/router-segments/issues/1155))

## [12.1.2](https://github.com/christophehurpeau/router-segments/compare/v12.1.1...v12.1.2) (2026-03-02)

Note: no notable changes


## [12.1.1](https://github.com/christophehurpeau/router-segments/compare/v12.1.0...v12.1.1) (2026-03-01)

Note: no notable changes


## [12.1.0](https://github.com/christophehurpeau/router-segments/compare/v12.0.0...v12.1.0) (2026-03-01)

### Features

* **deps:** update dependency nightingale-logger to v17 ([#1090](https://github.com/christophehurpeau/router-segments/issues/1090))
* **deps:** update dependency path-to-regexp to ^8.3.0 ([#1100](https://github.com/christophehurpeau/router-segments/issues/1100))
* update nightingale-logger

## [12.0.0](https://github.com/christophehurpeau/router-segments/compare/v11.0.0...v12.0.0) (2025-08-24)

### ⚠ BREAKING CHANGES

* update path-to-regexp to 8
* drop node 20

### Features

* **deps:** update dependency nightingale-logger to v16 ([#970](https://github.com/christophehurpeau/router-segments/issues/970)) ([7b18414](https://github.com/christophehurpeau/router-segments/commit/7b184144710b24fd1b4227f28edf12978478f679))
* drop node 20 ([2369011](https://github.com/christophehurpeau/router-segments/commit/2369011dca0430f6d5e6b418258eeab9d107a4c4))
* update path-to-regexp to 8 ([6896a67](https://github.com/christophehurpeau/router-segments/commit/6896a67e20474f4c10cb134ab0474eb7367302db))

## [11.0.0](https://github.com/christophehurpeau/router-segments/compare/v10.0.0...v11.0.0) (2025-03-14)

### ⚠ BREAKING CHANGES

* drop node 18 support

### Features

* **deps:** update dependency path-to-regexp to v6.3.0 [security] ([#888](https://github.com/christophehurpeau/router-segments/issues/888)) ([67d95b7](https://github.com/christophehurpeau/router-segments/commit/67d95b718326bf7e0ec6a41a57e8842dc9009ffe))

### Miscellaneous Chores

* update dependencies ([c3e9fa0](https://github.com/christophehurpeau/router-segments/commit/c3e9fa0b854eb87c7f1685f20939678f6c7d6771))

## [10.0.0](https://github.com/christophehurpeau/router-segments/compare/v9.1.0...v10.0.0) (2024-05-08)


### ⚠ BREAKING CHANGES

* drop browser support and use esbuild instead of babel

### Code Refactoring

* drop browser support and use esbuild instead of babel ([be91bb5](https://github.com/christophehurpeau/router-segments/commit/be91bb5fc3d09ceaf2c09a1ae56c0dec32fe42f9))


## [9.1.0](https://github.com/christophehurpeau/router-segments/compare/v9.0.0...v9.1.0) (2023-12-25)


### Features

* update nightingale and remove modern dist ([9452f6b](https://github.com/christophehurpeau/router-segments/commit/9452f6bb1f0fb031eff761ef4b4703876029a491))


## [9.0.0](https://github.com/christophehurpeau/router-segments/compare/v8.0.0...v9.0.0) (2023-12-14)


### ⚠ BREAKING CHANGES

* update dev deps incuding babel which changes supported built files for browser

### Miscellaneous Chores

* update dev deps incuding babel which changes supported built files for browser ([425ed44](https://github.com/christophehurpeau/router-segments/commit/425ed444c683f8156e3d2bce2f9d6a49384158d7))


## [8.0.0](https://github.com/christophehurpeau/router-segments/compare/v7.0.1...v8.0.0) (2023-11-18)


### ⚠ BREAKING CHANGES

* pass RouteRef as a generic

### Features

* pass RouteRef as a generic ([99c0687](https://github.com/christophehurpeau/router-segments/commit/99c0687e2874e7f1d337e227e60048a5411e6346))
* update nightingale ([492ac7c](https://github.com/christophehurpeau/router-segments/commit/492ac7cc1581d3a6593f63321ef1a8dfc402f9e0))


## [7.0.1](https://github.com/christophehurpeau/router-segments/compare/v7.0.0...v7.0.1) (2023-11-05)

Note: no notable changes


## [7.0.0](https://github.com/christophehurpeau/router-segments/compare/v6.0.0...v7.0.0) (2023-07-01)


### ⚠ BREAKING CHANGES

* require node 18

### Miscellaneous Chores

* drop node 16 ([14a67ed](https://github.com/christophehurpeau/router-segments/commit/14a67ed3b209b33e67028ef5dc12df28b2b1ebcc))

## [6.0.0](https://github.com/christophehurpeau/router-segments/compare/v5.1.1...v6.0.0) (2022-11-19)


### ⚠ BREAKING CHANGES

* drop node 14 and cjs

### Features

* drop node 14 and cjs ([6099177](https://github.com/christophehurpeau/router-segments/commit/60991774cff07261201d6665cbf3b2e79a2ea958))

### [5.1.1](https://github.com/christophehurpeau/router-segments/compare/v5.1.0...v5.1.1) (2022-04-30)


### Bug Fixes

* remove src/typings.d.ts ([4dd7d33](https://github.com/christophehurpeau/router-segments/commit/4dd7d33fc3edcdf246786612941afe1105d23dab))

## [5.1.0](https://github.com/christophehurpeau/router-segments/compare/v5.0.0...v5.1.0) (2022-04-30)


### Features

* update nightingale-logger ([dc4a9c3](https://github.com/christophehurpeau/router-segments/commit/dc4a9c3176fa17c54ee167252da8aa7e52b550a3))

## [5.0.0](https://github.com/christophehurpeau/router-segments/compare/v4.1.3...v5.0.0) (2021-12-11)


### ⚠ BREAKING CHANGES

* drop node 12
* requires node with ESM support ^12.20.0 || ^14.13.1 || >=16.0.0

### Features

* update deps ([8673fff](https://github.com/christophehurpeau/router-segments/commit/8673fff01a94738b9633fef9d3905728b5e0f7a1))


* update dev deps ([63ac05a](https://github.com/christophehurpeau/router-segments/commit/63ac05a3bc402fd2e962c1611d65d73783cf1e5e))

### [4.1.3](https://github.com/christophehurpeau/router-segments/compare/v4.1.2...v4.1.3) (2021-01-18)


### Bug Fixes

* update pob-babel for better support ([b4af491](https://github.com/christophehurpeau/router-segments/commit/b4af491a1c98489d494097b14af151b10d2c6689))

### [4.1.2](https://github.com/christophehurpeau/router-segments/compare/v4.1.1...v4.1.2) (2021-01-18)


### Bug Fixes

* import browser path ([7c9209f](https://github.com/christophehurpeau/router-segments/commit/7c9209f03f5d5375b6d1a505ec97ba24f5d0a00a))

### [4.1.1](https://github.com/christophehurpeau/router-segments/compare/v4.1.0...v4.1.1) (2021-01-18)


### Bug Fixes

* webpack 4 resolve support ([7052e66](https://github.com/christophehurpeau/router-segments/commit/7052e66954c326c73ca9c61110d2b0b72deb7f9e))

## [4.1.0](https://github.com/christophehurpeau/router-segments/compare/v4.0.0...v4.1.0) (2021-01-14)


### Features

* export RouteMatch ([301d55c](https://github.com/christophehurpeau/router-segments/commit/301d55c24cb6a714bd15161b080be2d0f6d15076))

## [4.0.0](https://github.com/christophehurpeau/router-segments/compare/v3.0.0...v4.0.0) (2020-12-13)


### ⚠ BREAKING CHANGES

* drop support node 10

### Features

* update dependencies, node 12 ([5cd13df](https://github.com/christophehurpeau/router-segments/commit/5cd13df27174f899ce8a656d07765b6d99f8e53f))


### Bug Fixes

* **deps:** update dependency nightingale-logger to v11 ([#63](https://github.com/christophehurpeau/router-segments/issues/63)) ([406ff54](https://github.com/christophehurpeau/router-segments/commit/406ff54d006ff4568c8dd4fc9e8cba7412ce811e))

<a name="2.0.0"></a>
# [2.0.0](https://github.com/christophehurpeau/router-segments/compare/v1.2.0...v2.0.0) (2019-02-08)


### Features

* rewrite with typescript ([4bc2e64](https://github.com/christophehurpeau/router-segments/commit/4bc2e64))


### BREAKING CHANGES

* api changes and typescript use


<a name="1.2.0"></a>
# [1.2.0](https://github.com/christophehurpeau/router-segments/compare/v1.1.0...v1.2.0) (2018-03-30)


### Bug Fixes

* update dependencies and few fixes ([2c934de](https://github.com/christophehurpeau/router-segments/commit/2c934de))


<a name="1.1.0"></a>
# [1.1.0](https://github.com/christophehurpeau/router-segments/compare/v1.0.1...v1.1.0) (2017-08-12)


### Features

* build for browsers ([f03ee6b](https://github.com/christophehurpeau/router-segments/commit/f03ee6b))


<a name="1.0.1"></a>
## [1.0.1](https://github.com/christophehurpeau/router-segments/compare/v1.0.0...v1.0.1) (2017-08-12)


### Bug Fixes

* flow localizedPaths, addSegment and addLocalizedSegment definition ([f03f7c8](https://github.com/christophehurpeau/router-segments/commit/f03f7c8))
* types and disable nestedRoutes flow-runtime (can cause issues with Object.freeze ([d14b194](https://github.com/christophehurpeau/router-segments/commit/d14b194))
* update dependencies for node6 support ([feed7a5](https://github.com/christophehurpeau/router-segments/commit/feed7a5))


<a name="1.0.0"></a>
# 1.0.0 (2017-07-26)
