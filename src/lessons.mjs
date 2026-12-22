// Course content. Figures are the author's originals from 9 September 2025 (see CLAUDE.md, "Numbers").
import { flow, cards, note, table, steps, yt, mp4, ranges, checklist, calc, rateCurve, dilution, layers, a } from './parts.mjs';

export const DATE = '9 September 2025';

export const lessons = [
{
  slug: '01-defi-essentials', group: 'Basics', short: 'DeFi essentials',
  title: 'The Essentials of DeFi: Smart Contracts, Not Banks',
  lead: 'What decentralised finance is, how it differs from an exchange, and the four ways people earn in it.',
  points: ['DeFi runs on smart contracts: code that holds and moves funds by fixed rules.', 'You keep the keys, so you also carry the responsibility.', 'There are four main sources of yield, and each pays you for a different risk.'],
  sections: [
    ['What DeFi is', `<p>Decentralised finance (DeFi) is a set of financial services that run on <strong>smart contracts</strong> instead of banks and brokers. You connect a wallet, the contract follows its rules, and the result is recorded on a public blockchain.</p>
${flow([['You', 'Hold the assets in your own wallet'], ['Smart contract', 'Runs the agreement automatically'], ['Other users', 'Trade, lend or borrow on the other side']])}
<p>Two features matter most. <strong>Transparency</strong>: anyone can check what a contract holds. <strong>Self-custody</strong>: nobody can freeze your wallet itself, but nobody can restore it if you lose the keys either.</p>`],
    ['One swap, two ways', `<p>Say you want to change ETH into USDC.</p>
${cards([['On a centralised exchange', `<ol><li>Send ETH from your wallet to the exchange and pay the network fee.</li><li>Place a sell order and pay the trading fee.</li><li>Withdraw USDC to your wallet and pay the withdrawal fee.</li></ol><p>The exchange holds your funds the whole time.</p>`], ['On a decentralised exchange', `<ol><li>Connect your wallet to ${a('Uniswap', 'https://app.uniswap.org')}.</li><li>Confirm the swap. You pay the pool fee and the network fee.</li></ol><p>ETH becomes USDC in one transaction, and the funds stay in your custody.</p>`]])}`],
    ['DeFi and CeFi compared', table(['', 'CeFi (Binance, Coinbase)', 'DeFi (Aave, Uniswap)'], [
      ['Custody', 'The exchange holds your funds', 'You hold your wallet keys'],
      ['Transparency', 'You trust the company and its audits', 'Contracts and balances are public'],
      ['Access', 'Identity checks and limits', 'A wallet is enough, though some apps restrict certain countries'],
      ['Main risks', 'Bankruptcy, hacks, frozen withdrawals', 'Contract exploits, phishing, your own mistakes'],
      ['If something goes wrong', 'Support may help', 'Usually no one can reverse it']])],
    ['Four ways to earn', `${cards([
      ['Lending', '<p>Deposit stablecoins or other assets into a protocol such as Aave or Compound. Borrowers pay interest. You receive most of it, and the protocol keeps a small part as reserves.</p>'],
      ['Providing liquidity', '<p>Deposit a pair of tokens into an exchange pool and earn a share of every trade that goes through it.</p>'],
      ['Backing perpetual traders', '<p>Deposit into a vault on GMX or Hyperliquid. You earn fees and gain when traders lose, but you pay when they win.</p>'],
      ['Staking', '<p>Lock tokens such as ETH or SOL to help secure their network and earn rewards in the same token. The token price can still fall.</p>']])}
${ranges([['ETH staking', 3, 5], ['SOL staking', 6, 8], ['USDT / USDC lending', 4, 12], ['Stablecoin pools', 5, 20], ['Perpetual DEX vaults', 8, 20], ['USDe lending', 12, 20], ['Blue-chip pools', 20, 60]])}
${note('A higher yield is payment for a higher risk. Before you deposit, make sure you can name the risk you are being paid for.')}`],
  ],
  quiz: [
    ['Who holds your assets when you use a DeFi exchange from your own wallet?', ['The exchange', 'You do', 'A bank'], 1, 'Your wallet keys control the assets. That also means nobody can recover them for you.'],
    ['Where does lending yield come from?', ['Interest paid by borrowers', 'New tokens printed by a bank', 'A fixed government rate'], 0, 'Borrowers pay interest, lenders receive most of it, and the protocol keeps a small part.'],
    ['One pool pays 60%, another pays 5%. What does that tell you?', ['The first is simply better', 'The first carries more risk', 'The second is a scam'], 1, 'High yield is compensation for risk: volatile tokens, new contracts or temporary rewards.'],
  ],
},
{
  slug: '02-stablecoins', group: 'Basics', short: 'Stablecoins',
  title: 'Why Stablecoins Matter in DeFi',
  lead: 'How a token stays at one dollar, what can break it, and how people earn on stablecoins.',
  points: ['A stablecoin aims to be worth $1. It is a target, not a guarantee.', 'What backs it decides how it can fail.', 'Stablecoins remove crypto price swings but keep contract, issuer and depeg risk.'],
  sections: [
    ['What a stablecoin is', `<p>A stablecoin is a token built to hold a steady value, usually one US dollar. It is the cash of DeFi: people use it to lend, trade and wait without exposure to crypto prices.</p>
<p>When the price moves away from $1, it is called a <strong>depeg</strong>. In March 2023 even USDC briefly traded below $0.90, when part of its reserves was stuck in a failed bank. It recovered within days. In May 2022 TerraUSD lost its peg and never came back.</p>`],
    ['What backs it', `${cards([
      ['Backed by dollars', '<p>A company holds cash and US Treasury bills and issues one token per dollar.</p><dl><dt>Examples</dt><dd>USDT, USDC, USD1, FDUSD</dd><dt>Strength</dt><dd>Simple, very liquid, widely accepted</dd><dt>Weakness</dt><dd>The issuer can freeze tokens, and you depend on its reserves and regulators</dd></dl>'],
      ['Backed by crypto', '<p>Users lock collateral worth more than the tokens they mint. For example, about $1.50 of ETH for $1 of DAI.</p><dl><dt>Examples</dt><dd>DAI and its successor USDS</dd><dt>Strength</dt><dd>Collateral is visible on-chain</dd><dt>Weakness</dt><dd>A fast market crash can hurt the collateral. Part of the backing is also USDC and real-world assets</dd></dl>'],
      ['Synthetic', '<p>Backed by crypto plus an opposite futures position, so price moves cancel out. This is called delta-neutral.</p><dl><dt>Examples</dt><dd>USDe, USDf</dd><dt>Strength</dt><dd>The strategy itself can earn yield</dd><dt>Weakness</dt><dd>Depends on futures funding rates, exchanges and custodians</dd></dl>'],
      ['Purely algorithmic', '<p>Supply expands and shrinks by formula, with little or no real backing.</p><dl><dt>Example</dt><dd>TerraUSD, which collapsed in 2022</dd><dt>Strength</dt><dd>Needs no collateral</dd><dt>Weakness</dt><dd>Once trust goes, nothing stops the fall</dd></dl>']])}`],
    ['Ways to earn', `${table(['Strategy', 'Where', 'Yield, Sep 2025', 'Main risk'], [
      ['Lend USDT or USDC', 'Aave, Fluid', '4–12%', 'Contract exploit, rates fall'],
      ['Lend USDe', 'Aave, Morpho', '12–20%', 'The strategy behind USDe fails'],
      ['USDT/USDC liquidity', 'Uniswap', '5–20%', 'One coin depegs and the pool fills up with it']])}
<p>For comparison, in September 2025 many US bank accounts paid 1–2% and US Treasury bills about 4%. That is the fair benchmark: ask whether the extra yield is worth the extra risk.</p>
${note('Rates change every day. Always check the current rate before you deposit.')}`],
    ['Watch how it works', yt('LNo0Fb4xqE8', 'How to lend stablecoins on Aave', '1:24') + mp4('DeFi__Stablecoins_&_Yield.mp4', '02', 'Stablecoins and yield: the full lesson', '7:11', '33 MB')],
    ['Tools', table(['Tool', 'What to use it for'], [
      [a('DefiLlama', 'https://defillama.com'), 'Compare yields and total value locked (TVL). The stablecoin page shows supply and current peg'],
      [a('CoinGecko', 'https://www.coingecko.com'), 'Price history: see how a coin behaved in past market stress'],
      [a('CoinMarketCap', 'https://coinmarketcap.com'), 'Market size and trading volume']])],
  ],
  quiz: [
    ['What is a depeg?', ['A stablecoin trading away from $1', 'A planned token upgrade', 'A withdrawal fee'], 0, 'The peg is the $1 target. A depeg can be brief, as with USDC in 2023, or permanent, as with TerraUSD.'],
    ['Which group does USDS belong to?', ['Purely algorithmic', 'Backed by collateral', 'Not a stablecoin'], 1, 'USDS is the successor to DAI and is backed by more collateral than the tokens issued.'],
    ['You hold only stablecoins in a lending protocol. Which risk is gone?', ['Contract risk', 'Issuer risk', 'Exposure to BTC and ETH price swings'], 2, 'Contract, issuer and depeg risk all stay.'],
  ],
},
{
  slug: '03-amm', group: 'Earning', short: 'Liquidity pools',
  title: 'Automated Market Makers: The Liquid Heart of DeFi',
  lead: 'How exchange pools set prices, who earns the fees, and why a pool can lag behind simply holding.',
  points: ['An AMM lets you trade against a pool of tokens instead of another person.', 'Liquidity providers earn fees and take on impermanent loss.', 'If one token doubles against the other, a classic 50/50 pool ends about 5.7% behind holding.'],
  sections: [
    ['What an AMM is', `<p>An automated market maker (AMM) is a smart contract that holds two tokens and swaps one for the other. There is no order book and no need to find a buyer.</p>
<p>Picture two connected glasses with equal dollar value. Pour more into one and the other gets scarcer, so its price rises. In the classic design the rule is <strong>x × y = k</strong>: the product of the two amounts stays the same.</p>
${flow([['Trader', 'Adds USDC, takes ETH'], ['Pool', 'Less ETH left, so ETH costs more'], ['Arbitrage', 'Others trade until the price matches the market']])}`],
    ['Who does what', cards([
      ['Trader', '<p>Swaps against the pool and pays a fee, often 0.3%. Pools of similar assets charge less.</p>'],
      ['Liquidity provider', '<p>Deposits both tokens, for example $1,000 of ETH and 1,000 USDC, and earns most of the fee. For example, 0.21% out of 0.3%.</p>'],
      ['Platform', `<p>Runs the contracts: ${a('Uniswap', 'https://app.uniswap.org')}, ${a('Orca', 'https://www.orca.so')}, ${a('Cetus', 'https://www.cetus.zone')}. It may keep part of the fee, for example 0.09%, and may add reward tokens.</p>`]]) + yt('busXMze0EpM', 'How to provide ETH-USDC liquidity on Uniswap', '1:26')],
    ['Impermanent loss', `<p>When prices move, the pool sells the token that is rising and buys the one that is falling. The gap between your pool share and simply holding is called <strong>impermanent loss</strong>.</p>
${steps([['You deposit', '1 ETH at $1,000 and 1,000 USDC. Total $2,000.'], ['ETH doubles', 'It now costs $2,000.'], ['If you had held', '1 ETH + 1,000 USDC = $3,000.'], ['In the pool', 'About 0.707 ETH + 1,414 USDC = $2,828.']])}
<p>The difference is <strong>$172, or 5.7%</strong>, before fees. You still made money, but less than by holding. If the price returns to where it started, the gap closes. If you withdraw before that, it becomes permanent.</p>
${calc('il')}
${note('Fees can cover this loss, but there is no guarantee. Stablecoin pairs have almost none while both coins hold their peg. If one breaks, the pool leaves you holding the broken coin.')}`],
    ['Concentrated liquidity', `<p>Newer pools, such as Uniswap v3 and v4, let you choose a price range. Inside the range you earn more fees per dollar. Outside it you earn nothing and hold only the weaker token. A narrow range means higher fees, but also a larger impermanent loss and more work.</p>`],
    ['Returns and risks', `${table(['Pair', 'APY, Sep 2025', 'Price risk', 'Impermanent loss'], [
      ['Stablecoins (USDC/USDT)', '5–20%', 'Low', 'Close to zero while pegged'],
      ['Blue chips (ETH, WBTC, SOL with USDC)', '20–60% with rewards', 'High', 'Moderate to high'],
      ['Exotic (PEPE/USDC and similar)', '50–100%+', 'Very high', 'High']])}
<ul><li><strong>Contract risk.</strong> A bug can drain the pool.</li><li><strong>Falling yields.</strong> The more people join a pool, the smaller each share.</li><li><strong>Moving liquidity.</strong> Traders and rewards can leave for another pool.</li></ul>
${note('A sensible first step is a well-known pair on a large platform with a small amount. Judge the result against holding the same two tokens, not against zero.')}`],
  ],
  quiz: [
    ['ETH doubles while you are in a classic ETH/USDC pool. Before fees, how do you compare with holding?', ['Ahead by 5.7%', 'Behind by about 5.7%', 'Exactly equal'], 1, 'The pool sold some ETH on the way up. In the example, $2,828 against $3,000.'],
    ['When is impermanent loss close to zero?', ['When both tokens move together', 'When one token triples', 'When trading volume is high'], 0, 'It depends only on how the two prices move relative to each other.'],
    ['The price leaves your chosen range on Uniswap v3. What happens?', ['You earn double fees', 'You stop earning fees', 'The pool refunds you'], 1, 'Outside the range your liquidity is inactive, and you hold only one of the two tokens.'],
  ],
},
{
  slug: '04-lending', group: 'Earning', short: 'Lending',
  title: 'Lending Protocols in DeFi: A Primer',
  lead: 'How to earn interest or borrow without a bank, and how to stay away from liquidation.',
  points: ['Lenders earn what borrowers pay, minus a share for the protocol.', 'Loans are overcollateralised: you always lock more than you borrow.', 'You are liquidated when your collateral falls in value or your debt grows too large against it.'],
  sections: [
    ['How it works', `<p>A lending protocol is a pool run by smart contracts. Some people supply assets, others borrow them against collateral. There are no credit checks: the collateral is the guarantee.</p>
${flow([['Lender', 'Supplies USDC and earns interest'], ['Protocol', 'Sets the rate and holds the collateral'], ['Borrower', 'Locks ETH, takes USDC, pays interest']])}
<p>The rate depends on <strong>utilisation</strong>, the share of the pool that is borrowed. When most of it is in use, the rate climbs steeply. That attracts new lenders and pushes borrowers to repay.</p>
${rateCurve()}`],
    ['Why people use it', `<ul><li><strong>To earn.</strong> Lending is among the simpler and more stable sources of DeFi yield.</li><li><strong>To borrow without selling.</strong> Keep your BTC or ETH and take stablecoins against it.</li><li><strong>To use leverage.</strong> Borrow and buy more. This raises both gains and losses.</li></ul>`],
    ['The main protocols', `${table(['Protocol', 'What it is', 'TVL, Sep 2025', 'Chains'], [
      [a('Aave', 'https://aave.com'), 'The largest in DeFi', '$39.5B', '19'],
      [a('Compound', 'https://compound.finance'), 'One of the oldest', '$2.7B', '10'],
      [a('Fluid', 'https://fluid.instadapp.io'), 'Newer, with a clear interface', '$1.6B', '4'],
      [a('Jupiter Lend', 'https://jup.ag'), 'Lending on Solana', 'New', '1']])}`],
    ['Rates', `${table(['Position', 'APR, Sep 2025'], [['Supply stablecoins', '4–12%'], ['Supply ETH or WBTC', '1–4%'], ['Borrow stablecoins', '5–8%']])}
<p>Protocols sometimes add rewards in other tokens, for example a base rate in USDC plus 1% in SEAM and 0.91% in MORPHO. With rewards, borrowing can briefly cost less than supplying pays. Some users repeat the loop to earn the difference, which also multiplies the risk.</p>`],
    ['Liquidation', `<p>Every collateral has a <strong>liquidation threshold</strong>. If your debt grows above that share of your collateral, anyone can repay part of it and take your collateral at a discount.</p>
<p>Example: you lock 1 ETH worth $3,000 and borrow 2,000 USDC. With a threshold of 83%, liquidation starts when ETH falls to about <strong>$2,410</strong>, a drop of 20%. Borrow 1,000 USDC instead and ETH can fall by 60%.</p>
${calc('liq')}
${note('ETH has fallen more than 20% within days many times. Borrow well below the limit and set a price alert.')}`],
    ['Other risks', `<ul><li><strong>Rate spikes.</strong> Borrowing costs can jump in stressed markets, usually for a short time.</li><li><strong>Contract exploits.</strong> Audits reduce the risk but do not remove it. Start with the largest and oldest protocols.</li><li><strong>Locked withdrawals.</strong> If almost everything is borrowed, you may have to wait to withdraw.</li></ul>`],
    ['Watch how it works', yt('LNo0Fb4xqE8', 'How to lend stablecoins on Aave', '1:24') + mp4('Lending_Protocols_in_DeFi.mp4', '04', 'Lending protocols: the full lesson', '7:47', '39 MB')],
    ['Tools', table(['Tool', 'What to use it for'], [[a('DefiLlama', 'https://defillama.com/yields'), 'Compare lending rates across protocols and chains'], ['The protocol’s own dashboard', 'Current utilisation, rates and your health factor'], [a('DeBank', 'https://debank.com'), 'See all your positions in one place']])],
  ],
  quiz: [
    ['You borrowed USDC against ETH. What brings liquidation closer?', ['ETH falls', 'ETH rises', 'USDC lending rates fall'], 0, 'Your collateral is worth less while your debt stays the same.'],
    ['Almost all USDC in the pool is borrowed. What happens to the rate?', ['It falls to zero', 'It rises steeply', 'Nothing'], 1, 'High utilisation raises the rate, to attract lenders and encourage repayment.'],
    ['Why must you lock more than you borrow?', ['It is a tax rule', 'There is no credit check, so collateral is the guarantee', 'To earn rewards'], 1, 'The protocol does not know who you are. Extra collateral protects the lenders.'],
  ],
},
{
  slug: '05-perpetual-dex', group: 'Earning', short: 'Perpetual DEXs',
  title: 'Understanding Perpetual DEXs: The Decentralised Trading Revolution',
  lead: 'What perpetual futures are, and how you can earn by standing on the other side of the traders.',
  points: ['A perpetual is a futures contract with no expiry date.', 'Vault depositors earn fees and take the other side of the traders.', 'You earn when traders lose and pay when they win.'],
  sections: [
    ['What a perpetual is', `<p>A perpetual future lets a trader bet on a price without owning the asset and without an expiry date. Traders often use <strong>leverage</strong>: with 10x, $600 of margin controls a $6,000 position.</p>
<p>To keep the contract close to the real price, longs and shorts pay each other a regular <strong>funding rate</strong>. When most traders are long, longs pay shorts.</p>
<p>On exchanges such as Binance or Bybit, professional firms provide the liquidity. On ${a('GMX', 'https://gmx.io')}, ${a('Hyperliquid', 'https://app.hyperliquid.xyz')} and ${a('Jupiter', 'https://jup.ag')}, anyone can deposit into a vault and take part.</p>`],
    ['Where the yield comes from', `${flow([['Traders', 'Pay to open, close and hold positions'], ['Vault', 'Collects fees and takes the other side'], ['You', 'Own a share of the result, good or bad']])}
${steps([['Fees', 'Opening and closing fees, plus borrowing or funding payments.'], ['Traders’ losses', 'When traders lose or are liquidated, the vault gains.'], ['Traders’ profits', 'When traders win, the vault pays them.'], ['Rewards', 'Some protocols add their own token for a period.']])}`],
    ['An example', `<p>You deposit $10,000 into a pool. A trader opens a $6,000 long on ETH with 10x leverage.</p>
${cards([['ETH falls', '<p>The trader closes with a $100 loss. The pool gains that $100, plus a share of the opening and closing fees of about $3 each.</p>'], ['ETH rises', '<p>The trader closes with a $100 profit. The pool pays it. The fees soften the loss but may not cover it.</p>']])}
${note('Fees arrive in every market, but they do not always outweigh traders’ profits. Some vaults also hold ETH, BTC or SOL, so your deposit moves with those prices.')}`],
    ['Watch how it works', yt('u8zcZiMg4dM', 'How to deposit into GLV vaults on GMX', '1:12') + yt('fbtsUlD2Bz0', 'How to deposit into the HLP vault on Hyperliquid', '1:21')],
    ['Yields and risks', `${table(['Source', 'APR, Sep 2025'], [['Typical vault', '8–20%'], ['Short spikes in volatile markets', 'up to 30%'], ['Extra token rewards, when offered', '10–15%']])}
<ul><li><strong>Winning traders.</strong> If traders do well for a long time, the vault shrinks.</li><li><strong>Sudden moves.</strong> A sharp move or a manipulated small token can cause a quick loss.</li><li><strong>Contracts and withdrawals.</strong> Exploits happen, and some vaults have a waiting period. HLP deposits are locked for four days.</li></ul>`],
    ['The main platforms', table(['Platform', 'Where', 'What you deposit into', 'TVL, Sep 2025'], [
      [a('GMX', 'https://gmx.io'), 'Arbitrum, Avalanche', 'GM pools and GLV vaults', '$550M'],
      [a('Hyperliquid', 'https://app.hyperliquid.xyz'), 'Its own chain', 'HLP vault', '$700M'],
      [a('Jupiter', 'https://jup.ag'), 'Solana', 'JLP pool', '$3B across Jupiter']]) + '<p>GMX stopped issuing its first pool token, GLP, after an exploit of about $42M in July 2025. If you see a guide that mentions GLP, it is out of date.</p>'],
  ],
  quiz: [
    ['Traders on the platform have a very profitable month. What happens to the vault?', ['It pays their profits', 'It gains the same amount', 'Nothing'], 0, 'The vault is on the other side, so their gains are its losses.'],
    ['What does the funding rate do?', ['Pays the protocol’s staff', 'Keeps the contract close to the real price', 'Sets the withdrawal fee'], 1, 'Longs and shorts pay each other, which pulls the contract price back to the market.'],
    ['With 10x leverage, what position does $600 control?', ['$60', '$600', '$6,000'], 2, 'Leverage multiplies the position, so a 10% move against the trader wipes out the margin.'],
  ],
},
{
  slug: '06-defi-farming', group: 'Earning', short: 'Yield farming',
  title: 'DeFi Farming: Boost Your Crypto Yields',
  lead: 'Why protocols pay extra rewards, why those rewards shrink, and how to judge a farm.',
  points: ['Farming means earning extra tokens on top of the normal yield.', 'Rewards are marketing spend, so they end.', 'The displayed APY falls as more money joins.'],
  sections: [
    ['What yield farming is', `<p>Yield farming is earning reward tokens for supplying liquidity or lending. It took off in the “DeFi Summer” of 2020, when Compound began giving its COMP token to users.</p>
${flow([['Deposit', 'Add tokens to a pool'], ['Base yield', 'Earn fees or interest'], ['Rewards', 'Collect extra protocol tokens']])}`],
    ['Why protocols pay you', `${cards([['To attract money', '<p>A new market needs liquidity before anyone will use it.</p>'], ['To gain users', '<p>Early users become holders and spread the word.</p>'], ['To look bigger', '<p>Total value locked is how protocols are compared, including by their investors.</p>']])}
<p>It works like a start-up’s marketing budget, except that it is paid in newly issued tokens. When the budget runs out, the extra yield goes with it.</p>`],
    ['Why the APY falls', `<p>A reward budget is usually fixed, so everyone shares the same pie. Suppose a pool gives out $100,000 of tokens a year:</p>
${dilution()}
<p>Uniswap’s launch on Unichain in 2025 is a real case. Liquidity providers earned the normal swap fees plus UNI rewards. In the first days some pools showed APYs above 100%, and the rates dropped as others joined.</p>`],
    ['How to judge a farm', `${steps([['Split the yield', 'How much is fees, and how much is reward tokens? Fees last longer.'], ['Check the end date', 'Most campaigns run for weeks, not years.'], ['Look at the token', 'If everyone sells the reward, its price falls and your real yield falls too.'], ['Look at the size', 'A tiny pool with a huge APY will not stay that way.'], ['Count the costs', 'Network fees for entering, claiming and leaving can eat a small deposit.']])}
${calc('yield')}`],
    ['Watch how it works', yt('busXMze0EpM', 'How to provide liquidity to Uniswap pools', '1:26')],
    ['Tools', table(['Tool', 'What to use it for'], [[a('Merkl', 'https://app.merkl.xyz'), 'Current reward campaigns, with rates and end dates'], [a('DefiLlama Yields', 'https://defillama.com/yields'), 'Compare pools, with base yield and rewards shown separately']])],
  ],
  quiz: [
    ['A pool gives out $100,000 a year and holds $2M. What is the reward APR?', ['5%', '20%', '50%'], 0, '100,000 ÷ 2,000,000 = 5%. If the pool doubles in size, it becomes 2.5%.'],
    ['Which part of a yield tends to last longer?', ['Reward tokens', 'Trading fees', 'Neither exists'], 1, 'Fees come from real use. Rewards come from a budget that ends.'],
    ['You earn 40% in a token that falls 50%. What is the reward really worth?', ['About 40%', 'About 20%', 'About 80%'], 1, 'If you hold the rewards while the price halves, so does their value.'],
  ],
},
{
  slug: '07-core-assets', group: 'Earning', short: 'Core assets',
  title: 'Unlocking DeFi Yield: Core Assets Strategy',
  lead: 'Why most strategies are built on BTC, ETH and SOL, and how to put them to work.',
  points: ['BTC, ETH and SOL are the most liquid assets and are accepted almost everywhere.', 'Staking pays you in the same token, so your result still depends on its price.', 'Every extra layer of yield adds an extra layer of risk.'],
  sections: [
    ['Why these three', cards([['Liquidity', '<p>They lead trading volume and value locked, so it is easier to enter and leave.</p>'], ['Track record', '<p>They have the longest histories of the major assets. That helps you judge the risk, but it does not predict the price.</p>'], ['Acceptance', '<p>Almost every protocol takes them as collateral or in a pool, directly or in wrapped form.</p>']])],
    ['Three ways to use them', `${table(['Strategy', 'How', 'Yield, Sep 2025', 'What you risk'], [
      ['Provide liquidity', 'Pair with a stablecoin on an exchange', '20–60%, sometimes higher', 'Impermanent loss (lesson 3)'],
      ['Lend or use as collateral', 'Supply to Aave or Compound', '1–4% on ETH and WBTC', 'Liquidation if you borrow (lesson 4)'],
      ['Stake', 'ETH through Lido, SOL through Jito', '3–5% ETH, 6–8% SOL', 'Token price, contract, exit queue']])}
<p>All three keep you exposed to the price. A 5% yield does not help much if the asset falls by 40%.</p>`],
    ['How staking works', `<p>Ethereum and Solana use <strong>proof of stake</strong>. Validators lock tokens to confirm transactions and receive new tokens and fees. You can delegate your tokens to them and share the reward. A validator that breaks the rules can lose part of its stake.</p>
<p>With <strong>liquid staking</strong> you receive a token that represents your stake. You can sell it or use it elsewhere while the original keeps earning.</p>
${flow([['ETH', 'Stake through Lido'], ['stETH', 'Earns staking rewards'], ['Aave or Curve', 'Use stETH again for a second yield']])}
${note('Each step adds a contract that can fail. stETH can also trade below ETH when many people want to leave at once, as it did in June 2022.')}`],
    ['Lido and Jito', table(['', 'Lido', 'Jito'], [['Asset', 'ETH', 'SOL'], ['You receive', 'stETH', 'JitoSOL'], ['Yield, Sep 2025', '3–5%', '6–8%'], ['TVL, Sep 2025', '$38B', '$3B'], ['Website', a('lido.fi', 'https://lido.fi'), a('jito.network', 'https://www.jito.network')]])],
    ['Wrapped assets', `<p>A blockchain can only use tokens made for it. A <strong>wrapped</strong> token represents an asset in a form another system accepts.</p>
${cards([['WBTC', '<p>Bitcoin on Ethereum. Each token is backed 1:1 by BTC held by custodians, so you also trust them.</p>'], ['WETH', '<p>ETH in the standard ERC-20 format. A simple contract holds the ETH, and you can swap back at any time.</p>']])}`],
    ['Watch the full lesson', mp4('Unlocking_DeFi_Yield.mp4', '07', 'Core assets: the full lesson', '7:12', '39 MB')],
  ],
  quiz: [
    ['You stake SOL at 7% and SOL falls 30%. What is your result in dollars?', ['A gain of 7%', 'A loss of about 25%', 'Zero'], 1, '1.07 × 0.70 = 0.749. You have more SOL, but it is worth about 25% less.'],
    ['What is stETH?', ['A stablecoin', 'A token that represents staked ETH', 'A bridge'], 1, 'It earns staking rewards and can be sold or used in other protocols.'],
    ['What extra risk does WBTC have compared with BTC?', ['Custodians hold the real BTC', 'It has no price', 'It cannot be traded'], 0, 'If the custodians or the contract fail, the backing may be lost.'],
  ],
},
{
  slug: '08-multi-chain', group: 'Going further', short: 'Multi-chain',
  title: 'Maximising Yield Through Multi-Chain DeFi Strategies',
  lead: 'Why the same asset pays different rates on different chains, and how to move between them.',
  points: ['The same USDC can earn different rates on different chains.', 'Networks compete with rewards, so the best rate keeps moving.', 'Moving costs money and adds bridge risk. The extra yield has to cover it.'],
  sections: [
    ['Three ecosystems to know', cards([
      ['Ethereum', '<p>The largest and most established, with $92B locked in September 2025. A transaction cost about $2.</p><p><strong>Suits:</strong> larger deposits in long-running protocols.</p>'],
      ['Arbitrum and Base', '<p>Layer-2 networks that settle on Ethereum. A transaction cost about $0.01.</p><p><strong>Suits:</strong> smaller amounts, trading and reward campaigns on Uniswap, Aave and Fluid.</p>'],
      ['Solana', `<p>A separate ecosystem with its own wallets and apps. Fast, at about $0.01 per transaction.</p><p><strong>Suits:</strong> active trading and pools on ${a('Orca', 'https://www.orca.so')}, ${a('Jupiter', 'https://jup.ag')} and ${a('Meteora', 'https://meteora.ag')}.</p>`]])],
    ['Same asset, different yield', `<p>New networks add their own tokens on top of the base rate to attract money. USDC lending in September 2025:</p>
${table(['Chain', 'Base', 'Rewards', 'Total'], [['Ethereum', '5%', 'none', '5%'], ['Solana', '4%', '4% in SOL', '8%'], ['Arbitrum or Base', '6–8%', '4%', '10–12%']])}
<p>The base part tends to be steadier. The rewards can stop at any time.</p>`],
    ['Two ways to move funds', `${cards([
      ['Through an exchange', '<ol><li>Deposit USDC to a centralised exchange.</li><li>Withdraw it on the network you need.</li></ol><p>Simple, but you pay a withdrawal fee and the exchange holds your funds for a while.</p>'],
      ['Through a bridge', `<ol><li>Connect your wallet to a bridge such as ${a('Wormhole', 'https://wormhole.com')}, ${a('deBridge', 'https://debridge.finance')} or an app built on LayerZero.</li><li>Choose both networks and confirm.</li></ol><p>You stay in your own wallet, but you rely on the bridge’s contracts.</p>`]])}
${note('Bridges have suffered some of the largest hacks in crypto: Ronin lost over $600M and Wormhole over $300M in 2022. Send a small test first, and do not leave funds in a bridge.')}
<p>Before you move, check the network. Tokens sent to the wrong one can be lost. Also keep a little of the network’s own coin for fees: ETH on Arbitrum and Base, SOL on Solana.</p>`],
    ['Is the move worth it?', `<p>Say you hold $1,000 and can earn 3 percentage points more on another chain. That is $30 a year. If moving there and back costs $10, you need about four months just to break even. For small amounts, staying put is often the better choice.</p>`],
    ['Watch how it works', yt('ey6mEqLq03U', 'How to move crypto between chains through an exchange', '0:57') + yt('W0x_8BDjS3A', 'How to use a cross-chain bridge', '1:10') + mp4('Multi-Chain_DeFi_Strategies.mp4', '08', 'Multi-chain strategies: the full lesson', '6:46', '38 MB')],
    ['Tools', table(['Tool', 'What to use it for'], [[a('DefiLlama', 'https://defillama.com/yields'), 'Compare rates for the same asset across chains'], [a('DeBank', 'https://debank.com'), 'See your positions on Ethereum-type networks in one place'], ['Each protocol’s dashboard', 'The current rate and rewards, straight from the source']])],
  ],
  quiz: [
    ['USDC pays 5% on one chain and 4% + 4% in rewards on another. What should you check first?', ['The logo', 'How long the rewards last', 'The number of followers'], 1, 'Without rewards, the second option pays less than the first.'],
    ['What do you need on Arbitrum to make a transaction?', ['A little ETH on Arbitrum', 'A little SOL', 'Nothing'], 0, 'Arbitrum fees are paid in ETH, and it has to be on that network.'],
    ['Moving costs $10 and earns $30 more a year. When do you break even?', ['After about a week', 'After about four months', 'Never'], 1, '$30 a year is $2.50 a month, so $10 takes four months.'],
  ],
},
{
  slug: '09-staying-safe', group: 'Going further', short: 'Staying safe',
  title: 'Staying Safe in DeFi: Link Security & Yield Strategies',
  lead: 'The most common ways people lose money, and the habits that prevent most of them.',
  points: ['Most beginners lose funds to fake sites and bad signatures, not to clever hacks.', 'Never share your seed phrase, with anyone, for any reason.', 'Keep most of your money in simple, proven strategies.'],
  sections: [
    ['Phishing comes first', `<p>The most common loss is signing a malicious transaction on a fake site. These copies can look identical to the original.</p>
${cards([['Links', '<ul><li>Bookmark the official sites and use only the bookmarks.</li><li>Do not click links from direct messages.</li><li>Do not trust search ads, as scammers buy them.</li></ul>'], ['Signatures', `<ul><li>Read what the wallet asks you to sign. If you do not understand it, reject it.</li><li>A wallet such as ${a('Rabby', 'https://rabby.io')} shows what will change before you sign.</li><li>Remove old token permissions at ${a('revoke.cash', 'https://revoke.cash')}.</li></ul>`], ['Addresses', '<ul><li>Check the whole address, not only the first and last characters.</li><li>Do not copy addresses from your transaction history. Scammers plant look-alikes there.</li></ul>']])}
${note('No real protocol or support team will ever ask for your seed phrase or private key. Anyone who does is a scammer.', 'risk')}`],
    ['Protect your wallet', `<ul><li><strong>Use a hardware wallet</strong> for any amount you would hate to lose. The keys never touch your computer.</li><li><strong>Write the seed phrase on paper</strong> and keep it offline. No photos, no cloud, no notes app.</li><li><strong>Use two wallets.</strong> One for savings that never connects to new sites, one with a small balance for trying things.</li></ul>`],
    ['How to choose a protocol', table(['Check', 'What you want to see'], [['Age', 'More than two years in use, such as Aave, Uniswap or Lido. Also look up past incidents and how the team handled them'], ['Size', 'High and steady TVL on DefiLlama'], ['Audits', 'Several, from known firms. An audit lowers the risk but is not a guarantee'], ['Source of yield', 'You can explain in one sentence who pays it']])],
    ['A balanced portfolio', `<p>Put the most in what is simplest and the least in what is newest:</p>
${layers([['Stablecoin lending', 'Largest part'], ['BTC, ETH or SOL paired with stablecoins', 'Medium'], ['ETH and SOL staking', 'Medium'], ['Experimental farms', 'Smallest part, money you can afford to lose']])}
<p>Spread it across several protocols and chains, so that one failure cannot take everything.</p>`],
    ['Checklist before every deposit', `${checklist(['I opened the site from my own bookmark', 'I know who pays the yield and why', 'I checked the protocol’s age, size and audits', 'I sent a small test amount first', 'I tested a withdrawal too', 'I know the total cost, including fees', 'I can afford to lose this amount'])}
<p>And treat any promise of 1,000% APY as a warning. Rates like that do not last, and many are scams.</p>`],
    ['You have finished the course', `<p>You now know where DeFi yield comes from and what can go wrong. Start small, keep records in a tracker such as ${a('DeBank', 'https://debank.com')}, and add more only when you understand your results.</p>`],
  ],
  quiz: [
    ['“Support” messages you and asks for your seed phrase to fix a problem. What do you do?', ['Send it', 'Send half of it', 'Block them'], 2, 'Whoever has the phrase owns the wallet. Real support never asks for it.'],
    ['Where should you open a DeFi app from?', ['A search ad', 'Your own bookmark', 'A link in a chat'], 1, 'Fake sites reach people through ads and messages. A bookmark avoids both.'],
    ['A protocol has been audited. Is it safe?', ['Yes, completely', 'Safer, but not guaranteed', 'Audits mean nothing'], 1, 'Many hacked protocols had audits. Also look at age, size and the source of yield.'],
  ],
},
];

