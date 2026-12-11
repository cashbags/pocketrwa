const mints=['PAXpQGbDdyBYbq1chTzMQ1aD7pRvZzAZqNhKPrBZab5','Xsv9hRk1z5ystj9MhnA7Lq4vjSsLwzL2nxrwmwtD3re','XsoCS1TfEyfFhfvj8EtZ528L3CaKBDBRqRapnBbDF2W','Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh','XsbEhLAtcf6HdfpFZ5xEMdqW8nfAvcsP5bdudRLJzJp','A1KLoBrKBde8Ty9qtNQUtq3C2ortoC3u7twggz7sEto6'];
const cg=await (await fetch('https://api.coingecko.com/api/v3/simple/price?ids=pax-gold,ondo-us-dollar-yield,solana&vs_currencies=usd,idr&include_24hr_change=true')).json();
console.log('CG PAXG',cg['pax-gold'].usd,'USDY',cg['ondo-us-dollar-yield'].usd,'SOL',cg.solana.usd);
const gt=await (await fetch('https://api.geckoterminal.com/api/v2/networks/solana/tokens/multi/'+mints.join(','))).json();
for(const r of gt.data)console.log(r.attributes.symbol,r.attributes.price_usd,'reserve',Math.round(r.attributes.total_reserve_in_usd),'img',!!r.attributes.image_url);
if(gt.data.length!==6)throw new Error('expected 6 mints');
// Jupiter real quote + swap tx build (unsigned, dummy user)
const q=await (await fetch('https://lite-api.jup.ag/swap/v1/quote?inputMint=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v&outputMint='+mints[2]+'&amount=25000000&slippageBps=100')).json();
console.log('JUP quote 25 USDC -> SPYx out',q.outAmount,'impact',q.priceImpactPct,'route',q.routePlan.map(r=>r.swapInfo.label).join('>'));
if(!q.outAmount)throw new Error('no Jupiter quote');
const s=await fetch('https://lite-api.jup.ag/swap/v1/swap',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({quoteResponse:q,userPublicKey:'11111111111111111111111111111111',wrapAndUnwrapSol:true,dynamicComputeUnitLimit:true,prioritizationFeeLamports:'auto'})});
const sd=await s.json();console.log('JUP swap build',s.status,'txB64len',sd.swapTransaction?.length||0);
if(!sd.swapTransaction)throw new Error('swap build failed');
// Solana RPC holdings path
const rpc=async(method,params)=>(await (await fetch('https://api.mainnet-beta.solana.com',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})})).json()).result;
console.log('RPC health',await rpc('getHealth',[]));
const bal=await rpc('getBalance',['11111111111111111111111111111111']);
const ta=await rpc('getTokenAccountsByOwner',['11111111111111111111111111111111',{programId:'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb'},{encoding:'jsonParsed'}]);
console.log('RPC getBalance lamports',bal.value,'token2022 accounts',ta.value.length);
console.log('ALL LIVE OK');
// Sell path quote GLDx -> USDC + mint decimals verified onchain
const sq=await (await fetch('https://lite-api.jup.ag/swap/v1/quote?inputMint='+mints[1]+'&outputMint=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v&amount=7340000&slippageBps=100')).json();
console.log('JUP sell quote 0.0734 GLDx -> USDC raw',sq.outAmount,'impact',sq.priceImpactPct);
if(!sq.outAmount)throw new Error('no sell quote');
const ma=await rpc('getMultipleAccounts',[mints,{encoding:'jsonParsed'}]);
const decs=ma.value.map(v=>v.data.parsed.info.decimals);
console.log('mint decimals',decs.join(','));
if(decs.join(',')!=='6,8,8,8,8,6')throw new Error('decimals mismatch');
console.log('AUDIT LIVE OK');
