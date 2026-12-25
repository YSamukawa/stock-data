    // ==================== GROUNDED PUBLIC MARKET DATA (As of Dec 24, 2026) ====================
    const SP500_DATES = [
      '2026-06-25', '2026-07-10', '2026-07-29', '2026-08-13', '2026-08-27',
      '2026-09-10', '2026-09-22', '2026-10-07', '2026-10-20', '2026-11-05',
      '2026-11-12', '2026-11-20', '2026-12-03', '2026-12-15', '2026-12-24'
    ];
    const SP500_PRICES = [
      7357.49, 7575.39, 7316.15, 7798.99, 7730.99,
      7591.70, 7764.64, 7801.77, 7712.57, 7353.73,
      7592.40, 6910.39, 7405.98, 6893.46, 7430.93
    ];
    const SP500_6M_RETURN = ((7430.93 - 7357.49) / 7357.49) * 100; // +1.00%

    const INITIAL_STOCKS = {
      NVDA: {
        symbol: 'NVDA',
        name: 'NVIDIA Corp',
        exchange: 'NASDAQ',
        sourceLabel: '内蔵データ · 2026/12/24',
        price: 141.83,
        high52w: 243.37,
        low52w: 118.25,
        marketCapStr: '$3.40T',
        pe: 15.24,
        epsTtm: 9.31,
        volume: 116821516,
        qEpsGrowth: 106.9,
        qRevGrowth: 103.2,
        aEpsGrowth: 201.4,
        roe: 106.67,
        hasCatalyst: true,
        catalystNote: 'AIデータセンター需要で四半期売上$115.8B (+103.2% YoY)',
        volSurgePct: 12,
        hasBuyback: true,
        return6m: -27.54,
        instOwnPct: 83.58,
        instIncreasing: false,
        instNote: '13F保有比率83.58%（直近QoQ比率-1.24pt、保有社数+40社）',
        dates: SP500_DATES,
        prices: [
          195.74, 210.96, 190.01, 225.30, 227.98,
          218.36, 228.87, 237.47, 216.47, 181.60,
          166.19, 145.98, 150.57, 119.22, 141.83
        ]
      },
      AVGO: {
        symbol: 'AVGO',
        name: 'Broadcom Inc',
        exchange: 'NASDAQ',
        sourceLabel: '内蔵データ · 2026/12/24',
        price: 398.38,
        high52w: 495.00,
        low52w: 278.00,
        marketCapStr: '$1.91T',
        pe: 42.79,
        epsTtm: 9.31,
        volume: 9754935,
        qEpsGrowth: 85.0,
        qRevGrowth: 96.7,
        aEpsGrowth: 94.7,
        roe: 47.89,
        hasCatalyst: true,
        catalystNote: 'AI半導体がFY26 Q4売上高97%増（$35.44B）を牽引',
        volSurgePct: 35,
        hasBuyback: true,
        return6m: 5.14,
        instOwnPct: 77.28,
        instIncreasing: true,
        instNote: '機関投資家保有77.28%・直近四半期で保有比率増加傾向',
        dates: SP500_DATES,
        prices: [
          378.91, 399.97, 370.32, 417.82, 371.54,
          360.83, 364.54, 376.51, 334.37, 291.53,
          364.36, 346.65, 344.08, 349.95, 398.38
        ]
      },
      TSM: {
        symbol: 'TSM',
        name: 'Taiwan Semiconductor Mfg',
        exchange: 'NYSE',
        sourceLabel: '内蔵データ · 2026/12/24',
        price: 348.11,
        high52w: 487.47,
        low52w: 298.52,
        marketCapStr: '$1.61T',
        pe: 23.42,
        epsTtm: 14.87,
        volume: 4008874,
        qEpsGrowth: 68.7,
        qRevGrowth: 50.9,
        aEpsGrowth: 36.0,
        roe: 40.47,
        hasCatalyst: true,
        catalystNote: '先端2nmプロセスがウェハー売上の8%に到達（Q3 2026）',
        volSurgePct: 5,
        hasBuyback: false,
        return6m: -19.97,
        instOwnPct: 78.0,
        instIncreasing: true,
        instNote: '機関投資家による高水準の継続保有',
        dates: SP500_DATES,
        prices: [
          434.99, 434.11, 374.67, 430.49, 427.30,
          428.03, 452.00, 472.20, 425.08, 353.10,
          405.49, 318.71, 376.05, 317.41, 348.11
        ]
      },
      AAPL: {
        symbol: 'AAPL',
        name: 'Apple Inc',
        exchange: 'NASDAQ',
        sourceLabel: '内蔵データ · 2026/12/24',
        price: 345.67,
        high52w: 360.83,
        low52w: 243.42,
        marketCapStr: '$5.02T',
        pe: 38.50,
        epsTtm: 8.98,
        volume: 12929927,
        qEpsGrowth: 13.5,
        qRevGrowth: 11.7,
        aEpsGrowth: 13.5,
        roe: 142.3,
        hasCatalyst: true,
        catalystNote: 'Proモデル・Mac・サービスが堅調、52週高値から-4.2%圏で推移',
        volSurgePct: 18,
        hasBuyback: true,
        return6m: 25.63,
        instOwnPct: 67.73,
        instIncreasing: true,
        instNote: '機関投資家保有67.73%（13F比率増加傾向）',
        dates: SP500_DATES,
        prices: [
          275.15, 315.32, 338.19, 305.26, 314.58,
          326.57, 339.75, 336.67, 339.50, 344.17,
          354.88, 349.21, 346.85, 327.68, 345.67
        ]
      }
    };

    // ==================== STATE ====================
    let stocks = JSON.parse(JSON.stringify(INITIAL_STOCKS));
    let currentSymbol = 'AVGO';
    let marketRegime = 'neutral'; // 'bull' | 'neutral' | 'bear'
    let chartMode = 'rel'; // 'rel' | 'abs'
    let radarChartInstance = null;
    let priceChartInstance = null;

    const STORAGE_KEY_STATE = 'canslim_pages_state_v1';

