// AI 智能侍酒師與料理顧問多語系字典與預設情境 (zh-TW, en, ja)

export const AI_SOMMELIER_I18N = {
  'zh-TW': {
    badge: 'AI Grounded Sommelier & Chef',
    title: 'AI 智能侍酒師與部位料理管家',
    subtitle: '依據專業風味協同科學與肉品細切百科，為您的聚餐與自煮場景量身打造專屬菜單與搭餐酒單。',
    byokTitle: 'OpenAI API Key 密鑰保險箱 (BYOK 模式)',
    byokDesc: '本功能採用「使用者自備金鑰（BYOK）」模式。送出時，金鑰會經本站伺服器轉送給 OpenAI，本站不儲存也不紀錄。勾選「記住」才會保存在您的瀏覽器中。',
    apiKeyPlaceholder: '請貼上您的 OpenAI API Key (sk-...)',
    toggleKeyVisibility: '切換金鑰顯示狀態',
    saveKeyLabel: '記住在本機瀏覽器 (localStorage)',
    sampleBtn: '沒有金鑰？先看範例報告',
    sampleHideBtn: '收起範例報告',
    sampleHint: '預先撰寫的示範內容，不需要 API Key，也不會呼叫 AI。',
    clearKeyLabel: '清除金鑰',
    keySavedNotice: '已儲存於本機',
    noKeyWarning: '⚠️ 請先輸入您的 OpenAI API Key 才能呼叫 AI 侍酒師。',
    zeroStorageNotice: '🔒 零伺服器儲存 · 經本站轉送至 OpenAI',
    callFailedError: '呼叫 AI 侍酒師失敗，請確認 API Key 與網路連線。',
    unknownError: '發生未知錯誤，請稍後再試。',
    guardrailWarning: '⚠️ 此建議可能含有酒精飲品。目前為零酒精模式（無酒精選擇或有未成年同行），請僅選用 0.0% 飲品，並以此為準。',
    presetBadge: '💡 一鍵帶入經典情境：',
    presets: [
      {
        icon: '🥩',
        label: '厚切肋眼配威士忌',
        text: '厚切肋眼牛排配威士忌，該怎麼掌握熟度與焦香，並搭配哪款經典調酒？',
        category: 'beef',
        cooking: 'steak',
        drink: 'cocktail',
        occasion: 'friends'
      },
      {
        icon: '🐖',
        label: '台式焢肉與炸五花',
        text: '台式焢肉與炸五花三層肉，想找能解膩的調酒或精釀啤酒搭配？',
        category: 'pork',
        cooking: 'braised',
        drink: 'cocktail',
        occasion: 'family'
      },
      {
        icon: '🐟',
        label: '黑鮪大腹與清蒸石斑',
        text: '生食黑鮪魚大腹刺身與清蒸石斑，適合搭配哪種清酒、白酒或無酒精特調？',
        category: 'fish',
        cooking: 'steamed_raw',
        drink: 'wine',
        occasion: 'business'
      },
      {
        icon: '🐔',
        label: '脆皮雞腿排與精釀白啤',
        text: '香煎脆皮去骨雞腿排與炸雞翅，想搭配清爽去油的調酒、白酒或小麥啤酒？',
        category: 'chicken',
        cooking: 'steak',
        drink: 'cocktail',
        occasion: 'casual'
      }
    ],
    form: {
      guestsTitle: '用餐人數與客群組成',
      adultsLabel: '位大人',
      kidsLabel: '位未成年（未滿 18 歲）',
      minorsZeroProofNotice: '🧃 有未成年同行，飲品已自動切換為 100% 零酒精（0.0%）。不飲酒的成人請在第 6 項備註說明。',
      occasionTitle: '聚餐目的與氛圍',
      occasions: [
        { id: 'business', label: '👔 商務宴客', desc: '注重分道優雅、不易弄髒與正式禮儀' },
        { id: 'birthday', label: '🎂 生日慶祝', desc: '儀式感、甜點搭酒與歡慶氛圍' },
        { id: 'romance', label: '🕯️ 浪漫約會', desc: '精緻細膩、優雅酸度與柔順酒體' },
        { id: 'family', label: '👨‍👩‍👧‍👦 家庭聚餐', desc: '軟嫩好嚼、老少咸宜與無酒精搭餐' },
        { id: 'friends', label: '🎉 朋友暢飲', desc: '重風味炸烤、高爽脆氣泡與痛快解膩' },
        { id: 'casual', label: '🍳 日常自煮', desc: '快速上手、簡單平底鍋與現成酒款' }
      ],
      meatTitle: '主要肉品品類',
      meats: [
        { id: 'beef', label: '🥩 頂級牛肉', desc: '肋眼、菲力、牛小排、牛五花' },
        { id: 'pork', label: '🐖 特選豬肉', desc: '松阪豬、梅花肉、五花三層肉' },
        { id: 'chicken', label: '🐔 鮮嫩土雞', desc: '雞腿排、雞胸肉、雞松阪、雞翅' },
        { id: 'fish', label: '🐟 鮮魚海鮮', desc: '黑鮪魚、鮭魚、石斑、生蠔' },
        { id: 'mix', label: '🦞 海陸雙饗', desc: '牛排/五花搭配鮮蝦干貝' }
      ],
      cookingTitle: '烹調方式與手法',
      cookings: [
        { id: 'steak', label: '🍳 原味香煎 / 厚切牛排' },
        { id: 'bbq', label: '🔥 直火炭烤 / 煙燻 BBQ' },
        { id: 'hotpot', label: '🍲 火鍋涮燙 / 壽喜燒' },
        { id: 'braised', label: '🥘 台式紅燒 / 慢燉醬香' },
        { id: 'steamed_raw', label: '🧊 清蒸蔥油 / 刺身生食' }
      ],
      drinkTitle: '飲品偏好 (有酒 / 無酒)',
      drinks: [
        { id: 'cocktail', label: '🍸 經典調酒優先 (Cocktails)', desc: '10 款經典調酒科學配對' },
        { id: 'wine', label: '🍷 葡萄酒與香檳 (Wine)', desc: '紅酒單寧、白酒果酸與氣泡酒' },
        { id: 'beer_spirits', label: '🍺 在地啤酒與名酒 (Beer & Spirits)', desc: '18天生啤、金門高粱與特級紹興' },
        { id: 'mocktail', label: '🌿 零酒精特調 (Virgin Mocktails)', desc: '完全無酒精，以酸度與茶香消脂' }
      ],
      customNoteTitle: '自由補充需求 (手邊現有食材/酒款/忌口)',
      customNotePlaceholder: '例如：長輩牙口不好偏好軟嫩、冰箱有一瓶波本威士忌想用掉、不吃香菜等...',
      submitBtn: '✨ 呼叫 AI 侍酒師產生專業建議',
      submittingBtn: '🧠 侍酒主廚正在依風味科學調配建議中...'
    },
    results: {
      title: 'AI 侍酒師專屬建議報告',
      menuTitle: '🍽️ 推薦部位與烹調秘訣',
      drinkTitle: '🥂 最佳搭配酒款或特調',
      scienceTitle: '🔬 風味科學邏輯 (Why It Works)',
      etiquetteTitle: '💡 場合專屬禮儀與出菜提醒',
      disclaimer: '🔞 本建議由 AI 依據專案風味科學知識庫生成 · 受控展示用 · 未滿十八歲禁止飲酒',
      reGenerateBtn: '🔄 重新諮詢其他情境'
    }
  },
  'en': {
    badge: 'AI Grounded Sommelier & Chef',
    title: 'AI Sommelier & Culinary Concierge',
    subtitle: 'Tailored menu and drink pairings curated by culinary science and butchery encyclopedias for your exact occasion.',
    byokTitle: 'OpenAI API Key Vault (BYOK Mode)',
    byokDesc: 'This tool operates in Bring-Your-Own-Key (BYOK) mode. When you submit, your key is relayed to OpenAI through our server, which does not log or save it. It is kept in your browser only if you choose to remember it.',
    apiKeyPlaceholder: 'Paste your OpenAI API Key (sk-...)',
    toggleKeyVisibility: 'Toggle Key Visibility',
    saveKeyLabel: 'Remember in browser (localStorage)',
    sampleBtn: 'No API key? See a sample report',
    sampleHideBtn: 'Hide sample report',
    sampleHint: 'Pre-written demo content. No API key needed, and no AI is called.',
    clearKeyLabel: 'Clear Key',
    keySavedNotice: 'Saved locally',
    noKeyWarning: '⚠️ Please provide your OpenAI API Key to call the AI Sommelier.',
    zeroStorageNotice: '🔒 Zero server storage · Relayed to OpenAI via our server',
    callFailedError: 'Failed to call AI Sommelier. Please verify your API Key and network connection.',
    unknownError: 'An unknown error occurred. Please try again later.',
    guardrailWarning: '⚠️ This answer may mention alcoholic drinks. Zero-proof mode is on (alcohol-free choice or minors present), so please choose only 0.0% drinks.',
    presetBadge: '💡 Quick Scenario Presets:',
    presets: [
      {
        icon: '🥩',
        label: 'Thick Ribeye & Whiskey',
        text: 'How to master heat & char for thick ribeye steak, and which classic cocktail pairs best?',
        category: 'beef',
        cooking: 'steak',
        drink: 'cocktail',
        occasion: 'friends'
      },
      {
        icon: '🐖',
        label: 'Braised & Fried Pork Belly',
        text: 'What cocktail or craft beer pairs best with rich braised pork belly to cut through grease?',
        category: 'pork',
        cooking: 'braised',
        drink: 'cocktail',
        occasion: 'family'
      },
      {
        icon: '🐟',
        label: 'Tuna Otoro & Steamed Fish',
        text: 'Which sake, white wine, or virgin mocktail complements bluefin otoro and delicate steamed fish?',
        category: 'fish',
        cooking: 'steamed_raw',
        drink: 'wine',
        occasion: 'business'
      },
      {
        icon: '🐔',
        label: 'Crispy Chicken & Craft Beer',
        text: 'Crispy skin chicken thigh and fried wings, what cocktail, white wine, or wheat beer cuts grease best?',
        category: 'chicken',
        cooking: 'steak',
        drink: 'cocktail',
        occasion: 'casual'
      }
    ],
    form: {
      guestsTitle: 'Guests & Party Size',
      adultsLabel: 'Adults',
      kidsLabel: 'Minors (under 18)',
      minorsZeroProofNotice: '🧃 Minors are present, so drinks are switched to 100% zero-proof (0.0% ABV). For adults who don\'t drink, add a note in item 6.',
      occasionTitle: 'Dining Occasion & Vibe',
      occasions: [
        { id: 'business', label: '👔 Business Dining', desc: 'Focus on elegance, clean eating & formal etiquette' },
        { id: 'birthday', label: '🎂 Birthday Celebration', desc: 'Celebratory vibes, dessert pairings & bubbly' },
        { id: 'romance', label: '🕯️ Romantic Date', desc: 'Delicate textures, crisp acidity & smooth body' },
        { id: 'family', label: '👨‍👩‍👧‍👦 Family Gathering', desc: 'Tender cuts, crowd-pleasing & alcohol-free options' },
        { id: 'friends', label: '🎉 Friends Party', desc: 'Bold grilled/fried dishes, crispy fizz & palate cleansers' },
        { id: 'casual', label: '🍳 Home Cooking', desc: 'Quick skillet mastery & accessible pantry bottles' }
      ],
      meatTitle: 'Primary Protein Cut',
      meats: [
        { id: 'beef', label: '🥩 Prime Beef', desc: 'Ribeye, Tenderloin, Short Ribs, Short Plate' },
        { id: 'pork', label: '🐖 Select Pork', desc: 'Matsusaka Pork, Pork Collar, Pork Belly' },
        { id: 'chicken', label: '🐔 Prime Poultry', desc: 'Chicken Thigh, Tender Breast, Seseri, Wings' },
        { id: 'fish', label: '🐟 Seafood & Fish', desc: 'Bluefin Tuna, Salmon, Grouper, Fresh Oysters' },
        { id: 'mix', label: '🦞 Surf & Turf', desc: 'Steak / Pork paired with Prawns & Scallops' }
      ],
      cookingTitle: 'Cooking Technique & Heat',
      cookings: [
        { id: 'steak', label: '🍳 Pan-Seared / Thick Steak' },
        { id: 'bbq', label: '🔥 Charcoal Grill / Smoked BBQ' },
        { id: 'hotpot', label: '🍲 Shabu Shabu / Sukiyaki' },
        { id: 'braised', label: '🥘 Braised / Slow-Cooked Soy Stew' },
        { id: 'steamed_raw', label: '🧊 Steamed Scallion Oil / Raw Sashimi' }
      ],
      drinkTitle: 'Beverage Preference (Alcohol / Alcohol-Free)',
      drinks: [
        { id: 'cocktail', label: '🍸 Classic Cocktails (Priority)', desc: 'Science-backed 10 classic cocktails' },
        { id: 'wine', label: '🍷 Fine Wine & Champagne', desc: 'Red tannins, white acidity & Brut sparkling' },
        { id: 'beer_spirits', label: '🍺 Craft Beer & Spirits', desc: 'Draft lager, Kinmen Kaoliang & Shaoxing' },
        { id: 'mocktail', label: '🌿 Virgin Mocktails (0% ABV)', desc: 'Zero alcohol, utilizing high acid & tea tannins' }
      ],
      customNoteTitle: 'Special Notes & Pantry Ingredients (Optional)',
      customNotePlaceholder: 'e.g. Grandma prefers very tender meat, have a bottle of bourbon at home, allergic to cilantro...',
      submitBtn: '✨ Request AI Sommelier Pairing Advice',
      submittingBtn: '🧠 Crafting personalized pairing recommendations...'
    },
    results: {
      title: 'AI Sommelier Pairing & Culinary Report',
      menuTitle: '🍽️ Recommended Cuts & Cooking Techniques',
      drinkTitle: '🥂 Optimal Drink or Mocktail Pairing',
      scienceTitle: '🔬 Flavor Synergy Science (Why It Works)',
      etiquetteTitle: '💡 Occasion Etiquette & Service Tips',
      disclaimer: '🔞 Grounded in verified culinary science database · Controlled Demo · 18+ Only',
      reGenerateBtn: '🔄 Consult Another Scenario'
    }
  },
  'ja': {
    badge: 'AI Grounded Sommelier & Chef',
    title: 'AI 専属ソムリエ＆料理コンシェルジュ',
    subtitle: '風味の科学的相乗効果と部位図鑑に基づき、利用シーンに最適な肉料理とペアリングをご提案します。',
    byokTitle: 'OpenAI API Key セーフティボックス (BYOKモード)',
    byokDesc: '本機能は「ユーザー自身のAPIキー（BYOK）」を使用します。送信時、キーは当サイトのサーバーを経由してOpenAIに転送され、サーバーには保存・記録されません。「記憶する」を選んだ場合のみブラウザに保存されます。',
    apiKeyPlaceholder: 'OpenAI API Key (sk-...) を入力してください',
    toggleKeyVisibility: 'APIキーの表示切替',
    saveKeyLabel: 'ブラウザに記憶する (localStorage)',
    sampleBtn: 'API Key がない方はサンプルレポートへ',
    sampleHideBtn: 'サンプルレポートを閉じる',
    sampleHint: '事前に用意したデモ内容です。API Key は不要で、AI も呼び出しません。',
    clearKeyLabel: 'キーを消去',
    keySavedNotice: 'ローカルに保存済み',
    noKeyWarning: '⚠️ AIソムリエを呼び出すには OpenAI API Key を入力してください。',
    zeroStorageNotice: '🔒 サーバー保存ゼロ · 当サイト経由でOpenAIへ送信',
    callFailedError: 'AIソムリエの呼び出しに失敗しました。APIキーとネットワーク接続を確認してください。',
    unknownError: '不明なエラーが発生しました。しばらくしてからもう一度お試しください。',
    guardrailWarning: '⚠️ この提案にアルコール飲料が含まれている可能性があります。現在はノンアルコールモード（ノンアル選択または未成年同席）のため、0.0%の飲み物のみお選びください。',
    presetBadge: '💡 ワンクリックで定番シーンを設定：',
    presets: [
      {
        icon: '🥩',
        label: '厚切りリブロース＆ウイスキー',
        text: '厚切りリブロースステーキとウイスキーの火入れのコツ、おすすめのクラシックカクテルは？',
        category: 'beef',
        cooking: 'steak',
        drink: 'cocktail',
        occasion: 'friends'
      },
      {
        icon: '🐖',
        label: '台湾風角煮＆豚バラ揚げ',
        text: '濃厚な豚バラの角煮や揚げ物に合わせる、油っこさを切るカクテルやクラフトビールは？',
        category: 'pork',
        cooking: 'braised',
        drink: 'cocktail',
        occasion: 'family'
      },
      {
        icon: '🐟',
        label: '本マグロ大トロ＆清蒸鮮魚',
        text: '本マグロ大トロの刺身と白身魚の清蒸に合わせるおすすめの日本酒・白ワイン・モクテルは？',
        category: 'fish',
        cooking: 'steamed_raw',
        drink: 'wine',
        occasion: 'business'
      },
      {
        icon: '🐔',
        label: 'パリパリ鶏モモ肉＆クラフトビール',
        text: 'パリパリ皮のチキンステーキや手羽先揚げに合わせる、油っぽさを切るカクテルや白ワインは？',
        category: 'chicken',
        cooking: 'steak',
        drink: 'cocktail',
        occasion: 'casual'
      }
    ],
    form: {
      guestsTitle: 'ご利用人数・構成',
      adultsLabel: '名（大人）',
      kidsLabel: '名（未成年・18歳未満）',
      minorsZeroProofNotice: '🧃 未成年の方が同席のため、お飲み物は 100% ノンアルコール（0.0%）に自動で切り替わりました。お酒を飲まない大人の方は、6 の備考欄にご記入ください。',
      occasionTitle: '利用目的・雰囲気',
      occasions: [
        { id: 'business', label: '👔 ビジネス会食・接待', desc: '取り分けやすさ、上品さ、マナー重視' },
        { id: 'birthday', label: '🎂 誕生日・お祝い', desc: '華やかさ、デザートペアリング、乾杯の泡' },
        { id: 'romance', label: '🕯️ デート・記念日', desc: '繊細な食感、綺麗な酸味、滑らかな余韻' },
        { id: 'family', label: '👨‍👩‍👧‍👦 ファミリー・家族', desc: '柔らかい部位、幅広い年代向け、ノンアル' },
        { id: 'friends', label: '🎉 友人との宴会・飲み会', desc: 'パンチのあるグリル・揚げ物、爽快な炭酸' },
        { id: 'casual', label: '🍳 おうちごはん・自炊', desc: 'フライパンで手軽に作れる本格ペアリング' }
      ],
      meatTitle: '主役の肉・魚介',
      meats: [
        { id: 'beef', label: '🥩 厳選牛肉', desc: 'リブロース、ヒレ、ショートリブ、牛バラ' },
        { id: 'pork', label: '🐖 特選豚肉', desc: '松阪ポーク、肩ロース、豚バラ三層肉' },
        { id: 'chicken', label: '🐔 厳選鶏肉', desc: '鶏モモ肉、ささみ、せせり、手羽先' },
        { id: 'fish', label: '🐟 鮮魚・海鮮', desc: '本マグロ、サーモン、ハタ、生牡蠣' },
        { id: 'mix', label: '🦞 サーフ＆ターフ (肉・魚介)', desc: 'ステーキと海老・ホタテの贅沢盛り' }
      ],
      cookingTitle: '調理法・火入れスタイル',
      cookings: [
        { id: 'steak', label: '🍳 ステーキ・香ばしいソテー' },
        { id: 'bbq', label: '🔥 直火炭火焼き・スモークBBQ' },
        { id: 'hotpot', label: '🍲 しゃぶしゃぶ・すき焼き' },
        { id: 'braised', label: '🥘 醤油煮込み・赤ワイン煮' },
        { id: 'steamed_raw', label: '🧊 ネギ生姜清蒸・極上刺身' }
      ],
      drinkTitle: 'お飲み物のご希望 (アルコール / ノンアル)',
      drinks: [
        { id: 'cocktail', label: '🍸 クラシックカクテル優先', desc: '厳選10種のカクテル科学ペアリング' },
        { id: 'wine', label: '🍷 ワイン・シャンパーニュ', desc: '赤の渋み、白の酸味、辛口スパークリング' },
        { id: 'beer_spirits', label: '🍺 生ビール・銘酒', desc: '生ビール、金門高粱酒、特級紹興酒' },
        { id: 'mocktail', label: '🌿 ノンアルコール特製モクテル', desc: 'アルコール0%、酸味と茶のタンニンで油切り' }
      ],
      customNoteTitle: 'ご要望・お手元の食材やお酒 (任意)',
      customNotePlaceholder: '例：高齢者がいるので柔らかい肉が良い、家にバーボンがある、パクチーが苦手...',
      submitBtn: '✨ AIソムリエの専門アドバイスを取得',
      submittingBtn: '🧠 風味の科学に基づいて最適プランを調合中...'
    },
    results: {
      title: 'AI ソムリエ＆シェフ提案レポート',
      menuTitle: '🍽️ おすすめ部位と火入れの極意',
      drinkTitle: '🥂 最適なペアリング酒・モクテル',
      scienceTitle: '🔬 風味科学ロジック (調和の理由)',
      etiquetteTitle: '💡 シーン別マナーと提供のポイント',
      disclaimer: '🔞 専門データベースに基づきAIが生成した受控デモです · 20歳未満の飲酒は禁止されています',
      reGenerateBtn: '🔄 別の条件で相談する'
    }
  }
};
