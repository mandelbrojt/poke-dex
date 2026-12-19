import { expect, test } from "vitest";
import { Cache } from "../cache/pokecache.js";


test("Adding and retrieving an existing entry to Pokecache returns the value of the given key", () => {
  const cache = new Cache();
  
  // Adding string entries
  cache.add<string>("name", "john");
  expect(cache.get<string>("name")).toBe("john");

  // Adding numeric entries
  cache.add<number>("age", 36);
  expect(cache.get<number>("age")).toBe(36);
});


test("Adding and retrieving missing entries from Pokecache returns 'undefined'", () => {
  const cache = new Cache();
  cache.add<string[]>("fruits", ["banana", "apple", "strawberry"]);
  expect(cache.get<string[]>("cars")).toBeUndefined();
})


test("Adding an existing key to Pokechace updates/replaces the value", () => {
  const cache = new Cache();
  cache.add<string>("status", "active");
  cache.add<string>("status", "suspended");
  expect(cache.get<string>("status")).toBe("suspended");
})
