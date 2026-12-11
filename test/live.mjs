const mints=['PAXpQGbDdyBYbq1chTzMQ1aD7pRvZzAZqNhKPrBZab5','Xsv9hRk1z5ystj9MhnA7Lq4vjSsLwzL2nxrwmwtD3re','XsoCS1TfEyfFhfvj8EtZ528L3CaKBDBRqRapnBbDF2W','Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh','XsbEhLAtcf6HdfpFZ5xEMdqW8nfAvcsP5bdudRLJzJp','A1KLoBrKBde8Ty9qtNQUtq3C2ortoC3u7twggz7sEto6'];
const cg=await (await fetch('https://api.coingecko.com/api/v3/simple/price?ids=pax-gold,ondo-us-dollar-yield,solana&vs_currencies=usd,idr&include_24hr_change=true')).json();
console.log('CG PAXG',cg['pax-gold'].usd,'USDY',cg['ondo-us-dollar-yield'].usd,'SOL',cg.solana.usd);
const gt=await (await fetch('https://api.geckoterminal.com/api/v2/networks/solana/tokens/multi/'+mints.join(','))).json();
for(const r of gt.data)console.log(r.attributes.symbol,r.attributes.price_usd,'reserve',Math.round(r.attributes.total_reserve_in_usd),'img',!!r.attributes.image_url);
if(gt.data.length!==6)throw new Error('expected 6 mints');
