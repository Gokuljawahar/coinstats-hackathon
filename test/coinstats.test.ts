import { afterEach, expect, test, vi } from "vitest";
import { CoinStats, CoinStatsError } from "../src/coinstats.js";

afterEach(() => vi.unstubAllGlobals());

test("sends the key and query, and unwraps result", async () => {
  const mock = vi.fn(async (_url: URL, _init: RequestInit) => Response.json({ result: [{ id: "bitcoin" }] }));
  vi.stubGlobal("fetch", mock);
  expect(await new CoinStats("k").coins({ limit: 1 })).toEqual([{ id: "bitcoin" }]);
  const [url, init] = mock.mock.calls[0]!;
  expect(String(url)).toBe("https://api.coinstats.app/v1/coins?limit=1");
  expect(init.headers).toMatchObject({ "X-API-KEY": "k" });
});

test("throws a typed error on failure", async () => {
  vi.stubGlobal("fetch", async () => new Response("nope", { status: 401 }));
  await expect(new CoinStats("bad").credits()).rejects.toBeInstanceOf(CoinStatsError);
});
