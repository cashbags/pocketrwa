# PocketRwa

Fractional gold, US stocks/ETFs and treasury yield on Solana, priced live by CoinGecko.
CoinGecko green (#8DC63F) primary theme with a green wallet logo.

Live app: https://cashbags.github.io/pocketrwa/

## What it does (real, no demo balances)
- Connect Phantom: real SOL, RWA and dust balances load from Solana mainnet RPC
  (`getBalance` + `getTokenAccountsByOwner` for SPL and Token-2022)
- Explore 6 verified Solana RWA mints: PAXG, GLDx, SPYx, NVDAx, AAPLx, USDY
- Live prices, official logos and pool liquidity from CoinGecko simple/price
  and GeckoTerminal onchain multi-token
- Buy Fractional: real Jupiter aggregator quote (out amount, minimum received,
  price impact, route), then you sign and send the swap yourself in Phantom
- Smart Dust-to-Gold Sweeper: every token held in your wallet is detected from
  Solana RPC, priced by CoinGecko/GeckoTerminal, and only held tokens are
  listed; eligible tokens (>= $0.10, safe Jupiter quote) swap into GLDx, one
  Phantom signature per token, confirmed onchain
- Price alerts checked locally against the live CoinGecko feed
- API X-Ray judge drawer listing the exact live endpoints called

## Safety
PocketRwa never holds keys and never auto-signs. Every swap is built by Jupiter
and signed only by you in Phantom after a confirm screen showing amount, mint,
minimum received and price impact. No API key in frontend or repo.

## Endpoints
- `GET api.coingecko.com/api/v3/simple/price` USD/IDR + 24h change
- `GET api.geckoterminal.com/api/v2/networks/solana/tokens/multi/{mints}` verified mints, logos, reserves
- `GET api.geckoterminal.com/api/v2/networks/solana/pools/{pool}/ohlcv/day` chart candles
- `POST api.mainnet-beta.solana.com` real wallet balances
- `GET lite-api.jup.ag/swap/v1/quote` + `POST /swap` real quotes and swap transactions

Data by CoinGecko. Not financial advice.
