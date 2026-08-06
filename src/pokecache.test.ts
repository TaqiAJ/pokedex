import { expect, test } from "vitest";
import { Cache } from "./pokecache.js";

test("Cache add and get", () => {
  const cache = new Cache(1000);
  cache.add("https://example.com", "test data");

  const val = cache.get<string>("https://example.com");
  expect(val).toBe("test data");

  cache.stopReapLoop();
});

test("Cache reap removes old items", async () => {
  const cache = new Cache(50);
  cache.add("https://example.com", "test data");

  await new Promise((resolve) => setTimeout(resolve, 100));

  const val = cache.get<string>("https://example.com");
  expect(val).toBeUndefined();

  cache.stopReapLoop();
});