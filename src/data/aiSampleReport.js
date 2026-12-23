// AI 侍酒師「範例報告」：預先撰寫的示範內容，不呼叫 OpenAI、不需要 API Key。
// 情境刻意選「家庭聚餐 + 未成年同行」，示範零酒精護欄（全桌 0.0%）。
// 格式與 /api/ai-sommelier 回傳的 Markdown 相同，交給 AiReportViewer 解析為 4 張主題卡片。

export const AI_SAMPLE_REPORTS = {
  'zh-TW': {
    isDemo: true,
    isPurchasable: false,
    markdown: `📝 範例情境：家庭聚餐 · 2 位大人 + 1 位未成年 · 牛肉 · 厚切煎牛排。因有未成年同行，自動啟用 0.0% 零酒精模式。

### 🍽️ 推薦菜單與部位火候
- **肋眼牛排（Ribeye）**：選 2.5～3 公分厚、油花分布均勻的肋眼。中心的肋眼心軟嫩，外圈的肋眼蓋油香濃郁，適合全家分享。
- **煎前準備**：烹調前 30 分鐘從冰箱取出回溫，用廚房紙巾徹底拭乾表面，下鍋前再撒鹽，焦香外殼才會漂亮。
- **火候**：鑄鐵鍋燒到微微冒煙，每面煎 2～3 分鐘上色，再轉小火讓中心溫度達 54～57°C，約「三分熟」（Medium Rare）。小朋友那份可多煎一會兒到「五分熟」（約 60°C）。
- **靜置**：起鍋後靜置 5～8 分鐘再切，肉汁回流，切面不出水。給小朋友的份量逆紋切成薄片，比較好咀嚼。

### 🥂 侍酒師搭餐推薦
- **辣味西瓜氣泡飲（Spicy Watermelon Fizz）**：西瓜、青檸、少許糖漿、新鮮薑汁與薄荷，杯緣沾辣椒鹽。清甜多汁又帶一點辛香，是本站零酒精特調中專為炭烤肋眼設計的一款，0.0% 零酒精。
- **小朋友版本**：同一款去掉辣椒鹽與薑汁，杯緣改沾細鹽或不沾，全桌喝同一款，氣氛一致。
- **替代選項**：冷泡阿薩姆紅茶加一點氣泡水，茶單寧帶來近似陳年佳釀的收斂感與結構，同樣是 0.0% 零酒精。

### 🔬 風味科學原理
- **酸度解膩**：青檸的檸檬酸刺激唾液分泌，沖刷舌面上的油脂，讓下一口牛排依然鮮明。
- **甜鹹對比**：西瓜的天然甜味和牛排表面的鹹香焦殼形成對比，凸顯梅納反應帶來的烘烤香氣。
- **氣泡與辛香**：氣泡和薑的微辛帶來清爽感，緩和肋眼油脂的厚重。
- **茶單寧**：紅茶中的單寧會與唾液中的蛋白質結合，產生收斂感，順帶清掉口中殘留的油脂。

### 💡 場合禮儀與聚餐小提醒
- **分切上桌**：建議由一位大人切好再分盤，小朋友不用自己處理大塊牛排。
- **同款乾杯**：大人和小朋友都喝零酒精特調，乾杯時沒有人被排除在外。
- **上菜節奏**：牛排靜置的空檔，正好先上飲品和沙拉，主菜上桌時溫度剛好。
- **安心回家**：全桌零酒精，飯後開車的人也不用另外顧慮。`
  },

  en: {
    isDemo: true,
    isPurchasable: false,
    markdown: `📝 Sample scenario: Family dinner · 2 adults + 1 minor · Beef · Thick-cut pan-seared steak. Because a minor is present, 0.0% zero-proof mode is switched on automatically.

### 🍽️ Recommended Cuts & Cooking
- **Ribeye**: Choose a 2.5–3 cm thick ribeye with even marbling. The tender eye and the rich, fatty cap give the whole table plenty of contrast to share.
- **Before Searing**: Take the steak out of the fridge 30 minutes ahead, pat it completely dry, and salt it just before it goes in the pan for a deep, even crust.
- **Heat & Doneness**: Heat a cast-iron pan until it just starts to smoke, sear 2–3 minutes per side, then lower the heat until the center reaches 54–57°C for medium rare. Cook the kid's portion a little longer, to medium (about 60°C).
- **Resting**: Rest 5–8 minutes before slicing so the juices settle. Slice the kid's portion thinly against the grain so it is easy to chew.

### 🥂 Sommelier Drink Pairing
- **Spicy Watermelon Fizz**: Watermelon, lime, a little syrup, fresh ginger juice and mint, with a chili-salt rim. Juicy, bright and lightly spiced, it is the zero-proof signature on this site built for charred ribeye, at 0.0% ABV.
- **Kid's Version**: Same drink without the chili salt and ginger, with a plain salt rim or none, so the whole table shares one drink.
- **Alternative**: Cold-brew Assam tea topped with a splash of sparkling water. Its tea tannins add grip and structure, also at 0.0% ABV.

### 🔬 Flavor Synergy Science
- **Acid Cuts Richness**: Citric acid from the lime triggers saliva and rinses fat off the palate, so every bite of steak stays vivid.
- **Sweet–Salty Contrast**: The watermelon's natural sweetness plays against the salty, seared crust and brings out the roasted Maillard aromas.
- **Bubbles & Spice**: Carbonation and a touch of ginger heat refresh the palate and lighten the ribeye's richness.
- **Tea Tannins**: Tannins in black tea bind with proteins in saliva, creating a drying grip that also clears lingering fat.

### 💡 Occasion Etiquette & Service Tips
- **Carve Before Serving**: Have one adult slice the steak and plate it, so kids don't have to tackle a large cut themselves.
- **One Toast for All**: Adults and kids drink the same zero-proof pairing, so nobody is left out of the toast.
- **Pacing**: Serve the drinks and salad while the steak rests, so the main course arrives at the right temperature.
- **Safe Ride Home**: With the whole table alcohol-free, whoever drives home has nothing to worry about.`
  },

  ja: {
    isDemo: true,
    isPurchasable: false,
    markdown: `📝 サンプルシーン：家族の食事会 · 大人 2 名 + 未成年 1 名 · 牛肉 · 厚切りステーキ。未成年の方が同席のため、0.0% ノンアルコールモードが自動で有効になっています。

### 🍽️ おすすめ部位と火入れ
- **リブロース（リブアイ）**：厚さ 2.5～3 cm、サシが均一なものを選びます。やわらかな芯と脂の旨みが濃いリブキャップの両方を、家族で分け合って楽しめます。
- **焼く前の準備**：調理の 30 分前に冷蔵庫から出して常温に戻し、キッチンペーパーで表面の水分をしっかり拭き取ります。塩は焼く直前に振ると、きれいな焼き色がつきます。
- **火加減**：鋳鉄のフライパンをうっすら煙が出るまで熱し、片面 2～3 分ずつ焼き色をつけたら弱火にし、中心温度 54～57°C の「ミディアムレア」に仕上げます。お子さまの分は少し長めに焼き、「ミディアム」（約 60°C）に。
- **休ませる**：焼き上がったら 5～8 分休ませてから切ると、肉汁が落ち着きます。お子さまの分は繊維を断つように薄切りにすると食べやすくなります。

### 🥂 ソムリエのドリンクペアリング
- **スパイシー・ウォーターメロン・フィズ**：スイカ、ライム、少量のシロップ、生姜の搾り汁、ミントに、グラスの縁はチリソルト。みずみずしい甘さとほのかな刺激で、当サイトのノンアルコール特製ドリンクのうち、炭火焼きリブロースのために考えた一杯です。0.0% ノンアルコール。
- **お子さま向け**：同じドリンクからチリソルトと生姜を抜き、縁は普通の塩か何もつけずに。テーブル全員が同じ一杯で楽しめます。
- **代わりの一杯**：水出しアッサムティーに少量の炭酸水を加えたもの。茶のタンニンが心地よい渋みと骨格を与えます。こちらも 0.0% ノンアルコール。

### 🔬 風味シナジーの科学
- **酸味で脂をリセット**：ライムのクエン酸が唾液の分泌を促し、舌の上の脂を洗い流すので、次のひと口も鮮やかに味わえます。
- **甘みと塩味の対比**：スイカの自然な甘みが、ステーキ表面の香ばしい塩味と対比をつくり、メイラード反応による焼き香を引き立てます。
- **炭酸と生姜の刺激**：泡と生姜のほのかな辛みが口の中をすっきりさせ、リブロースの脂の重さを和らげます。
- **茶のタンニン**：紅茶のタンニンが唾液のたんぱく質と結びついて渋みを生み、口に残る脂もすっきりさせます。

### 💡 シーン別マナーとおもてなしのヒント
- **切り分けてから配膳**：大人がひとり切り分けてから取り分ければ、お子さまが大きな肉と格闘せずに済みます。
- **全員で同じ乾杯**：大人もお子さまも同じノンアルコールの一杯なので、乾杯から外れる人がいません。
- **提供のタイミング**：ステーキを休ませている間にドリンクとサラダを出すと、メインがちょうどよい温度で届きます。
- **安心して帰宅**：テーブル全員がノンアルコールなので、帰りに運転する方も気兼ねなく楽しめます。`
  }
};

export function getSampleReport(lang = 'zh-TW') {
  return AI_SAMPLE_REPORTS[lang] || AI_SAMPLE_REPORTS['zh-TW'];
}
