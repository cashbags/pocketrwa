# PocketRwa — Superteam Earn submission (paste-ready)

## Trading and Financial Markets track
Link to your Submission:
https://cashbags.github.io/pocketrwa/

Public GitHub repository:
https://github.com/cashbags/pocketrwa

Project name and one-line pitch:
PocketRwa — Fractional gold, US stocks and treasury yield on Solana, priced live by CoinGecko.

What role does CoinGecko API play in your project?
CoinGecko is the pricing core: simple/price powers USD/IDR reference prices and 24h change, GeckoTerminal onchain multi-token verifies the six Solana RWA mints (PAXG, GLDx, SPYx, NVDAx, AAPLx, USDY) with official logos, pool liquidity and top pools, and pool OHLCV powers the asset charts. The Buy/Sell ticket shows the live reference price, pool depth and pool-vs-CoinGecko premium next to a real Jupiter quote, and blocks fills with 5% or more price impact or value loss versus the CoinGecko reference (the PAXG Solana pool holds about $69, so it refuses that trap). Attributed in-app, no API key in frontend or repo, prices and balances never mocked.

How does your app use Solana?
Entirely Solana mainnet: Wallet connect (Phantom, Solflare, OKX, Backpack, Glow, Trust, Coinbase and other Wallet Standard Solana wallets) loads real SOL, RWA and dust balances via RPC (SPL + Token-2022), verified RWA mint addresses on every card, and real swaps routed by the Jupiter aggregator that the user signs themselves in their own wallet. Buy and sell fractional RWA through Jupiter, re-quoted fresh before signing. The dust sweeper detects every token in the wallet, lists only what is held, and consolidates eligible dust into GLDx with onchain confirmation and Solscan links. PocketRwa never holds keys or auto-signs.

Team members' X handles:
@damaidams

Any feedback on building with CoinGecko API?
Simple price plus onchain multi-token made verified RWA pricing straightforward. Friction: public rate limits from mobile IPs, and tokenized-stock mints need careful copycat filtering by pool depth and price sanity.

Anything Else?
Demo video: https://github.com/cashbags/pocketrwa/raw/main/docs/demo.mp4

## Analytics, Data and Media variant (if submitting there instead)
Pitch: PocketRwa — A live CoinGecko dashboard for Solana real-world assets: gold, tokenized stocks and treasury yield with pool-depth context.
Angle: every card shows live price, 24h change, verified mint and deepest-pool liquidity so readers see what tokenized assets actually trade on Solana, not just headline prices.

## X post draft (Dame posts himself)
PocketRwa is live 🦎

Fractional gold, US stocks & treasury yield on Solana — priced live by @coingecko, swapped via Jupiter, signed in your own wallet.

Sweep your meme dust into $GLDx. Bad pools get blocked before you sign.

https://cashbags.github.io/pocketrwa/

Built for @SuperteamEarn Long Tail — Trading track.
