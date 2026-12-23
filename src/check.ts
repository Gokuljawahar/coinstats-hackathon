import { CoinStats } from "./coinstats.js";

try {
  const api = new CoinStats();
  const coins = await api.coins({ limit: 5 });
  for (const c of coins) console.log(`${c.rank}. ${c.name} (${c.symbol})  $${c.price}  ${c.priceChange1d}% 24h`);
  const usage = await api.credits();
  console.log(`\nPlan: ${usage.subscription}, ${usage.remainingCredits} of ${usage.totalCredits} credits left`);
  if (/free/i.test(usage.subscription) || usage.totalCredits <= 20_000) {
    console.warn(
      "Warning: this key is on the Free plan. Check that you created it while signed in " +
        "with your hackathon account. If you did, the 250 Standard spots may be gone.",
    );
  }
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
