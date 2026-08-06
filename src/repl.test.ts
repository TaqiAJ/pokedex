import { expect, test } from "vitest";
import { Cache } from "./pokecache.js";

test("Cache add and get", () => {
  const cache = new Cache(1000);
  cache.add("https://example.com", "test data");

  const val = cache.get<string>("https://example.com");
  expect(val).toBe("test data");

  cache.stopReapLoop();
});

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 10,
    waitTime: 100,
  },
])("Reap loop removes old entries", async ({ key, val, interval, waitTime }) => {
  const cache = new Cache(interval);
  cache.add(key, val);

  expect(cache.get(key)).toBe(val);

  await new Promise((resolve) => setTimeout(resolve, waitTime));

  expect(cache.get(key)).toBeUndefined();

  cache.stopReapLoop();
});