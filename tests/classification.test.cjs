// 実行: node tests/classification.test.cjs
// テスト用の架空の購入記録を使用。端末の実データにはアクセスしない。
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const cases=[
  [
    "ペプシ 生 ゼロ",
    "炭酸飲料",
    "ジュース類",
    null
  ],
  [
    "金ちゃんきつねうどん",
    "カップうどん",
    "インスタント食品",
    null
  ],
  [
    "コーンソフトバター入り",
    "マーガリン",
    "乳製品",
    null
  ],
  [
    "麦香るやわらか食パン",
    "食パン",
    "パン類",
    null
  ],
  [
    "BP 極小粒納豆",
    "納豆",
    "納豆",
    null
  ],
  [
    "キャベツカット袋",
    "キャベツ",
    "野菜類",
    null
  ],
  [
    "魚屋の握り盛合せ",
    "寿司",
    "惣菜・弁当",
    null
  ],
  [
    "かちりちりめん50g",
    "ちりめんじゃこ",
    "魚介類",
    null
  ],
  [
    "にんじんバラ",
    "にんじん",
    "野菜類",
    null
  ],
  [
    "TVカットぶなしめじ",
    "しめじ",
    "野菜類",
    null
  ],
  [
    "GE カットほうれん草",
    "ほうれん草",
    "野菜類",
    null
  ],
  [
    "TV 北海道産栗かぼちゃ",
    "かぼちゃ",
    "野菜類",
    null
  ],
  [
    "TV 高原ブロッコリー",
    "ブロッコリー",
    "野菜類",
    null
  ],
  [
    "いつものキッチンペーパー",
    "キッチンペーパー",
    "台所用品",
    null
  ],
  [
    "有料レジ袋LL",
    "レジ袋",
    "台所用品",
    null
  ],
  [
    "徳島県産無洗米",
    "米",
    "米・穀類",
    null
  ],
  [
    "牧場の大地",
    "牛乳",
    "乳製品",
    null
  ],
  [
    "鮮たま",
    "卵",
    "卵類",
    null
  ],
  [
    "有機抹茶入り緑茶",
    "緑茶",
    "お茶・水",
    null
  ],
  [
    "もめんとうふ",
    "豆腐",
    "豆腐類",
    null
  ],
  [
    "おかめ仕立て納豆",
    "納豆",
    "納豆",
    null
  ],
  [
    "シャウエッセン",
    "ウインナー",
    "肉類",
    null
  ],
  [
    "はちみつ風味梅干",
    "梅干し",
    "漬物",
    null
  ],
  [
    "ブナシメジ200g",
    "しめじ",
    "野菜類",
    null
  ],
  [
    "わかやグループ212",
    "キャベツ",
    "野菜類",
    "マルナカ"
  ],
  [
    "超熟",
    "食パン",
    "パン類",
    null
  ],
  [
    "国産若どりささみ",
    "ささみ",
    "肉類",
    null
  ],
  [
    "国産豚肉小間切れ",
    "豚こま",
    "肉類",
    null
  ],
  [
    "ＴＶ ｶｯﾄ ﾌﾞﾅｼﾒｼﾞ",
    "しめじ",
    "野菜類",
    null
  ],
  [
    "人参",
    "にんじん",
    "野菜類",
    null
  ],
  [
    "ニンジン",
    "にんじん",
    "野菜類",
    null
  ],
  [
    "香薫",
    "ウインナー",
    "肉類",
    null
  ],
  [
    "豚小間",
    "豚こま",
    "肉類",
    null
  ],
  [
    "木綿豆腐",
    "豆腐",
    "豆腐類",
    null
  ],
  [
    "卵豆腐",
    "卵豆腐",
    "卵類",
    null
  ],
  [
    "米油",
    "食用油",
    "調味料",
    null
  ],
  [
    "水菜",
    "水菜",
    "野菜類",
    null
  ],
  [
    "洗濯洗剤",
    "洗濯洗剤",
    "洗濯用品",
    null
  ],
  [
    "アイスコーヒー",
    "コーヒー",
    "コーヒー・紅茶",
    null
  ],
  [
    "コーヒーゼリー",
    "ゼリー",
    "お菓子類",
    null
  ],
  [
    "カット野菜キャベツ",
    "キャベツ",
    "野菜類",
    null
  ],
  [
    "水筒",
    "水筒",
    "未分類",
    null
  ],
  [
    "米国製工具",
    "米国製工具",
    "未分類",
    null
  ],
  [
    "爽快シート",
    "爽快シート",
    "未分類",
    null
  ],
  [
    "わかやグループ212",
    "わかやグループ212",
    "未分類",
    "他店"
  ],
  [
    "謎の商品",
    "謎の商品",
    "未分類",
    null
  ],
  [
    "__proto__",
    "__proto__",
    "未分類",
    null
  ],
  [
    "卵10個",
    "卵",
    "卵類",
    null
  ],
  [
    "ハドウシーカー",
    "ポケモンカード",
    "トレカ",
    null
  ]
];
const fixture={
  "version": 1,
  "records": [
    {
      "id": "old",
      "date": "2025-01-01",
      "store": "マルナカ",
      "tax": "out",
      "items": [
        {
          "n": "キャベツカット袋",
          "p": "100",
          "d": "未分類",
          "c": "未分類",
          "g": "キャベツカット袋",
          "q": "1",
          "u": "袋",
          "r": 8
        },
        {
          "n": "他の商品",
          "p": "200",
          "d": "食費",
          "c": "野菜類",
          "g": "手動指定",
          "q": "",
          "u": "",
          "r": 8
        },
        {
          "n": "袋",
          "p": "10",
          "d": "日用品",
          "c": "台所用品",
          "g": "レジ袋",
          "q": "",
          "u": "",
          "r": 10
        }
      ]
    }
  ],
  "dict": {
    "ＴＶ カスタム食品": {
      "d": "食費",
      "c": "その他",
      "g": "手動修正名"
    }
  },
  "memo": [
    {
      "n": "牛乳",
      "done": true
    }
  ],
  "stores": {
    "マルナカ": "out"
  }
};
const setup="let saved=initial;const localStorage={getItem:()=>saved,setItem:(k,v)=>{if(k!=='kailog.v1')throw Error(k);saved=v}};const elems={};const document={getElementById:id=>elems[id]??=( {innerHTML:'',textContent:''})};const window={scrollY:0,scrollTo(){}};const navigator={};const location={protocol:'https:'};const alert=()=>{};const confirm=()=>true;";
const body="\nconst assert=(cond,msg)=>{if(!cond)throw Error(msg);checks.push(msg)};\nconst checks=[];\nfor(const [n,g,c,s] of cases){const x=classify(n,s);assert(x.g===g&&x.c===c,'分類 '+n)}\nassert(JSON.stringify(db)===initial,'起動時に既存データの変更なし');\nassert(saved===initial,'起動時にストレージ書込なし');\nassert(total(db.records[0])===335,'旧購入記録の合計維持');\nassert(db.memo[0].done===true&&db.stores.マルナカ==='out'&&db.version===1,'買い物メモ・店舗・保存形式維持');\nassert(classify('ＴＶ カスタム食品').g==='手動修正名','旧辞書の表記ゆれ優先');\nconst before=JSON.parse(JSON.stringify(db.records));\nassert(pendingClassifications().length===1,'未分類のみ再判定対象');\nreclassifyUnknown();\nassert(db.records[0].items[0].g==='キャベツ','未分類更新');\nlet after=JSON.parse(JSON.stringify(db.records));for(const row of [before,after])for(const r of row)for(const x of r.items){delete x.d;delete x.c;delete x.g}\nassert(JSON.stringify(before)===JSON.stringify(after),'再判定で金額・日付・店舗・税率・重量を変更しない');\nassert(db.records[0].items[1].g==='手動指定','登録済み分類は保持');\nassert(total(db.records[0])===335,'再判定後も合計維持');\ndraft=newDraft();draft.store='マルナカ';draft.tax='out';draft.items=[{...blank(),n:'BP 新商品',d:'食費',c:'パン類',g:'食パン',p:'100',r:8}];const draftId=draft.id;commit();\nassert(db.records.some(r=>r.id===draftId),'新規保存');\nassert(classify('ＢＰ　新商品').g==='食パン','手動修正を学習');\nassert(classify('新商品').g==='食パン','接頭辞を除いた学習一致');\nassert(classify('新商品別物').d==='未分類','学習の不適切な部分一致なし');\nedit(draftId);setClassification(0,'g','菓子パン');commit();\nassert(classify('新商品').g==='菓子パン','再編集による学習更新');\nassert(JSON.parse(saved).version===1,'バックアップ形式互換');\nremoveRecord(draftId);assert(!db.records.some(r=>r.id===draftId),'履歴削除');\ngo('メモ');assert(elems.app.innerHTML.includes('牛乳'),'メモ画面');\ngo('分析');assert(elems.app.innerHTML.includes('中分類'),'集計画面');\ngo('設定');assert(elems.app.innerHTML.includes('未分類の再判定'),'設定画面');\nreturn checks;\n";
const run=new Function('cases','initial',setup+html.split('<script>')[1].split('</script>')[0]+body);
const checks=run(cases,JSON.stringify(fixture));
console.log(checks.length+' tests passed');
