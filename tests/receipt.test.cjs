// 実行: node tests/receipt.test.cjs
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const setup = "let saved=null;const localStorage={getItem:()=>saved,setItem:(k,v)=>{saved=v}};const elems={};const document={getElementById:id=>elems[id]??=({innerHTML:'',textContent:'',value:''})};const window={scrollY:0,scrollTo(){}};const navigator={};const location={protocol:'https:'};const alert=()=>{};const confirm=()=>true;";
const body = `
const assert=(cond,msg)=>{if(!cond)throw Error(msg);checks.push(msg)};
const checks=[];
const sample=\`有料レジ袋LL 5 ○
無洗米 徳島県産こしひ 1,380※
牧場の大地 178※
鮮たま 278※
有機抹茶入り 緑茶 138※
BP もめんとうふ 108※
おかめ仕立て納豆 118※
日本ハム シャウエッセン 398※↓
一般割引 10% -40
BP はちみつ風味梅干 278※
ブナシメジ200g 128※
わかやグループ212 218※
超熟 198※
国産若どりささみ 580※ A
まとめ値引 -90
国産豚肉小間切れ 580※ A
まとめ値引 -90
小計 ¥4,365
合計 ¥4,713\`;
const r=parseReceipt(sample);
assert(r.rows.length===14,'見本レシート14明細');
assert(r.sum===4365&&r.tax===348&&r.total===4713,'見本レシート金額照合');
assert(r.ok===true,'見本レシート照合一致');
assert(r.rows[0].rate===10&&r.rows[1].rate===8,'税率記号の判定');
assert(r.rows.find(x=>x.name.includes('シャウエッセン')).price===358,'割引を直前明細へ反映');
const generic=parseReceipt('スーパー 2026年12月25日\\n牛乳 198※\\nレジ袋 5○\\n小計 203\\n合計 218\\nお預り 1000\\nお釣り 782');
assert(generic.rows.length===2&&generic.ok===true,'レジ袋から始まらないレシート');
draft=newDraft();draft.store='マルナカ';receiptRaw=sample;document.getElementById('receipt-raw').value=sample;applyReceipt();
assert(draft.tax==='out'&&draft.items.length===14,'明細を入力欄へ反映');
assert(draft.items.some(x=>x.n==='キャベツ'&&x.g==='キャベツ'),'店舗固有コードを一般名称へ振り分け');
assert(total(draft)===4713,'反映後の税込合計がレシートと一致');

assert(draft.items.find(x=>x.g==='しめじ').n==='しめじ','商品名を一般名称へ自動振り分け');
assert(draft.items.find(x=>x.g==='しめじ').q==='200'&&draft.items.find(x=>x.g==='しめじ').u==='g','商品名から重量を抽出');
assert(draft.items.find(x=>x.g==='ウインナー').n==='ウインナー','ブランド名を一般名称へ振り分け');
const weighed=parseReceipt('国産豚肉小間切れ 552※\\n317g\\n小計 552\\n合計 596');
assert(weighed.rows[0].q==='317'&&weighed.rows[0].u==='g','重量だけの行を直前明細へ付与');
draft=newDraft();draft.store='マルナカ';receiptRaw='国産豚肉小間切れ 552※\\n317g\\n小計 552\\n合計 596';document.getElementById('receipt-raw').value=receiptRaw;applyReceipt();
assert(draft.items[0].n==='豚こま'&&draft.items[0].p==='552'&&draft.items[0].q==='317'&&draft.items[0].u==='g'&&draft.items[0].r===8,'豚こま552円317gの形へ自動振り分け');
for(const [name,g] of [['日清カップヌード','カップ麺'],['トマトケチャッ','ソース'],['マヨネー','ソース'],['シャウエッセ','ウインナー'],['ブルガリアヨーグル','ヨーグルト'],['サラダチキ','サラダチキン'],['ｼｬｳｴｯｾﾝ','ウインナー'],['シャウエツセン','ウインナー'],['セブンプレミアム牛乳','牛乳'],['冷凍餃','冷凍餃子'],['ウェットティッシ','ウェットティッシュ']])assert(classify(name).g===g,'途中切れ予測変換 '+name);
assert(classify('謎の商品XYZ').d==='未分類','不明品は未分類のまま');
draft=newDraft();draft.store='マルナカ';draft.tax='out';draft.items=[{...blank(),n:'豚こま',alias:'国産豚肉小間切れ',p:'552',d:'食費',c:'肉類',g:'豚こま',q:'317',u:'g',r:8},{...blank(),n:'謎惣菜X',alias:'謎惣菜X',p:'300',d:'食費',c:'惣菜・弁当',g:'惣菜',r:8}];commit();
assert(classify('国産豚肉小間切','マルナカ').g==='豚こま','保存でレシート原文を自動学習し途中切れでも一致');
assert(classify('国産豚肉小間切れ','マルナカ').u==='g','単位も学習');
assert(classify('謎惣菜X').g==='惣菜','手動修正した未知商品を学習');
go('入力');assert(elems.app.innerHTML.includes('レシート読み取り'),'入力画面にレシート読み取り');
return checks;
`;
const run = new Function(setup + html.split('<script>')[1].split('</script>')[0] + body);
const checks = run();
console.log(checks.length + ' tests passed');
