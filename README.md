# PocketRwa

Fractional gold, US stocks/ETFs and treasury yield on Solana, priced live by CoinGecko.
Built during the Superteam Earn CoinGecko Long Tail hackathon (from 1 Dec 2026) for the
Trading and Financial Markets track: find, size, execute and manage tokenized-asset
positions on Solana, with the numbers right and the risk visible.

Live app: https://cashbags.github.io/pocketrwa/

## Screenshots

Live CoinGecko prices on Solana mainnet, captured on device 11 Dec 2026.

| RWA vault | Dust-to-Gold sweeper |
| --- | --- |
| ![PocketRwa vault with live CoinGecko prices](docs/screenshots/01-vault.jpg) | ![Smart Dust-to-Gold Sweeper into GLDx](docs/screenshots/02-dust-sweeper.jpg) |
| Explore tokenized assets | RWA holdings |
| ![Explore tokenized assets with live pool prices](docs/screenshots/03-explore-assets.jpg) | ![RWA vault holdings from Solana RPC](docs/screenshots/04-holdings.jpg) |

## Run it

No build step and no API key needed. It is one static page:

```bash
git clone https://github.com/cashbags/pocketrwa.git
cd pocketrwa
python3 -m http.server 8000
# open http://localhost:8000 in a browser with Phantom, Solflare or Backpack
```

Verify every live integration (CoinGecko, GeckoTerminal, Jupiter buy + sell quotes,
swap transaction build, Solana RPC, mint decimals) with:

```bash
node test/live.mjs
```

See `.env.example` — the app runs on public endpoints; a CoinGecko key is only
needed if you fork it behind your own proxy, and must stay server-side.

## What it does (real, no demo balances)
- Connect a Solana wallet (Phantom, Solflare, Backpack): real SOL, RWA and token
  balances load from Solana mainnet RPC (`getBalance` + `getTokenAccountsByOwner`
  for SPL and Token-2022, frozen accounts excluded)
- Explore 6 verified Solana RWA mints: PAXG, GLDx, SPYx, NVDAx, AAPLx, USDY —
  mint decimals verified onchain, copycat mints rejected by pool depth and price sanity
- Buy **and sell** fractional RWA: real Jupiter aggregator quote (out amount,
  minimum received, price impact, route, value loss vs the CoinGecko reference
  price), re-quoted fresh before signing, then you sign and send in your wallet
- Risk guard: swaps with price impact or value loss of 5% or more are blocked
  (for example the PAXG Solana pool holds about $69 of liquidity, so even a $5
  buy would lose about 26% — PocketRwa refuses it and says why)
- Pool vs CoinGecko premium/discount shown in the ticket for reference-priced assets
- Smart Dust-to-Gold Sweeper: every token held in your wallet is detected from
  Solana RPC, priced by CoinGecko/GeckoTerminal, and only held tokens are
  listed; eligible tokens (>= $0.10, safe Jupiter quote) swap into GLDx, one
  wallet signature per token, each confirmed onchain with a Solscan link
- Price alerts checked locally against the live CoinGecko feed

## How CoinGecko API is used
CoinGecko is the pricing core. `simple/price` powers USD/IDR reference prices and
24h change for PAXG, USDY, SOL, USDC and dust tokens, and the value-loss guard
compares every Jupiter fill against that reference. GeckoTerminal (CoinGecko's
onchain product) `tokens/multi` verifies the six Solana RWA mints and every held
dust token with official logos, pool liquidity and top pools, and pool OHLCV
powers the asset charts. Data is attributed in the header and footer. No API key
in the frontend or repo; public endpoints with 429 backoff.

## How Solana is used
Entirely Solana mainnet. Wallet connect loads real balances via RPC (SPL +
Token-2022), verified mint addresses are shown on every card, and real swaps are
routed by the Jupiter aggregator and signed by the user in their own wallet.
Confirmation is polled onchain; a transaction that is sent but unconfirmed after
60 seconds is reported as pending with a Solscan link, never as confirmed.

## Safety
PocketRwa never holds keys and never auto-signs. Every swap is built by Jupiter
and signed only by you after a confirm screen showing amount, mint, minimum
received and price impact. Note the xStock mints are Token-2022 with issuer
mint/freeze authority, as with most tokenized equities.

## Endpoints
- `GET api.coingecko.com/api/v3/simple/price` USD/IDR + 24h change
- `GET api.geckoterminal.com/api/v2/networks/solana/tokens/multi/{mints}` verified mints, logos, reserves
- `GET api.geckoterminal.com/api/v2/networks/solana/pools/{pool}/ohlcv/day` chart candles
- `POST api.mainnet-beta.solana.com` (+ public fallbacks) real wallet balances
- `GET lite-api.jup.ag/swap/v1/quote` + `POST /swap` real quotes and swap transactions

Data by CoinGecko. Not financial advice.