const byId=id=>document.getElementById(id);
let tradeInputs={}, installEvent=null;
function safe(v){const el=document.createElement('span');el.textContent=v||'';return el.innerHTML}
function loadTrade(){
 if(!stocks[currentSymbol])return;
 const t=tradeInputs[currentSymbol]||{};
 byId('calc-pivot').value=+t.pivot>0?t.pivot:stocks[currentSymbol].price.toFixed(2);
 byId('calc-eight-week').checked=!!t.hold;
}
function storeTrade(){
 tradeInputs[currentSymbol]={pivot:byId('calc-pivot').value,hold:byId('calc-eight-week').checked};
 renderCalculator();saveAppState();
}
let pendingSymbols=[];
const validSymbol=t=>typeof t==='string' && /^[A-Z0-9][A-Z0-9.\-^:]{0,19}$/.test(t);
const pendingOnly=items=>Array.from(new Set((Array.isArray(items)?items:[]).filter(t=>validSymbol(t)&&!Object.hasOwn(stocks,t))));
const apiFeedback=(msg='',fail=true)=>{
 const e=byId('api-feedback');
 e.textContent=msg;
 e.classList.toggle('problem',fail);
};
function showKeyHelp(){
 const alpha=byId('api-provider').value==='alphavantage';
 const a=byId('key-link');
 a.href=alpha?'https://www.alphavantage.co/support/#api-key':'https://finnhub.io/register';
 a.textContent=alpha?'Alpha Vantageでキーを取得 ↗':'Finnhubでキーを取得 ↗';
 byId('plan-info').textContent=alpha?'企業情報（OVERVIEW）は有料プラン対象です。無料キーでは評価できない場合があります。':'FinnhubのAPIキーが必要です。株価・財務指標・企業情報の利用権限をご確認ください。';
 apiFeedback();
}
function openForSymbol(t){
 switchTab('eval');
 byId('fetch-panel').classList.remove('hidden');
 byId('api-ticker').value=t;
 apiFeedback(t+' は未評価です。「追加して評価」を押すか、日付と終値が入った '+t+'.csv を上の「CSV読込」から選んでください。',false);
 byId('api-ticker').scrollIntoView({block:'center'});
}
function renderPending(){
 pendingSymbols=pendingOnly(pendingSymbols);
 const box=byId('pending-list');
 box.replaceChildren();
 byId('pending-section').hidden=!pendingSymbols.length;
 for(const t of pendingSymbols){
  const b=document.createElement('button');
  b.type='button';b.className='pending-pill';b.innerHTML='<span>'+t+'</span><small>未評価</small>';
  b.onclick=()=>openForSymbol(t);
  byId('ticker-pills').appendChild(b);
  const item=document.createElement('div');
  const name=document.createElement('strong');name.textContent=t;
  const get=document.createElement('button');get.textContent='データ取得';get.onclick=()=>{openForSymbol(t);byId('add-symbol').click()};
  const del=document.createElement('button');del.textContent='削除';del.setAttribute('aria-label',t+'を削除');
  del.onclick=()=>openConfirmModal(t+' を削除しますか？','未評価の銘柄一覧から削除します。',()=>{
   pendingSymbols=pendingSymbols.filter(x=>x!==t);
   renderTickerPills();saveAppState();apiFeedback();
  });
  item.append(name,get,del);box.append(item);
 }
}
// Public reporting files only. Portfolio, trades and settings stay on this device.
const MARKET_ROOT='https://raw.githubusercontent.com/YSamukawa/stock-data/main/data/';
const logKey='cs_pages_history_v1';
let pricePack=null, financials={}, loading=null, checkedAt=0;
function syncMsg(v){byId('sync-msg').textContent=v}
async function readPublic(name,validate){
 for(const path of [MARKET_ROOT+name,'../data/'+name]){
  try{
   const r=await fetch(path,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)});
   if(!r.ok)continue;
   const result=await r.json();if(validate(result))return result;
  }catch{}
 }
 return null
}
function latest(pack){return Object.values(pack.stocks).map(s=>s.dates.at(-1)).sort().at(-1)}
async function loadPublic(force=false){
 if(loading)return loading;
 if(!force&&pricePack&&Date.now()-checkedAt<600000)return;
 loading=(async()=>{
  syncMsg('市場データを確認中…');
  const [prices,sec]=await Promise.all([
   readPublic('canslim.json',p=>p.version===1&&Object.keys(p.stocks||{}).length>0&&typeof latest(p)==='string'),
   readPublic('canslim-financials.json',p=>p.version===1&&typeof p.stocks==='object')
  ]);
  if(prices&&(!pricePack||latest(prices)>=latest(pricePack)))pricePack=prices;
  if(sec)financials=sec.stocks;
  if(!pricePack){syncMsg('取得できません · 保存値を表示');return}
  if(prices)checkedAt=Date.now();
  syncMsg((prices?'':'前回取得 · ')+latest(pricePack)+' · '+Object.keys(pricePack.stocks).length+'銘柄');
  const list=byId('symbol-options');
  if(list&&!list.childElementCount){
   const opts=document.createDocumentFragment();
   for(const k of Object.keys(pricePack.stocks).sort()){
    const opt=document.createElement('option');opt.value=k;opt.label=pricePack.stocks[k].name;opts.append(opt)
   }
   list.append(opts)
  }
 })().finally(()=>{loading=null});
 return loading
}
function marketData(t){
 const k=t.replace('.','-'),s=pricePack?.stocks[k];if(!s)return;
 const valid=n=>Number.isFinite(n)&&n>0;
 if(!s.prices.every(valid)||!s.dates.length||s.dates.length!==s.prices.length||!valid(s.high52w)||!valid(s.low52w))return;
 const asOf=s.dates.at(-1),price=s.prices.at(-1);
 const d={symbol:t,provider:'GitHub · Yahoo Finance',name:s.name,price,asOf,dates:s.dates,prices:s.prices,sessions:s.sessions,high52w:s.high52w,low52w:s.low52w,volume:s.volume};
 if(Number.isFinite(s.volSurgePct))d.volSurgePct=s.volSurgePct;
 if(Date.parse(asOf)-Date.parse(s.dates[0])>=176*86400000){
  d.return6m=100*(price/s.prices[0]-1);
  const b=s.dates.map(date=>pricePack.benchmark?.[date]);
  if(b.every(valid)){d.benchmark=b;d.spReturn=100*(b.at(-1)/b[0]-1)}
 }
 const f=financials[k];
 if(f?.period&&f.period<=asOf&&Date.parse(asOf)-Date.parse(f.period)<210*86400000){
  d.financial={period:f.period,source:f.source,filingDate:f.filed};
  for(const key of ['qEpsGrowth','qRevGrowth','aEpsGrowth','roe','epsTtm'])if(Number.isFinite(f[key]))d.financial[key]=f[key]
 }
 return d
}
function historyCache(){try{return JSON.parse(localStorage.getItem(logKey))||{}}catch{return {}}}
function recordHistory(){
 try{
  const h=historyCache();
  for(const s of Object.values(stocks)){
   const date=s.asOf||s.dates.at(-1);if(!/^20\d\d-\d\d-\d\d$/.test(date))continue;
   const v=evaluateStock(s,marketRegime);
   const row={date,price:s.price,score:v.total,partial:!!v.partial};
   h[s.symbol]=[row,...(h[s.symbol]||[]).filter(x=>x.date!==date)].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,90)
  }
  for(const k of Object.keys(h))if(!Object.hasOwn(stocks,k))delete h[k];
  localStorage.setItem(logKey,JSON.stringify(h))
 }catch{}
}
async function pull(){
 if(document.hidden||byId('refresh-all').disabled)return;
 await loadPublic();
 if(!pricePack)return;
 let changed=false;
 for(const t of [...Object.keys(stocks),...pendingSymbols]){
  const d=marketData(t);
  if(!d||stocks[t]?.marketStamp===stamp(d)||stocks[t]?.exchange==='CSV'||/^(Alpha|Finnhub)/.test(stocks[t]?.sourceLabel||''))continue;
  if(combine(d,false))changed=true
 }
 if(changed){loadTrade();renderAll()}
}
const fields=['qEpsGrowth','qRevGrowth','aEpsGrowth','roe','volSurgePct','return6m','instOwnPct','hasCatalyst','hasBuyback','instIncreasing'];
function tune(s,key){
 s.overrides=[...new Set([...(s.overrides||[]),key])];
 if(s.missing)s.missing=s.missing.filter(k=>k!==key)
}
const stamp=d=>[JSON.stringify(d.financial),d.asOf,d.price,d.volume,d.financial?.filingDate,d.spReturn,d.provider,d.volSurgePct].join('|');
function compose(d,prior){
 const t=d.symbol,f=d.financial||{},base=INITIAL_STOCKS[t]||researchPack.stocks[t];
 const locked=prior?.overrides||[];
 const eps=f.epsTtm??(base&&(f.filingDate||f.period)<=researchPack.asOf?base.epsTtm:undefined);
 const s={symbol:t,name:prior?.name||f.name||d.name||t,exchange:prior?.exchange==='CSV'?'US':prior?.exchange||d.exchange||'US',
  sourceLabel:d.provider+' · '+d.asOf,price:d.price,high52w:d.high52w,low52w:d.low52w,marketCapStr:'—',epsTtm:eps??0,pe:eps>0?d.price/eps:0,
  volume:d.volume,dates:d.dates,prices:d.prices,benchmark:d.benchmark,spReturn:d.spReturn,
  catalystNote:base?.catalystNote||'',instNote:base?.instNote||'',missing:[],overrides:locked,marketStamp:stamp(d),asOf:d.asOf,period:f.period,filing:f.filingDate,fallback:[],sessions:d.sessions,sec:f.source};
 for(const key of fields){
  let val=locked.includes(key)?prior[key]:d[key]??f[key];
  if(base&&!locked.includes(key)&&(f.filingDate||f.period)<=researchPack.asOf&&!['return6m','volSurgePct'].includes(key))val=undefined;
  if(val==null&&base&&!['return6m','volSurgePct'].includes(key)&&(!f.period||(f.filingDate||f.period)<=researchPack.asOf||['hasCatalyst','instOwnPct','instIncreasing'].includes(key))){
   val=base[key];s.fallback.push(key);
  }
  if(val==null){s.missing.push(key);val=typeof INITIAL_STOCKS.AVGO[key]==='boolean'?false:0}
  s[key]=val;
 }
 if(!Number.isFinite(d.spReturn))s.missing.push('spReturn');
 if(d.sessions<235)s.missing.push('high52w');
 return s;
}
function combine(d,activate){
 const t=d.symbol,prior=stocks[t];
 if(!prior&&!pendingSymbols.includes(t))return false;
 if((prior?.asOf||prior?.dates?.at(-1)||'').match(/^20\d\d-/)&&(prior.asOf||prior.dates.at(-1))>d.asOf)return false;
 if(prior&&!prior.asOf&&prior.dates.at(-1)===d.asOf&&(INITIAL_STOCKS[t]||researchPack.stocks[t])&&prior.exchange!=='CSV'){
  if(activate)currentSymbol=t;
  return activate;
 }
 stocks[t]=compose(d,prior);pendingSymbols=pendingOnly(pendingSymbols);
 if(activate||!stocks[currentSymbol])currentSymbol=t;
 return true;
}
const running=new Set();
async function updateOne(t,select=true){
 if(running.has(t))return false;
 running.add(t);
 try{
  await loadPublic();const r={data:marketData(t)};
  if(!r.data)return false;
  if(!combine(r.data,select))return stocks[t]?.dates.at(-1)===r.data.asOf;
  if(currentSymbol===t)loadTrade();
  if(!select&&currentSymbol!==t){renderTickerPills();renderWatchlist();saveAppState()}
  else renderAll();
  return true
 }catch{return false}
 finally{running.delete(t)}
}
async function registerSymbol(){
 const t=byId('api-ticker').value.trim().toUpperCase().replace('.','-');byId('api-ticker').value=t;
 if(!/^[A-Z][A-Z0-9.-]{0,13}$/.test(t))return apiFeedback('米国株のティッカーを入力してください。例：MSFT');
 if(!stocks[t]){
  const original=researchPack.stocks[t]||INITIAL_STOCKS[t];
  if(original){stocks[t]=structuredClone(original);currentSymbol=t;loadTrade();renderAll()}
  else if(!pendingSymbols.includes(t)){pendingSymbols.push(t);renderTickerPills();saveAppState()}
 }
 byId('add-symbol').disabled=true;apiFeedback(t+' を登録済み。株価・決算を確認中…',false);
 const ok=await updateOne(t);
 byId('add-symbol').disabled=false;
 if(byId('api-ticker').value.trim().toUpperCase()!==t)return;
 if(ok&&stocks[t])apiFeedback(t+' · '+(stocks[t].asOf||stocks[t].dates.at(-1))+' 終値を確認しました。',false);
 else if(stocks[t])apiFeedback(t+' は登録済みです。更新できなかったため保存値を表示します。',false);
 else if(pendingSymbols.includes(t))apiFeedback(t+' は登録済みです。対象外または取得できないため未評価です。CSVや外部APIで補えます。');
}
async function refreshAll(){
 const list=[...new Set([...Object.keys(stocks),...pendingSymbols])];
 if(!list.length)return showToast('先に銘柄を追加してください。');
 const button=byId('refresh-all');button.disabled=true;button.textContent='更新中…';
 const failed=[];
 try{
  await loadPublic(true);
  for(const t of list){
   const d=marketData(t);
   if(!d){failed.push(t);continue}
   if(!combine(d,false)&&stocks[t]?.dates.at(-1)!==d.asOf)failed.push(t)
  }
  loadTrade();renderAll();
  byId('refresh-result').textContent=failed.length?'保存値を保持 · '+failed.join('、')+'（対象外または取得不可）':'各銘柄の基準日を確認してください。';
 }finally{button.textContent='全銘柄を更新';button.disabled=false}
}
function removeStock(target){
 openConfirmModal(target+' を削除しますか？','この端末の一覧からこの銘柄と買値・調整値を削除します。',()=>{
  delete stocks[target];delete tradeInputs[target];
  if(currentSymbol===target)currentSymbol=Object.keys(stocks)[0]||'';
  loadTrade();renderAll();apiFeedback();showToast(target+' を削除しました。')
 })
}
function historyRows(){
 const t=currentSymbol,box=byId('history-rows'),rows=historyCache()[t]||[];
 box.textContent=rows.length?'この端末の直近90日分まで。同日の調整は最終値を記録。＊は暫定点。':'終値と評価を取得日ごとに記録します。';
 for(const row of rows){
  const p=document.createElement('p');
  for(const str of [row.date,'$'+row.price.toFixed(2),row.score+(row.partial?'＊':'')+' 点']){
   const v=document.createElement('span');v.textContent=str;p.append(v)
  }
  box.append(p)
 }
}
function setupDevice(){
 byId('refresh-all').onclick=()=>refreshAll();
 byId('api-ticker').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)byId('add-symbol').click()};
 byId('history').ontoggle=()=>{if(byId('history').open)historyRows()};
 window.addEventListener('online',()=>pull());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull()});
 setInterval(()=>{if(!document.hidden&&navigator.onLine)pull()},3600000);
}
function explainApi(raw,code){
 const m=String(raw||'');
 if(/demo/i.test(m))return 'デモ用キーはこの銘柄に使えません。ご自身のキーを入力してください。';
 if(code===429||/rate limit|frequency|per day|call limit|calls per|too many|requests per/i.test(m))return '取得回数の上限に達しました。時間をおいてから再度お試しください。';
 if(/premium|subscription|access to|permission|entitle/i.test(m)||code===403)return 'このキーでは必要なデータを取得できません。契約内容を確認するか、別の提供元またはCSVをご利用ください。';
 if(code===401||/api.?key|invalid token|unauthorized/i.test(m))return 'キーを認証できません。選んだ提供元とキーが一致するか確認してください。';
 if(code>=500)return '提供元で障害が発生しています。時間をおいて再度お試しください。';
 return '評価に必要なデータが揃いません。ティッカーとキーの利用範囲を確認してください。';
}
async function apiGet(url){
 const res=await fetch(url,{cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});
 let data;
 try{data=await res.json()}catch{throw new Error(explainApi('',res.status))}
 const issue=data?.Information||data?.Note||data?.['Error Message']||data?.error;
 if(issue||!res.ok||!data)throw new Error(explainApi(issue,res.status));
 return data;
}

