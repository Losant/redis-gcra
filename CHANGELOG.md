# Redis GCRA Changelog

***

## 1.0.0 - 2026-12-01

- Add support for node-redis 6 and ioredis 6.
- Add and verify support for Valkey, including the `iovalkey` client, with a CI matrix that runs the test suite against real Valkey servers.
- **Breaking:** Drop support for node-redis 5 (and earlier). `defineNodeRedisScripts` requires node-redis 6's `parseCommand`-based script API, so scripts defined with node-redis 5's `transformArguments` will no longer work.
- Switch node-redis dev dependency from `redis` to `@redis/client`.
- Update `defineNodeRedisScripts` for node-redis 6's `parseCommand`-based script API, replacing the removed `transformArguments`.
- Detect node-redis clients via `sendCommand` instead of the now-private `executeScript`.
- Drop support for Node 20, add Node 26 and 27 to test suite.
- Add `pnpm lint` to CI and a scheduled VEX-generation workflow.
- Update development/test dependencies.

## 0.7.0 - 2026-02-11

- Add Node 24 and Node 25 to test suite.
- Update development/test dependencies.
- Switch from yarn to pnpm.

## 0.6.0 - 2025-03-04

- Add Node 23 to test suite.
- Update development/test dependencies.
- Drop support for Node 14, 16, and 18.
- Switch to ESM.

## 0.5.2 - 2024-08-29

- Switch from Travis to Github Actions.
- Add Node 22 to test suite.
- Update development/test dependencies.

## 0.5.1 - 2023-11-09

- Add type definitions.
- Add Node 20 and 21 to travis.yml, remove 19, 16, 14.
- Update development/test dependencies.

## 0.5.0 - 2023-03-27

- Add support for node-redis.
- Add Node 19 to travis.yml.
- Update development/test dependencies.

## 0.4.0 - 2022-10-12

- Update development/test dependencies.
- Add support for ioredis 5.
- Drop support for ioredis 2 and 3.
- Add Node 16, 18 to travis.yml.
- Remove Node 10, 12, 13, and 15 from travis.yaml.
- Drop support for Node 10 and Node 12.

## 0.3.1 - 2020-10-21

- Update development/test dependencies.
- Add Node 14 and 15 to travis.yml.
- Fix a few minor linting issues.

## 0.3.0 - 2020-04-16

- Fix issue where the TTL of the key (which is in milliseconds) was getting treated as a TTL in seconds for redis expiration
- Update development/test dependencies
- Add Node 13 to travis.yml
- Remove support for Node 8 and 9, and remove Node 8 and 9 from travis.yml (since mocha/eslint no longer supports them).

## 0.2.0 - 2019-07-18

- Stop rounding remaining tokens
- Update development/test dependencies
- Add Node 11 & 12 to travis.yml

***

## 0.1.1 - 2018-10-22

- Update development/test dependencies
- Verify that ioredis >= 4.0 works and accept in package.json
- Update lint rules and fix affected tests
- Add Node 9 & 10 to travis.yml

***

## 0.1.0 - 2017-10-21

- Initial release
