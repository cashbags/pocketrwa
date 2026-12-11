# PocketRwa

Fractional gold, US stocks/ETFs and treasury yield on Solana, priced live by CoinGecko.

Live demo: https://cashbags.github.io/pocketrwa/

## What it does
- Explore 6 verified Solana RWA mints: PAXG, GLDx, SPYx, NVDAx, AAPLx, USDY
- Live prices, official logos and pool liquidity from CoinGecko simple/price and GeckoTerminal onchain multi-token
- Buy Fractional ticket: amount in USD/IDR, estimated shares, reference price, pool liquidity, review-only (never signs)
- Smart Dust-to-Gold Sweeper preview with live dust pricing
- Auto-Save demo rules, asset chart modal from GeckoTerminal daily OHLCV
- API X-Ray judge drawer listing the exact live endpoints called

## Honesty
Vault quantities, dust amounts and auto-save rules are clearly labelled demo data.
Every price, logo and liquidity figure is fetched live. No API key in frontend or repo.
Optional Phantom connect is read-only.

## CoinGecko endpoints
- `GET api.coingecko.com/api/v3/simple/price` USD/IDR + 24h change
- `GET api.geckoterminal.com/api/v2/networks/solana/tokens/multi/{mints}` verified mints, logos, reserves
- `GET api.geckoterminal.com/api/v2/networks/solana/pools/{pool}/ohlcv/day` chart candles

Data by CoinGecko. Not financial advice.