function loadSavedKey(){byId('api-key').value='';showKeyHelp()}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
window.addEventListener('appinstalled',()=>{installEvent=null;byId('install').hidden=true});
function showPack(){
 const names=Object.keys(researchPack.stocks).filter(x=>!Object.hasOwn(stocks,x));
 byId('pack-offer').hidden=!names.length;
 byId('pack-tickers').textContent=names.join('  ·  ');
 byId('import-pack').textContent=names.length+'銘柄を追加';
}
function mergeResearch(items,replace=false){
 const selected=Object.entries(items).filter(([t])=>replace||!Object.hasOwn(stocks,t));
 if(!selected.length){showToast('対象銘柄はすべて登録済みです。');return}
 const [first]=selected[0];
 for(const [t,v] of selected)stocks[t]=structuredClone(v);
 currentSymbol=first;chartMode='rel';loadTrade();apiFeedback();switchTab('eval');renderAll();
 showToast(selected.length+'銘柄を反映しました。','success');
}
function confirmPack(data){
 const keys=Object.keys(data.stocks),existing=keys.filter(t=>Object.hasOwn(stocks,t));
 const qty=keys.length-existing.length;
 const prompt=existing.length?'同じ銘柄（'+existing.join('・')+'）の評価データも置き換えます。手動調整値は上書きされ、買値・株数・相場設定は残ります。':'登録済みの銘柄・買値・株数・相場設定は残ります。';
 openConfirmModal('新規 '+qty+'件 ・ 更新 '+existing.length+'件',prompt,()=>mergeResearch(data.stocks,true));
}
function researchDetails(s){
 const el=byId('research-info'),box=byId('research-body');
 box.replaceChildren();el.hidden=true;
 const original=researchPack.stocks[s.symbol];
 if(!original||(!s.asOf&&s.research?.asOf!==researchPack.asOf))return;
 const r=original.research;
 el.hidden=false;
 if(el.dataset.ticker!==s.symbol)el.open=false;
 el.dataset.ticker=s.symbol;
 const line=(name,value)=>{
  const p=document.createElement('p'),b=document.createElement('strong');
  b.textContent=name;p.append(b,document.createTextNode(value));box.append(p);
 };
 const num=x=>x.toLocaleString('en-US',{maximumFractionDigits:3});
 const usd=x=>x<0?'−$'+Math.abs(x).toFixed(2):'$'+x.toFixed(2);
 const pct=x=>(x>0?'+':'')+x.toFixed(2)+'%';
 const changed=['qEpsGrowth','qRevGrowth','aEpsGrowth','roe','hasCatalyst','volSurgePct','hasBuyback','return6m','instOwnPct','instIncreasing'].some(k=>s[k]!==original[k]);
 byId('research-title').textContent=s.asOf?'2026/12/24 調査時の決算と出典':r.period+' ｜ 決算と出典'+(changed?'（調整中）':'');
 line(r.reported+' 発表',r.note);
 line('四半期の前年同期比較','希薄化後EPS（GAAP） '+usd(r.epsPrior)+' → '+usd(r.eps)+'（'+pct(original.qEpsGrowth)+'）。売上高は '+num(r.revenuePriorUSDm)+' → '+num(r.revenueUSDm)+' 百万ドル（'+pct(original.qRevGrowth)+'）。');
 line('年間EPS · '+r.annualBasis,'FY'+(r.annualYear-3)+'〜FY'+r.annualYear+'　'+[...r.annualEPS].reverse().map(usd).join(' → ')+(r.epsGrowthTTM!==null?'。直近12カ月の前年比 '+pct(r.epsGrowthTTM)+'。':'。赤字のため年間EPS成長分の加点なし。'));
 line('成長材料',original.catalystNote);
 line('株価と出来高','12月24日は短縮取引。出来高 '+num(original.volume)+'株、直前50日平均 '+num(Math.round(r.avgVolume50))+'株。12月23日は同日までの直前50日平均比 '+pct(r.vol23Pct)+'。直近四半期の自社株買いは'+(original.hasBuyback?'実績あり。':'実績を確認できず、加点なし。'));
 line('機関投資家',original.instNote);
 line('計算条件','株価はAlpaca SIP。6月25日から12月24日の終値で比較し、配当は含めていません。指数はS&P 500。相場設定は手動です。'+(changed?' ここには調整前の調査値を表示しています。':''));
 const sources={ir:'決算発表',st:'株価・指標',fy:'年間EPS',inst:'13F推移',cf:'キャッシュフロー',bb:'自社株買い',charge:'前期損失',bars:'Alpaca',sp500:'S&P 500',sp500Last:'指数終値',calendar:'取引時間'};
 const links=document.createElement('div');links.className='research-links';
 for(const [k,href] of Object.entries({...r.sources,...researchPack.marketSources})){
   const a=document.createElement('a');a.textContent=sources[k];a.href=href;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
 }
 box.append(links);
 if(changed&&!s.asOf){
  const reset=document.createElement('button');reset.textContent='この銘柄の調整を戻す';
  reset.onclick=()=>openConfirmModal(s.symbol+' の調整を戻しますか？','買値と株数を維持し、調査時点の評価に戻します。',()=>mergeResearch({[s.symbol]:original},true));
  box.append(reset);
 }
}