export const glossary = [
['AMM', 'Automated market maker. A contract that swaps tokens from a pool instead of matching buyers and sellers.', 3],
['APR', 'Yearly rate without compounding.', 6],
['APY', 'Yearly rate with compounding included. For the same APR, it is always equal or higher.', 6],
['Audit', 'A review of a contract’s code by a security firm. It lowers risk but does not remove it.', 9],
['Bridge', 'A service that moves tokens from one blockchain to another.', 8],
['CeFi', 'Centralised finance: exchanges and companies that hold your funds.', 1],
['Collateral', 'Assets you lock to secure a loan.', 4],
['Concentrated liquidity', 'Liquidity placed in a chosen price range. More fees inside it, none outside it.', 3],
['Delta-neutral', 'A position built so that price moves cancel out.', 2],
['Depeg', 'When a stablecoin trades away from its target price.', 2],
['DEX', 'Decentralised exchange. You trade from your own wallet.', 1],
['Funding rate', 'Regular payments between long and short traders that keep a perpetual close to the market price.', 5],
['Gas', 'The network fee for a transaction.', 8],
['Health factor', 'Shows how far a loan is from liquidation. Below 1, it can be liquidated.', 4],
['Impermanent loss', 'How far a pool position falls behind simply holding the same tokens.', 3],
['Layer 2', 'A network that runs on top of Ethereum to make transactions cheaper.', 8],
['Leverage', 'Controlling a position larger than your own money. It multiplies gains and losses.', 5],
['Liquid staking', 'Staking that gives you a token you can sell or use while the original earns rewards.', 7],
['Liquidation', 'The forced sale of collateral when a loan is no longer covered well enough.', 4],
['Liquidation threshold', 'The share of collateral value your debt may reach before liquidation.', 4],
['Liquidity provider (LP)', 'Someone who deposits tokens into a pool so others can trade.', 3],
['Perpetual', 'A futures contract with no expiry date.', 5],
['Seed phrase', 'The 12 or 24 words that restore a wallet. Whoever has them owns the funds.', 9],
['Self-custody', 'Holding your own wallet keys.', 1],
['Slippage', 'The difference between the price you expected and the price you got.', 8],
['Smart contract', 'A program on a blockchain that holds and moves funds by fixed rules.', 1],
['Stablecoin', 'A token designed to stay at a steady value, usually $1.', 2],
['TVL', 'Total value locked: how much money sits in a protocol.', 4],
['Utilisation', 'The share of a lending pool that is currently borrowed.', 4],
['Wrapped token', 'A token that represents another asset in a format a network can use.', 7],
['Yield farming', 'Earning reward tokens on top of the normal yield.', 6],
];
