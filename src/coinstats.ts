const BASE_URL = "https://api.coinstats.app/v1";

export interface CreditUsage {
  totalCredits: number;
  usedCredits: number;
  remainingCredits: number;
  subscription: string;
}

export interface Coin {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  price: number;
  priceChange1d: number;
}

type Query = Record<string, string | number | undefined>;

export class CoinStatsError extends Error {
  constructor(readonly status: number, path: string, body: string) {
    super(`CoinStats ${status} on ${path}: ${body.slice(0, 200)}`);
    this.name = "CoinStatsError";
  }
}

/** Thin CoinStats API client. Keep the key server-side; never ship it to a browser. */
export class CoinStats {
  readonly #apiKey: string;

  constructor(apiKey: string | undefined = process.env.COINSTATS_API_KEY) {
    if (!apiKey) throw new Error("COINSTATS_API_KEY is not set. Copy .env.example to .env and add your key.");
    this.#apiKey = apiKey;
  }

  async get<T>(path: string, query: Query = {}): Promise<T> {
    const url = new URL(BASE_URL + path);
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
    const res = await fetch(url, {
      headers: { "X-API-KEY": this.#apiKey, accept: "application/json" },
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new CoinStatsError(res.status, path, await res.text());
    return (await res.json()) as T;
  }

  credits() {
    return this.get<CreditUsage>("/usage/credits");
  }

  /** Costs 2 credits per request. */
  async coins(query: Query = {}) {
    return (await this.get<{ result: Coin[] }>("/coins", query)).result;
  }
}