function setupApp(){
 byId('import-pack').onclick=()=>mergeResearch(researchPack.stocks);
 Chart.defaults.animation=false;
 const status=()=>byId('connection').textContent=navigator.onLine?'':'オフライン · ';
 status();window.addEventListener('online',status);window.addEventListener('offline',status);
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>console.warn('オフライン起動は利用できません'));
 byId('install').onclick=async()=>{
  if(installEvent){const prompt=installEvent;installEvent=null;try{await prompt.prompt();return}catch{}}
  byId('howto').showModal();
 };
 byId('api-provider').addEventListener('change',loadSavedKey);
 
 byId('add-symbol').onclick=registerSymbol;
 for(const id of ['api-key','api-ticker'])byId(id).oninput=()=>apiFeedback();
 byId('restore').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  try{
   if(file.size>5000000)throw Error();
   const data=JSON.parse(await file.text());
   if(!data.stocks||typeof data.stocks!=='object'||Array.isArray(data.stocks))throw Error();
   const fresh={},trades={};
   for(const [symbol,s] of Object.entries(data.stocks)){
    if(!/^[A-Z0-9][A-Z0-9_., ^:-]{0,19}$/.test(symbol)||s.symbol!==symbol||!(s.price>0))throw Error();
    for(const [k,v] of Object.entries(INITIAL_STOCKS.AVGO)){
      if(typeof s[k]!==typeof v||typeof v==='number'&&!Number.isFinite(s[k]))throw Error();
    }
    if(!Array.isArray(s.dates)||!s.dates.every(d=>typeof d==='string')||!Array.isArray(s.prices)||!s.prices.length||s.dates.length!==s.prices.length||!s.prices.every(n=>Number.isFinite(n)&&n>0))throw Error();
    if(s.asOf&&(!['overrides','missing','fallback'].every(k=>Array.isArray(s[k])&&s[k].every(v=>typeof v==='string'))||typeof s.asOf!=='string'))throw Error();
    fresh[symbol]=s;
    const t=data.tradeInputs?.[symbol];
    if(t&&Number.isFinite(+t.pivot)&&+t.pivot>0)trades[symbol]={pivot:+t.pivot,hold:t.hold===true};
   }
   if(data.format==='CAN-SLIM.stocks.v1'&&data.mode==='merge')return confirmPack(data);
   const shares=Number(data.shares);
   openConfirmModal('保存データを復元しますか？',Object.keys(fresh).length+'銘柄を読み込み、現在の一覧と調整値を置き換えます。',()=>{
    stocks=fresh;tradeInputs=trades;pendingSymbols=pendingOnly(data.pendingSymbols);
    currentSymbol=Object.hasOwn(stocks,data.currentSymbol)?data.currentSymbol:Object.keys(stocks)[0]||'';
    marketRegime=['neutral','bull','bear'].includes(data.marketRegime)?data.marketRegime:'neutral';
    byId('market-regime-select').value=marketRegime;
    byId('calc-shares').value=Number.isSafeInteger(shares)&&shares>0?shares:10;
    loadTrade();switchTab('eval');renderAll();showToast('データを復元しました。','success');
   });
  }catch{showToast('ファイルの形式を確認してください。CAN-SLIMから書き出したJSONに対応しています。','error')}
 };
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeConfirmModal()});
}

    function saveAppState() {
      try {
        const payload = {version:2,
          stocks,
          currentSymbol,
          marketRegime,
          tradeInputs,pendingSymbols,
          shares: document.getElementById('calc-shares') ? document.getElementById('calc-shares').value : '10',
          savedAt: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(payload));recordHistory();
        const badge = document.getElementById('autosave-status');
        if (badge) {
          const t = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
          badge.innerHTML = `<i data-lucide="hard-drive" class="h-3 w-3"></i><span>自動保存済 (${t})</span>`;
          if (window.lucide) lucide.createIcons();
        }
      } catch (e) {
        byId('autosave-status').textContent='端末への保存に失敗';
        showToast('自動保存できません。比較一覧から書き出してください。','warn');
      }
    }

    function loadAppState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_STATE);
        if (raw) {
          const parsed = JSON.parse(raw);
          if(parsed?.stocks){stocks=parsed.stocks;currentSymbol=Object.keys(stocks)[0]||''}
          if (parsed && parsed.currentSymbol && stocks[parsed.currentSymbol]) {
            currentSymbol = parsed.currentSymbol;
          }
          if (parsed && ['bull', 'neutral', 'bear'].includes(parsed.marketRegime)) {
            marketRegime = parsed.marketRegime;
            document.getElementById('market-regime-select').value = marketRegime;
          }
          pendingSymbols=pendingOnly(parsed.pendingSymbols);
          if(parsed && parsed.tradeInputs) tradeInputs=parsed.tradeInputs;
          if (parsed && parsed.shares) {
            document.getElementById('calc-shares').value = parsed.shares;
          }
        }
      } catch (e) {}
    }

    let pendingConfirmAction = null;
    function openConfirmModal(title, body, onConfirm) {
      document.getElementById('confirm-title').textContent = title;
      document.getElementById('confirm-body').textContent = body;
      pendingConfirmAction = onConfirm;
      const modal = document.getElementById('confirm-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeConfirmModal() {
      const modal = document.getElementById('confirm-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      pendingConfirmAction = null;
    }

    function showToast(msg, type = 'info') {
      const toast = document.getElementById('toast');
      const iconEl = document.getElementById('toast-icon');
      const msgEl = document.getElementById('toast-msg');
      const colors = {
        info: 'text-sky-400',
        success: 'text-emerald-400',
        error: 'text-rose-400',
        warn: 'text-amber-400'
      };
      iconEl.className = 'mt-0.5 ' + (colors[type] || colors.info);
      iconEl.innerHTML = type === 'success' ? '●' : type === 'error' ? '✕' : '▲';
      msgEl.textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => toast.classList.add('hidden'), 4500);
    }

    // ==================== SCORING ENGINE ====================
    function evaluateStock(s, regime) {
      // C: Current Quarterly Earnings (>=18-20%, ideal 40%+) & Revenue (>=25%)
      let cEps = s.qEpsGrowth >= 40 ? 60 : s.qEpsGrowth >= 25 ? 52 : s.qEpsGrowth >= 18 ? 44 : s.qEpsGrowth >= 10 ? 28 : s.qEpsGrowth > 0 ? 15 : 0;
      let cRev = s.qRevGrowth >= 25 ? 40 : s.qRevGrowth >= 15 ? 28 : s.qRevGrowth >= 8 ? 16 : s.qRevGrowth > 0 ? 8 : 0;
      const scoreC = Math.min(100, cEps + cRev);

      // A: Annual Earnings Increases (>=25%) & ROE (>=17%, ideal 25%+)
      let aEps = s.aEpsGrowth >= 25 ? 60 : s.aEpsGrowth >= 15 ? 42 : s.aEpsGrowth >= 8 ? 24 : s.aEpsGrowth > 0 ? 10 : 0;
      let aRoe = s.roe >= 25 ? 40 : s.roe >= 17 ? 32 : s.roe >= 10 ? 18 : s.roe > 0 ? 8 : 0;
      const scoreA = Math.min(100, aEps + aRoe);

      // N: New Highs (distance from 52W High) + Catalyst
      const distHigh = s.high52w > 0 ? ((s.price - s.high52w) / s.high52w) * 100 : 0;
      const absDist = Math.abs(Math.min(0, distHigh));
      let nPrice = absDist <= 5 ? 70 : absDist <= 12 ? 56 : absDist <= 20 ? 38 : absDist <= 30 ? 20 : 8;
      let nCat = s.hasCatalyst ? 30 : 0;
      const scoreN = Math.min(100, nPrice + nCat);

      // S: Supply & Demand (Volume surge +40-50% at breakout + buyback)
      let sVol = s.volSurgePct >= 50 ? 70 : s.volSurgePct >= 40 ? 62 : s.volSurgePct >= 20 ? 48 : s.volSurgePct >= 0 ? 35 : 15;
      let sBuy = s.hasBuyback ? 30 : 10;
      const scoreS = Math.min(100, sVol + sBuy);

      // L: Leader or Laggard (6M relative performance vs S&P 500)
      const relVsSp = s.return6m - (s.spReturn??SP500_6M_RETURN);
      const scoreL = relVsSp >= 20 ? 95 : relVsSp >= 10 ? 82 : relVsSp >= 3 ? 70 : relVsSp >= -5 ? 50 : relVsSp >= -15 ? 30 : 15;

      // I: Institutional Sponsorship
      let iPct = (s.instOwnPct >= 30 && s.instOwnPct <= 85) ? 60 : (s.instOwnPct > 85 ? 48 : s.instOwnPct >= 15 ? 40 : 20);
      let iInc = s.instIncreasing ? 40 : 12;
      const scoreI = Math.min(100, iPct + iInc);

      // M: Market Direction
      const scoreM = regime === 'bull' ? 95 : regime === 'neutral' ? 55 : 15;

      const total = Math.round(
        scoreC * 0.20 +
        scoreA * 0.15 +
        scoreN * 0.15 +
        scoreS * 0.10 +
        scoreL * 0.15 +
        scoreI * 0.10 +
        scoreM * 0.15
      );

      let verdict = '見送り（基準未達）';
      let verdictClass = 'bg-rose-500/20 text-rose-300';
      let summary = '';

      if (regime === 'bear') {
        verdict = '弱気相場警戒（現金優先）';
        verdictClass = 'bg-rose-500/20 text-rose-300';
        summary = 'M（市場動向）が弱気相場のため、個別指標が良くても原則新規買いは控え、守りを優先すべき局面です。';
      } else if (total >= 78 && scoreC >= 70 && scoreL >= 70 && scoreN >= 65) {
        verdict = '有力候補（ブレイク監視）';
        verdictClass = 'bg-emerald-500/20 text-emerald-300';
        summary = '業績・相対強度・高値圏の位置取りがオニール基準に合致。ピボット突破時の出来高+40〜50%増を確認してエントリー検討。';
      } else if (total >= 60) {
        verdict = '要観察（ベース形成・条件待ち）';
        verdictClass = 'bg-amber-500/20 text-amber-300';
        summary = '強みはあるものの、一部項目（高値からの乖離、出来高、または市場環境）が未達。適切なベース形成や主導株への復帰を待つ局面です。';
      } else {
        summary = 'CAN-SLIMの主要基準（業績成長または株価の相対強度）が不足しています。より強い主導銘柄への資金集中を検討してください。';
      }

      if(s.missing?.length){
        const scores={C:scoreC,A:scoreA,N:scoreN,S:scoreS,L:scoreL,I:scoreI,M:scoreM};
        const needs={C:['qEpsGrowth','qRevGrowth'],A:['aEpsGrowth','roe'],N:['hasCatalyst','high52w'],S:['volSurgePct','hasBuyback'],L:['return6m','spReturn'],I:['instOwnPct','instIncreasing']};
        const weights={C:20,A:15,N:15,S:10,L:15,I:10,M:15};
        let w=0,sum=0,unknown=[];
        for(const [k,v] of Object.entries(scores)){
          if(needs[k]?.some(x=>s.missing.includes(x))){scores[k]='—';unknown.push(k)}
          else{sum+=v*weights[k];w+=weights[k]}
        }
        return {scores,total:w>=35?Math.round(sum/w):'—',partial:true,distHigh,relVsSp,verdict:'暫定評価 · '+(7-unknown.length)+'/7 要素',verdictClass:'bg-sky-500/20 text-sky-300',summary:unknown.join('・')+' は未確認。'+(w>=35?'確認済みの配点 '+w+' 点分を100点に換算しています。':'確認済みの配点が35点未満のため総合点を保留しています。')+' 下の評価項目で手動調整できます。'};
      }
      return {
        scores: { C: scoreC, A: scoreA, N: scoreN, S: scoreS, L: scoreL, I: scoreI, M: scoreM },
        total,
        distHigh,
        relVsSp,
        verdict,
        verdictClass,
        summary
      };
    }

    function gradeInfo(score) {
      if(score==='—')return {label:'未確認',sym:'—',text:'text-slate-400',bg:'bg-slate-800'};
      if (score >= 75) return { label: '合格', sym: '●', text: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/30' };
      if (score >= 45) return { label: '注意', sym: '▲', text: 'text-amber-400', bg: 'bg-amber-500/15 border-amber-500/30' };
      return { label: '未達', sym: '✕', text: 'text-rose-400', bg: 'bg-rose-500/15 border-rose-500/30' };
    }

    // ==================== RENDER FUNCTIONS ====================
    function renderTickerPills() {
      const container = document.getElementById('ticker-pills');
      container.innerHTML = '';
      Object.values(stocks).forEach(s => {
        const res = evaluateStock(s, marketRegime);
        const active = s.symbol === currentSymbol;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = active
          ? 'inline-flex items-center gap-2 rounded-xl border border-sky-400 bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-white shadow-sm'
          : 'inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white';
        const g = gradeInfo(res.total);
        btn.classList.toggle('partial',!!res.partial);btn.setAttribute('aria-pressed',String(active));
        btn.innerHTML = `<span>${safe(s.symbol)}</span><span class="${g.text} font-bold">${res.total}${res.partial&&res.total!=='—'?'＊':''}</span>`;
        btn.addEventListener('click', () => {
          currentSymbol = s.symbol;
          loadTrade();
          renderAll();
        });
        container.appendChild(btn);
      });
      renderPending();showPack();
    }

    function renderMarketBanner() {
      const banner = document.getElementById('market-banner');
      const text = document.getElementById('market-banner-text');
      const tag = document.getElementById('calc-regime-tag');
      if (marketRegime === 'bull') {
        banner.className = 'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm';
        text.textContent = '強気相場（上昇トレンド）— 標準ルール（損切り7〜8%・利食い20〜25%）を適用。';
        tag.className = 'rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300';
        tag.textContent = '強気モード (-7〜8%)';
      } else if (marketRegime === 'neutral') {
        banner.className = 'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm';
        text.textContent = '内蔵のS&P 500は7,430.93（6カ月 +1.00%）。相場設定は手動です。';
        tag.className = 'rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-300';
        tag.textContent = '警戒モード (-7〜8%)';
      } else {
        banner.className = 'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm';
        text.textContent = '弱気相場（下落トレンド）— 4銘柄中3銘柄が下落する局面。現金比率を高め、買う場合も損切り3%・利食い15%へ厳格化。';
        tag.className = 'rounded-md bg-rose-500/15 px-2 py-0.5 text-[11px] font-medium text-rose-300';
        tag.textContent = '弱気モード (-3%)';
      }
    }

    function renderSummaryAndRadar() {
      const s = stocks[currentSymbol];
      const res = evaluateStock(s, marketRegime);

      document.getElementById('stock-symbol').textContent = s.symbol;
      document.getElementById('stock-exchange').textContent = s.exchange || 'US';
      byId('stock-source-badge').textContent=s.sourceLabel;
      byId('source-note').textContent=s.exchange==='CSV'?'参考点 · 直近最大120行の高安・騰落率を使用。業績と機関保有は仮値です。':s.sourceLabel.startsWith('Alpha')?'参考点 · 最大60営業日の騰落率を使用。年間成長率は四半期の伸び率で代用しています。':s.sourceLabel.startsWith('Finnhub')?'参考点 · 機関保有や出来高などに仮値を含みます。':'';
      if(byId('source-note').textContent)byId('source-note').textContent+=' 比較指数は2026/12/24時点の固定値です。';
      researchDetails(s);
      document.getElementById('stock-name').textContent = s.name;
      document.getElementById('stock-price').textContent = '$' + s.price.toFixed(2);

      const distEl = document.getElementById('stock-high-dist');
      distEl.textContent = `52週高値比 ${res.distHigh.toFixed(1)}%`;
      distEl.className = 'text-xs font-medium ' + (res.distHigh >= -5 ? 'text-emerald-400' : res.distHigh >= -15 ? 'text-amber-400' : 'text-rose-400');

      document.getElementById('stat-52w').textContent = `$${s.high52w.toFixed(2)} / $${s.low52w.toFixed(2)}`;
      document.getElementById('stat-cap-pe').textContent = `${s.marketCapStr} / ${s.pe ? s.pe.toFixed(1) + 'x' : 'N/A'}`;

      const rsEl = document.getElementById('stat-rs');
      const sign6 = s.return6m >= 0 ? '+' : '';
      const signRel = res.relVsSp >= 0 ? '+' : '';
      rsEl.textContent = `${sign6}${s.return6m.toFixed(1)}% (${signRel}${res.relVsSp.toFixed(1)}%)`;
      rsEl.className = 'mt-1 text-xs font-semibold ' + (res.relVsSp >= 0 ? 'text-emerald-400' : 'text-rose-400');

      document.getElementById('stat-eps-roe').textContent = `$${s.epsTtm.toFixed(2)} / ${s.roe.toFixed(1)}%`;

      const circle = document.getElementById('verdict-circle');
      circle.textContent = res.total+(res.partial&&res.total!=='—'?'＊':'');
      if(s.asOf){
       const parts=[s.period?'Yahoo Finance 決算期末 '+s.period:'決算未取得'];
       if(s.fallback?.length)parts.push('一部に2026/12/24の調査値を使用');
       if(s.overrides?.length)parts.push('手動調整 '+s.overrides.length+' 項目を優先');
       if(s.missing.includes('high52w')){distEl.textContent='52週未満';byId('stat-52w').textContent='期間内 '+byId('stat-52w').textContent}
       if(s.missing.includes('spReturn'))rsEl.textContent=s.missing.includes('return6m')?'—':s.return6m.toFixed(1)+'%（比較なし）';
       byId('source-note').textContent=parts.join(' · ');
       if(s.sec==='https://finance.yahoo.com/quote/'+s.symbol.replace('.','-')+'/financials/'){
        const a=document.createElement('a');a.href=s.sec;a.target='_blank';a.rel='noopener noreferrer';a.textContent='　決算データ ↗';byId('source-note').append(a)
       }
       byId('stat-eps-roe').textContent=(s.epsTtm?'$'+s.epsTtm.toFixed(2):'—')+' / '+(s.missing.includes('roe')?'—':s.roe.toFixed(1)+'%');
      }
      if(byId('history').dataset.symbol!==s.symbol){byId('history').open=false;byId('history').dataset.symbol=s.symbol}
      const gTotal = gradeInfo(res.total);
      circle.className = `flex h-14 w-14 items-center justify-center rounded-2xl border-2 text-xl font-bold ${gTotal.bg} ${gTotal.text}`;

      const vBadge = document.getElementById('verdict-badge');
      vBadge.textContent = res.verdict;
      vBadge.className = `rounded-full px-2.5 py-0.5 text-xs font-bold ${res.verdictClass}`;
      document.getElementById('verdict-summary').textContent = res.summary;

      const mini = document.getElementById('mini-badges');
      mini.innerHTML = '';
      ['C', 'A', 'N', 'S', 'L', 'I', 'M'].forEach(k => {
        const sc = res.scores[k];
        const g = gradeInfo(sc);
        const div = document.createElement('div');
        div.className = `rounded-lg border px-1 py-1.5 text-center ${g.bg}`;
        div.innerHTML = `<div class="text-[11px] font-bold text-white">${k}</div><div class="text-[11px] font-bold ${g.text}">${sc}</div>`;
        mini.appendChild(div);
      });

      // Radar chart
      const ctx = document.getElementById('radar-chart').getContext('2d');
      const dataArr = ['C', 'A', 'N', 'S', 'L', 'I', 'M'].map(k => res.scores[k]==='—'?null:res.scores[k]);
      if (radarChartInstance) radarChartInstance.destroy();
      radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['C:四半期業績', 'A:年間成長', 'N:新高値/材料', 'S:需給/出来高', 'L:主導株度', 'I:機関保有', 'M:市場環境'],
          datasets: [
            {
              label: s.symbol,
              data: dataArr,
              backgroundColor: 'rgba(56, 189, 248, 0.22)',
              borderColor: '#38bdf8',
              borderWidth: 2,
              pointBackgroundColor: '#38bdf8',
              pointRadius: 3.5
            },
            {
              label: '合格目安 (75)',
              data: [75, 75, 75, 75, 75, 75, 75],
              backgroundColor: 'transparent',
              borderColor: 'rgba(148, 163, 184, 0.35)',
              borderDash: [4, 4],
              borderWidth: 1,
              pointRadius: 0
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              min: 0,
              max: 100,
              ticks: { stepSize: 25, display: false },
              grid: { color: 'rgba(51, 65, 85, 0.5)' },
              angleLines: { color: 'rgba(51, 65, 85, 0.5)' },
              pointLabels: { color: '#cbd5e1', font: { size: 11 } }
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }

    function renderPriceChart() {
      const s = stocks[currentSymbol];
      const ctx = document.getElementById('price-chart').getContext('2d');
      if (priceChartInstance) priceChartInstance.destroy();

      const labels=s.dates.map(d=>/^\d{4}-/.test(d)?d.slice(5):d);
      const compatible=!!s.benchmark||!s.asOf&&s.dates.length===SP500_DATES.length && s.dates.every((d,i)=>d===SP500_DATES[i]);
      byId('chart-mode-rel').disabled=!compatible;
      for(const m of ['rel','abs'])byId('chart-mode-'+m).setAttribute('aria-pressed',String(m===(compatible?chartMode:'abs')));
      let datasets = [];

      if (chartMode === 'rel' && compatible) {
        const baseStock = s.prices[0] || 1;
        const baseSp = (s.benchmark||SP500_PRICES)[0] || 1;
        document.getElementById('chart-subtitle').textContent = '過去6カ月の正規化リターン比較（開始日=100）';
        datasets = [
          {
            label: `${s.symbol} (相対推移)`,
            data: s.prices.map(p => +((p / baseStock) * 100).toFixed(2)),
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.12)',
            fill: true,
            tension: 0.25,
            borderWidth: 2.5,
            pointRadius: 2.5
          },
          {
            label: 'S&P 500 (.INX)',
            data: (s.benchmark||SP500_PRICES).map(p => +((p / baseSp) * 100).toFixed(2)),
            borderColor: '#94a3b8',
            borderDash: [5, 4],
            fill: false,
            tension: 0.25,
            borderWidth: 1.8,
            pointRadius: 0
          }
        ];
      } else {
        document.getElementById('chart-subtitle').textContent = `${s.symbol} 株価推移（USD）と52週高値ライン`;
        datasets = [
          {
            label: `${s.symbol} 株価 ($)`,
            data: s.prices,
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.12)',
            fill: true,
            tension: 0.25,
            borderWidth: 2.5,
            pointRadius: 2.5
          },
          {
            label: `52週高値 ($${s.high52w.toFixed(2)})`,
            data: s.prices.map(() => s.high52w),
            borderColor: 'rgba(52, 211, 153, 0.6)',
            borderDash: [4, 4],
            fill: false,
            borderWidth: 1.5,
            pointRadius: 0
          }
        ];
      }

      priceChartInstance = new Chart(ctx, {
        type: 'line',
        data: { labels, datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: {
              grid: { color: 'rgba(30, 41, 59, 0.6)' },
              ticks: { color: '#94a3b8', font: { size: 10 }, maxTicksLimit: 8 }
            },
            y: {
              grid: { color: 'rgba(30, 41, 59, 0.6)' },
              ticks: { color: '#94a3b8', font: { size: 10 } }
            }
          },
          plugins: {
            legend: { labels: { color: '#cbd5e1', font: { size: 11 }, boxWidth: 12 } }
          }
        }
      });
    }

    function renderCalculator() {
      const pivot = +byId('calc-pivot').value>0?+byId('calc-pivot').value:stocks[currentSymbol].price;
      const shares = Math.max(1, parseInt(document.getElementById('calc-shares').value, 10) || 1);
      const isBear = marketRegime === 'bear';
      const stopPct = isBear ? 0.03 : 0.08;
      const targetLowPct = isBear ? 0.15 : 0.20;
      const targetHighPct = isBear ? 0.15 : 0.25;

      const stopPrice = pivot * (1 - stopPct);
      const chasePrice = pivot * 1.05;
      const targetLow = pivot * (1 + targetLowPct);
      const targetHigh = pivot * (1 + targetHighPct);

      document.getElementById('calc-stop-label').textContent = isBear ? '自動損切りライン (-3% / 弱気相場)' : '自動損切りライン (-8% 上限)';
      document.getElementById('calc-stop-price').textContent = '$' + stopPrice.toFixed(2);
      document.getElementById('calc-stop-loss').textContent = `最大損失 -$${((pivot - stopPrice) * shares).toFixed(0)}`;

      document.getElementById('calc-chase-price').textContent = '$' + chasePrice.toFixed(2);

      document.getElementById('calc-target-label').textContent = isBear ? '利食い目標 (+15% / 弱気相場)' : '基本利食い目標 (+20%〜+25%)';
      document.getElementById('calc-target-price').textContent = isBear
        ? '$' + targetLow.toFixed(2)
        : `$${targetLow.toFixed(2)}〜$${targetHigh.toFixed(2)}`;
      document.getElementById('calc-target-gain').textContent = isBear
        ? `想定利益 +$${((targetLow - pivot) * shares).toFixed(0)}`
        : `想定利益 +$${((targetLow - pivot) * shares).toFixed(0)}〜+$${((targetHigh - pivot) * shares).toFixed(0)}`;

      const eightWeek = document.getElementById('calc-eight-week').checked;
      const msgEl = document.getElementById('eight-week-msg');
      if (eightWeek) {
        msgEl.className = 'mt-0.5 text-[11px] font-semibold text-amber-300';
        msgEl.textContent = '★ 8週間保有ルール発動：大化け主導株の可能性が高いため、20〜25%で早売りせず最低8週間は保有継続を検討。';
      } else {
        msgEl.className = 'mt-0.5 text-[11px] text-slate-400';
        msgEl.textContent = '該当する場合は「8週間保有ルール」が発動します。';
      }
    }

    function renderCanslimCards() {
      const s = stocks[currentSymbol];
      const res = evaluateStock(s, marketRegime);
      const container = document.getElementById('canslim-cards');
      container.innerHTML = '';

      const items = [
        {
          key: 'C',
          title: '当期四半期のEPS・売上',
          rule: '基準: EPS +18〜20%超 / 売上 +25%超',
          controls: `
            <div class="space-y-2.5 mt-3">
              <div>
                <div class="flex justify-between text-xs"><span class="text-slate-400">四半期EPS YoY</span><span class="font-bold text-white" id="val-qEps">${s.qEpsGrowth.toFixed(1)}%</span></div>
                <input type="range" min="-50" max="200" step="0.5" value="${Math.max(-50, Math.min(200, s.qEpsGrowth))}" data-field="qEpsGrowth" class="tune-range w-full mt-1" />
              </div>
              <div>
                <div class="flex justify-between text-xs"><span class="text-slate-400">四半期売上 YoY</span><span class="font-bold text-white" id="val-qRev">${s.qRevGrowth.toFixed(1)}%</span></div>
                <input type="range" min="-30" max="150" step="0.5" value="${Math.max(-30, Math.min(150, s.qRevGrowth))}" data-field="qRevGrowth" class="tune-range w-full mt-1" />
              </div>
            </div>`
        },
        {
          key: 'A',
          title: '年間EPS増加・ROE',
          rule: '基準: 年間EPS +25%超 / ROE 17%以上',
          controls: `
            <div class="space-y-2.5 mt-3">
              <div>
                <div class="flex justify-between text-xs"><span class="text-slate-400">${s.research?.annualBasis==='直近12カ月の前年比'?'EPS成長率（直近12カ月）':s.research?'年間EPS成長率（3年）':'年間EPS成長率 (3年平均等)'}</span><span class="font-bold text-white" id="val-aEps">${s.research?.annualBasis==='算出対象外'&&s.aEpsGrowth===0?'対象外':s.aEpsGrowth.toFixed(1)+'%'}</span></div>
                <input type="range" min="-30" max="220" step="0.5" value="${Math.max(-30, Math.min(220, s.aEpsGrowth))}" data-field="aEpsGrowth" class="tune-range w-full mt-1" />
              </div>
              <div>
                <div class="flex justify-between text-xs"><span class="text-slate-400">ROE (株主資本利益率)</span><span class="font-bold text-white" id="val-roe">${s.roe.toFixed(1)}%</span></div>
                <input type="range" min="0" max="160" step="0.5" value="${Math.max(0, Math.min(160, s.roe))}" data-field="roe" class="tune-range w-full mt-1" />
              </div>
            </div>`
        },
        {
          key: 'N',
          title: '新製品・新経営陣・新高値',
          rule: '基準: 適切なベースから新高値圏 (-5〜15%以内)',
          controls: `
            <div class="space-y-2.5 mt-3">
              <div class="flex justify-between text-xs"><span class="text-slate-400">52週高値からの距離</span><span class="font-bold text-white">${res.distHigh.toFixed(1)}%</span></div>
              <p class="text-[11px] text-slate-400 leading-snug">${safe(s.catalystNote) || '新製品・業界変化などの材料'}</p>
              <label class="flex cursor-pointer items-center gap-2 text-xs text-slate-200">
                <input type="checkbox" data-field="hasCatalyst" class="tune-check h-4 w-4 rounded" ${s.hasCatalyst ? 'checked' : ''} />
                <span>強力な新製品・新サービス・業界変化あり</span>
              </label>
            </div>`
        },
        {
          key: 'S',
          title: '株式の需要と供給',
          rule: '基準: 突破時の出来高 +40〜50%増 / 自社株買い',
          controls: `
            <div class="space-y-2.5 mt-3">
              <div>
                <div class="flex justify-between text-xs"><span class="text-slate-400">直近/突破時 出来高増減率</span><span class="font-bold text-white" id="val-vol">${s.volSurgePct >= 0 ? '+' : ''}${s.volSurgePct}%</span></div>
                <input type="range" min="-50" max="150" step="1" value="${s.volSurgePct}" data-field="volSurgePct" class="tune-range w-full mt-1" />
              </div>
              <label class="flex cursor-pointer items-center gap-2 text-xs text-slate-200">
                <input type="checkbox" data-field="hasBuyback" class="tune-check h-4 w-4 rounded" ${s.hasBuyback ? 'checked' : ''} />
                <span>自社株買い・経営陣による自社株保有あり</span>
              </label>
            </div>`
        },
        {
          key: 'L',
          title: '主導銘柄か、停滞銘柄か',
          rule: '基準: 市場平均(S&P 500)を大きくアウトパフォーム',
          controls: `
            <div class="space-y-2.5 mt-3">
              <div>
                <div class="flex justify-between text-xs"><span class="text-slate-400">6カ月騰落率 (対S&amp;P: ${s.missing?.includes('spReturn')?'—':(res.relVsSp>=0?'+':'')+res.relVsSp.toFixed(1)+'%'})</span><span class="font-bold text-white" id="val-ret6">${s.return6m >= 0 ? '+' : ''}${s.return6m.toFixed(1)}%</span></div>
                <input type="range" min="-50" max="100" step="0.5" value="${Math.max(-50, Math.min(100, s.return6m))}" data-field="return6m" class="tune-range w-full mt-1" />
              </div>
              <p class="text-[11px] text-slate-400">※IBDのRS指数(80-90+)の代替として6カ月対S&amp;P500超過リターンで評価</p>
            </div>`
        },
        {
          key: 'I',
          title: '機関投資家による保有',
          rule: '基準: 優秀なファンドの保有 & 直近四半期で増加',
          controls: `
            <div class="space-y-2.5 mt-3">
              <div>
                <div class="flex justify-between text-xs"><span class="text-slate-400">機関投資家保有比率</span><span class="font-bold text-white" id="val-inst">${s.instOwnPct.toFixed(1)}%</span></div>
                <input type="range" min="0" max="100" step="0.5" value="${s.instOwnPct}" data-field="instOwnPct" class="tune-range w-full mt-1" />
              </div>
              <label class="flex cursor-pointer items-center gap-2 text-xs text-slate-200">
                <input type="checkbox" data-field="instIncreasing" class="tune-check h-4 w-4 rounded" ${s.instIncreasing ? 'checked' : ''} />
                <span>直近四半期で機関保有が増加傾向</span>
              </label>
              <p class="text-[11px] text-slate-400">${safe(s.instNote) || ''}</p>
            </div>`
        }
      ];

      items.forEach(item => {
        const sc = res.scores[item.key];
        const g = gradeInfo(sc);
        const card = document.createElement('div');
        card.className = 'rounded-xl border border-slate-800 bg-slate-900/75 p-4 flex flex-col justify-between';
        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-sm font-bold text-sky-300">${item.key}</span>
                <h3 class="text-sm font-bold text-white">${item.title}</h3>
              </div>
              <span class="rounded-md border px-2 py-0.5 text-xs font-bold ${g.bg} ${g.text}">${sc}点 (${g.label})</span>
            </div>
            <p class="mt-1.5 text-[11px] text-slate-400">${item.rule}</p>
            ${item.controls}
          </div>
        `;
        container.appendChild(card);
      });

      if(s.asOf){
       for(const el of container.querySelectorAll('[data-field]')){
        const key=el.dataset.field;
        const missing=s.missing.includes(key);
        const tag=missing?'未確認':s.overrides.includes(key)?'手動':s.fallback.includes(key)?'12/24 調査':'';
        if(!tag)continue;
        if(el.type==='checkbox'){
         el.indeterminate=missing;
         const span=el.nextElementSibling;span.textContent+='（'+tag+'）'
        }else{
         const label=el.previousElementSibling.lastElementChild;
         label.textContent=missing?'未確認':label.textContent+' · '+tag;
        }
       }
      }
      if(s.research||s.asOf){
       container.querySelectorAll('.tune-range').forEach(el=>{
        const v=s[el.dataset.field];el.min=Math.min(+el.min,Math.floor(v));el.max=Math.max(+el.max,Math.ceil(v));el.step='any';el.value=v;
       });
      }
      // Bind interactive tuning listeners
      container.querySelectorAll('.tune-range').forEach(el => {
        el.addEventListener('input', e => {
          const field = e.target.dataset.field;tune(stocks[currentSymbol],field);
          stocks[currentSymbol][field] = parseFloat(e.target.value);
          renderTickerPills();
          renderSummaryAndRadar();
          renderWatchlist();
          // Update inline labels without destroying slider focus
          const sNow = stocks[currentSymbol];
          const resNow = evaluateStock(sNow, marketRegime);
          const mapVal = {
            qEpsGrowth: ['val-qEps', sNow.qEpsGrowth.toFixed(1) + '%'],
            qRevGrowth: ['val-qRev', sNow.qRevGrowth.toFixed(1) + '%'],
            aEpsGrowth: ['val-aEps', sNow.research?.annualBasis==='算出対象外'&&sNow.aEpsGrowth===0?'対象外':sNow.aEpsGrowth.toFixed(1)+'%'],
            roe: ['val-roe', sNow.roe.toFixed(1) + '%'],
            volSurgePct: ['val-vol', (sNow.volSurgePct >= 0 ? '+' : '') + sNow.volSurgePct + '%'],
            return6m: ['val-ret6', (sNow.return6m >= 0 ? '+' : '') + sNow.return6m.toFixed(1) + '%'],
            instOwnPct: ['val-inst', sNow.instOwnPct.toFixed(1) + '%']
          };
          if (mapVal[field]) {
            const lbl = document.getElementById(mapVal[field][0]);
            if (lbl) lbl.textContent = mapVal[field][1];
          }
          // Update card badge
          const cardEl = e.target.closest('.rounded-xl');
          const keyLetter = cardEl.querySelector('.text-sky-300').textContent;
          const badge = cardEl.querySelector('.rounded-md.border');
          const sc = resNow.scores[keyLetter];
          const g = gradeInfo(sc);
          badge.className = `rounded-md border px-2 py-0.5 text-xs font-bold ${g.bg} ${g.text}`;
          badge.textContent = `${sc}点 (${g.label})`;
          saveAppState();
        });
      });

      container.querySelectorAll('.tune-check').forEach(el => {
        el.addEventListener('change', e => {
          const field = e.target.dataset.field;tune(stocks[currentSymbol],field);
          stocks[currentSymbol][field] = e.target.checked;
          renderAll();
        });
      });
    }

    function renderWatchlist() {
      const tbody = document.getElementById('watchlist-tbody');
      tbody.innerHTML = '';
      const sorted = Object.values(stocks)
        .map(s => ({ stock: s, res: evaluateStock(s, marketRegime) }))
        .sort((a,b)=>Number(!!a.res.partial)-Number(!!b.res.partial)||(+b.res.total||0)-(+a.res.total||0));

      sorted.forEach(({ stock: s, res }) => {
        const tr = document.createElement('tr');
        tr.className = 'cursor-pointer transition hover:bg-slate-800/50';
        const gTotal = gradeInfo(res.total);
        const stopPrice = s.price * (marketRegime === 'bear' ? 0.97 : 0.92);

        const cells = ['C', 'A', 'N', 'S', 'L', 'I', 'M'].map(k => {
          const g = gradeInfo(res.scores[k]);
          return `<td class="px-1.5 py-3 text-center"><span class="font-bold ${g.text}" title="${k}: ${res.scores[k]}点">${g.sym}</span></td>`;
        }).join('');

        tr.innerHTML = `
          <td class="py-3 pr-3">
            <div class="font-bold text-white">${safe(s.symbol)}</div>
            <div class="text-[11px] text-slate-400 truncate max-w-[140px]">${safe(s.name)}</div>
          </td>
          <td class="px-2 py-3 text-right font-semibold text-white">$${s.price.toFixed(2)}</td>
          <td class="px-2 py-3 text-right ${res.distHigh >= -5 ? 'text-emerald-400' : res.distHigh >= -15 ? 'text-amber-400' : 'text-rose-400'}">${res.distHigh.toFixed(1)}%</td>
          <td class="px-2 py-3 text-center"><span class="inline-block rounded-lg border px-2 py-0.5 text-xs font-bold ${gTotal.bg} ${gTotal.text}">${res.total}${res.partial&&res.total!=='—'?'＊':''}</span></td>
          ${cells}
          <td class="pl-3 py-3 text-right font-medium text-rose-300">$${stopPrice.toFixed(2)}</td>
        `;
        tr.addEventListener('click', () => {
          currentSymbol = s.symbol;
          loadTrade();
          switchTab('eval');
          renderAll();
        });
        const del=document.createElement('button');del.type='button';del.className='del-row';del.textContent='削除';del.setAttribute('aria-label',s.symbol+'を削除');
        del.onclick=e=>{e.stopPropagation();removeStock(s.symbol)};del.onkeydown=e=>e.stopPropagation();tr.cells[0].append(del);
        tr.tabIndex=0;
        tr.addEventListener('keydown', e=>{if(e.key==='Enter')tr.click()});
        Array.from(tr.cells).forEach((cell,i)=>cell.dataset.caption=['','','高値比','総合','C','A','N','S','L','I','M',marketRegime==='bear'?'損切り −3%':'損切り −8%'][i]);
        tbody.appendChild(tr);
      });
    }

    function renderAll() {
      if(!stocks[currentSymbol])currentSymbol=Object.keys(stocks)[0]||'';
      byId('view-eval').classList.toggle('empty',!currentSymbol);
      renderTickerPills();
      if(!currentSymbol){byId('fetch-panel').classList.remove('hidden');renderWatchlist();saveAppState();return}
      renderMarketBanner();
      renderSummaryAndRadar();
      renderPriceChart();
      renderCalculator();
      renderCanslimCards();
      renderWatchlist();
      byId('btn-reset-stock').hidden=!INITIAL_STOCKS[currentSymbol]&&!stocks[currentSymbol].asOf;byId('btn-reset-stock').querySelector('span').textContent=stocks[currentSymbol].asOf?'手動調整を解除':'初期値に戻す';
      const delBtn = document.getElementById('btn-delete-stock');
      if (delBtn) {
        delBtn.classList.remove('hidden');
      }
      saveAppState();
    }

    // ==================== LIVE PUBLIC API FETCHING ====================
    async function fetchLiveStock() {
      const provider = document.getElementById('api-provider').value;
      const ticker = document.getElementById('api-ticker').value.trim().toUpperCase();
      const apiKey = document.getElementById('api-key').value.trim();

      if(!validSymbol(ticker))return apiFeedback('有効なティッカーを入力してください。例：MSFT');
      if(!apiKey||/^demo$/i.test(apiKey)){
        apiFeedback((apiKey?'デモ用キーでは '+ticker+' を評価できません。':'')+'ご自身のAPIキーを入力するか、「追加して評価」を選んでください。');
        byId('api-feedback').scrollIntoView({block:'center'});return;
      }
      if(!navigator.onLine)return apiFeedback('API取得にはネット接続が必要です。');
      apiFeedback();
      const fields=['api-provider','api-ticker','api-key','add-symbol'];
      fields.forEach(id=>byId(id).disabled=true);
      const btn = document.getElementById('btn-run-fetch');
      const btnLabel = document.getElementById('fetch-btn-label');
      btn.disabled = true;
      btnLabel.textContent = '取得中...';

      try {
        if (provider === 'alphavantage') {
          const [ov, ts] = await Promise.all([
            apiGet(`https://www.alphavantage.co/query?function=OVERVIEW&symbol=${encodeURIComponent(ticker)}&apikey=${encodeURIComponent(apiKey)}`),
            apiGet(`https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${encodeURIComponent(ticker)}&apikey=${encodeURIComponent(apiKey)}`)
          ]);
          if (ov.Symbol?.toUpperCase()!==ticker || !ts['Time Series (Daily)'] || !Object.keys(ts['Time Series (Daily)']).length) {
            throw new Error('銘柄データが見つかりません。ティッカーまたはAPIキーを確認してください。');
          }

          const seriesObj = ts['Time Series (Daily)'] || {};
          const rawDates = Object.keys(seriesObj).sort(); // oldest -> newest
          const sliceDates = rawDates.slice(-60);
          const prices = sliceDates.map(d => parseFloat(seriesObj[d]['4. close']));
          if(prices.length<2||prices.some(n=>!Number.isFinite(n)||n<=0))throw new Error(explainApi());
          const vols = sliceDates.map(d => parseFloat(seriesObj[d]['5. volume'])||0);
          const lastPrice = prices.length ? prices[prices.length - 1] : parseFloat(ov['50DayMovingAverage']) || 0;
          const firstPrice = prices.length ? prices[0] : lastPrice;
          const avgVol = vols.length > 1 ? vols.slice(0, -1).reduce((a, b) => a + b, 0) / (vols.length - 1) : 1;
          const lastVol = vols.length ? vols[vols.length - 1] : avgVol;
          const volSurgePct = Math.round(((lastVol - avgVol) / (avgVol || 1)) * 100);
          const high52w = parseFloat(ov['52WeekHigh']) || Math.max(...prices, lastPrice);
          const low52w = parseFloat(ov['52WeekLow']) || Math.min(...prices, lastPrice);
          const mcap = parseFloat(ov.MarketCapitalization) || 0;
          const mcapStr = mcap >= 1e12 ? `$${(mcap / 1e12).toFixed(2)}T` : mcap >= 1e9 ? `$${(mcap / 1e9).toFixed(1)}B` : 'N/A';

          stocks[ticker] = {
            symbol: ticker,
            name: ov.Name || ticker,
            exchange: ov.Exchange || 'US',
            sourceLabel: 'Alpha Vantage ライブ取得',
            price: lastPrice,
            high52w,
            low52w,
            marketCapStr: mcapStr,
            pe: parseFloat(ov.PERatio) || 0,
            epsTtm: parseFloat(ov.EPS) || 0,
            volume: lastVol,
            qEpsGrowth: (parseFloat(ov.QuarterlyEarningsGrowthYOY) || 0) * 100,
            qRevGrowth: (parseFloat(ov.QuarterlyRevenueGrowthYOY) || 0) * 100,
            aEpsGrowth: (parseFloat(ov.QuarterlyEarningsGrowthYOY) || 0) * 100,
            roe: (parseFloat(ov.ReturnOnEquityTTM) || 0) * 100,
            hasCatalyst: true,
            catalystNote: ov.Sector ? `${ov.Sector} / ${ov.Industry}` : 'ライブ取得銘柄',
            volSurgePct: Math.max(-50, Math.min(150, volSurgePct)),
            hasBuyback: false,
            return6m: firstPrice > 0 ? ((lastPrice - firstPrice) / firstPrice) * 100 : 0,
            instOwnPct: (parseFloat(ov.PercentInstitutions) || 0.6) * 100,
            instIncreasing: false,
            instNote: 'Alpha Vantage OVERVIEWより取得（増減は手動調整可）',
            dates: sliceDates.length ? sliceDates : [new Date().toISOString().slice(0, 10)],
            prices: prices.length ? prices : [lastPrice]
          };
        } else {
          // Finnhub
          const [q, mData, p] = await Promise.all([
            apiGet(`https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(ticker)}&token=${encodeURIComponent(apiKey)}`),
            apiGet(`https://finnhub.io/api/v1/stock/metric?symbol=${encodeURIComponent(ticker)}&metric=all&token=${encodeURIComponent(apiKey)}`),
            apiGet(`https://finnhub.io/api/v1/stock/profile2?symbol=${encodeURIComponent(ticker)}&token=${encodeURIComponent(apiKey)}`)
          ]);
          if(!Number.isFinite(q.c)||q.c<=0||!mData.metric||!Object.keys(mData.metric).length)throw new Error(explainApi());
          const m=mData.metric;
          const mcap = (p.marketCapitalization || 0) * 1e6;
          const mcapStr = mcap >= 1e12 ? `$${(mcap / 1e12).toFixed(2)}T` : mcap >= 1e9 ? `$${(mcap / 1e9).toFixed(1)}B` : 'N/A';

          stocks[ticker] = {
            symbol: ticker,
            name: p.name || ticker,
            exchange: p.exchange ? p.exchange.split(' ')[0] : 'US',
            sourceLabel: 'Finnhub ライブ取得',
            price: q.c,
            high52w: m['52WeekHigh'] || q.h || q.c,
            low52w: m['52WeekLow'] || q.l || q.c,
            marketCapStr: mcapStr,
            pe: m.peBasicExclExtraTTM || 0,
            epsTtm: m.epsBasicExclExtraItemsTTM || 0,
            volume: 0,
            qEpsGrowth: m.epsGrowthQuarterlyYoy || 0,
            qRevGrowth: m.revenueGrowthQuarterlyYoy || 0,
            aEpsGrowth: m.epsGrowth3Y || m.epsGrowthTTMYoy || 0,
            roe: m.roeTTM || 0,
            hasCatalyst: true,
            catalystNote: p.finnhubIndustry || 'Finnhubよりライブ取得',
            volSurgePct: 0,
            hasBuyback: false,
            return6m: m['26WeekPriceReturnDaily'] || 0,
            instOwnPct: 65,
            instIncreasing: false,
            instNote: 'Finnhub基本指標より取得（機関保有比率は手動調整可）',
            dates: ['前日終値', '安値', '高値', '現在値'],
            prices: [q.pc || q.c, q.l || q.c, q.h || q.c, q.c]
          };
        }

        byId('api-key').value='';
        apiFeedback(ticker+' のデータを取得しました。',false);
        currentSymbol = ticker;

        loadTrade();
        renderAll();
        showToast(`${ticker} の公開データを取得し、CAN-SLIM評価を更新しました。`, 'success');
      } catch (err) {
        const msg=err.name==='TimeoutError'?'応答がありません。時間をおいてお試しください。':err.name==='TypeError'?'通信できません。接続状況とデータ提供元を確認してください。':/[ぁ-鿿]/.test(err.message)?err.message:explainApi();
        apiFeedback(msg);
        if(!byId('fetch-panel').classList.contains('hidden')&&!byId('view-eval').classList.contains('hidden'))byId('api-feedback').scrollIntoView({block:'center'});
        else showToast(msg,'error');
      } finally {
        fields.forEach(id=>byId(id).disabled=false);
        btn.disabled = false;
        btnLabel.textContent = '取得して評価';
      }
    }

    // ==================== CSV IMPORT (Yahoo Finance format etc.) ====================
    function handleCsvUpload(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const lines = ev.target.result.trim().split(/\r?\n/);
          if (lines.length < 3) throw new Error('CSVの行数が不足しています。');
          const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
          const idxDate = headers.findIndex(h => h==='time'||h.includes('date') || h.includes('日付'));
          const idxClose = headers.findIndex(h => h === 'close' || h.includes('adj close') || h.includes('終値'));
          const idxVol = headers.findIndex(h => h.includes('vol') || h.includes('出来高'));
          if (idxDate === -1 || idxClose === -1) {
            throw new Error('Date(日付) と Close(終値) 列が見つかりません。');
          }

          const rows = [];
          for (let i = 1; i < lines.length; i++) {
            const cols = lines[i].split(',');
            const price = parseFloat(cols[idxClose]);
            if (!isNaN(price) && price > 0) {
              rows.push({
                date: cols[idxDate].trim(),
                price,
                vol: idxVol !== -1 ? (parseFloat(cols[idxVol]) || 0) : 0
              });
            }
          }
          if (rows.length < 2) throw new Error('有効な価格データがありません。');

          if(rows.every(r=>/^\d{4}-\d{2}-\d{2}/.test(r.date)))rows.sort((a,b)=>a.date.localeCompare(b.date));
          const recent = rows.slice(-120);
          const prices = recent.map(r => r.price);
          const dates = recent.map(r => r.date);
          const last = recent[recent.length - 1];
          const first = recent[0];
          const high52w = Math.max(...prices);
          const low52w = Math.min(...prices);
          const avgVol = recent.slice(0, -1).reduce((a, b) => a + b.vol, 0) / Math.max(1, recent.length - 1);
          const volSurgePct = avgVol > 0 ? Math.round(((last.vol - avgVol) / avgVol) * 100) : 0;

          const sym = file.name.replace(/\.csv$/i,'').toUpperCase().split(',')[0].replace(/^(BATS|NASDAQ|NYSE)_/,'').replace(/[^A-Z0-9.-]/g,'').slice(0,12) || 'CSV';
          stocks[sym] = {
            symbol: sym,
            name: `${sym} (CSVインポート)`,
            exchange: 'CSV',
            sourceLabel: 'CSVデータ読込',
            price: last.price,
            high52w,
            low52w,
            marketCapStr: 'CSV',
            pe: 0,
            epsTtm: 0,
            volume: last.vol,
            qEpsGrowth: 25,
            qRevGrowth: 25,
            aEpsGrowth: 25,
            roe: 20,
            hasCatalyst: true,
            catalystNote: 'CSVから株価・期間高値・出来高比を自動計算（業績欄はスライダーで調整可）',
            volSurgePct: Math.max(-50, Math.min(150, volSurgePct)),
            hasBuyback: false,
            return6m: ((last.price - first.price) / first.price) * 100,
            instOwnPct: 60,
            instIncreasing: false,
            instNote: 'CSVには機関保有データがないため手動調整してください',
            dates,
            prices
          };
          apiFeedback();
          currentSymbol = sym;
  
          loadTrade();
          renderAll();
          showToast(`CSV「${file.name}」から ${recent.length} 日分の株価を読み込みました。`, 'success');
        } catch (err) {
          showToast('CSV読込エラー: ' + err.message, 'error');
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsText(file);
    }

    // ==================== NAVIGATION & EVENTS ====================
    function switchTab(tabName) {
      window.scrollTo(0,0);
      ['eval', 'list', 'rules'].forEach(t => {
        document.getElementById('view-' + t).classList.toggle('hidden', t !== tabName);
        const btn = document.getElementById('tab-btn-' + t);
        btn.setAttribute('aria-selected',String(t===tabName));
        if (t === tabName) {
          btn.className = 'tab-btn rounded-lg bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-300 transition sm:text-sm';
        } else {
          btn.className = 'tab-btn rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:text-slate-200 sm:text-sm';
        }
      });
    }

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('btn-toggle-fetch').addEventListener('click', () => {
      document.getElementById('fetch-panel').classList.toggle('hidden');
    });

    document.getElementById('btn-run-fetch').addEventListener('click', fetchLiveStock);
    document.getElementById('csv-upload').addEventListener('change', handleCsvUpload);

    document.getElementById('market-regime-select').addEventListener('change', e => {
      marketRegime = e.target.value;
      renderAll();
    });

    document.getElementById('chart-mode-rel').addEventListener('click', () => {
      chartMode = 'rel';
      document.getElementById('chart-mode-rel').className = 'rounded-md bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-300';
      document.getElementById('chart-mode-abs').className = 'rounded-md px-2.5 py-1 text-xs font-medium text-slate-400 hover:text-white';
      renderPriceChart();
    });

    document.getElementById('chart-mode-abs').addEventListener('click', () => {
      chartMode = 'abs';
      document.getElementById('chart-mode-abs').className = 'rounded-md bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-300';
      document.getElementById('chart-mode-rel').className = 'rounded-md px-2.5 py-1 text-xs font-medium text-slate-400 hover:text-white';
      renderPriceChart();
    });

    byId('calc-pivot').addEventListener('input', storeTrade);
    document.getElementById('calc-shares').addEventListener('input', () => {
      renderCalculator();
      saveAppState();
    });
    byId('calc-eight-week').addEventListener('change', storeTrade);

    document.getElementById('btn-reset-stock').addEventListener('click', () => {
      if(stocks[currentSymbol]?.asOf){
        const t=currentSymbol,s=stocks[t],prev=s.overrides;s.overrides=[];
        updateOne(t,false).then(ok=>{if(!ok){s.overrides=prev;showToast('更新できなかったため調整値を保持しました。','warn')}else showToast('自動取得値を反映しました。')});return
      }
      if (INITIAL_STOCKS[currentSymbol]) {
        delete tradeInputs[currentSymbol];
        stocks[currentSymbol] = JSON.parse(JSON.stringify(INITIAL_STOCKS[currentSymbol]));
        loadTrade();
        renderAll();
        showToast(`${currentSymbol} を初期の公開データに戻しました。`, 'info');
      } else {
        showToast('ライブ取得・CSV銘柄のため初期プリセットはありません。', 'warn');
      }
    });

    byId('btn-delete-stock').onclick=()=>removeStock(currentSymbol);
    document.getElementById('btn-export-json').addEventListener('click', () => {
      try {
        const blob = new Blob([JSON.stringify({version:2, stocks, currentSymbol, marketRegime, tradeInputs, pendingSymbols, shares:byId('calc-shares').value, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `canslim_watchlist_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('保存データをJSONファイルとして書き出しました。', 'success');
      } catch (e) {
        showToast('書き出しに失敗しました。', 'error');
      }
    });

    document.getElementById('btn-clear-storage').addEventListener('click', () => {
      openConfirmModal(
        '保存データを初期化しますか？',
        'この端末の一覧と調整値をすべてリセットし、初期プリセット4銘柄に戻します。',
        () => {
          try { localStorage.removeItem(STORAGE_KEY_STATE); } catch (e) {}
          stocks = JSON.parse(JSON.stringify(INITIAL_STOCKS));
          tradeInputs={};pendingSymbols=[];apiFeedback();byId('calc-shares').value='10';
          currentSymbol = 'AVGO';
          marketRegime = 'neutral';
          document.getElementById('market-regime-select').value = 'neutral';
          loadTrade();
          renderAll();
          showToast('保存データを初期化しました。', 'info');
        }
      );
    });

    document.getElementById('confirm-cancel').addEventListener('click', closeConfirmModal);
    document.getElementById('confirm-ok').addEventListener('click', () => {
      const fn = pendingConfirmAction;
      closeConfirmModal();
      if (fn) fn();
    });

    // Init
    window.addEventListener('DOMContentLoaded', () => {
      setupApp();
      loadSavedKey();
      loadAppState();setupDevice();
      loadTrade();
      renderAll();pull();
      if (window.lucide) lucide.createIcons();
    });
  