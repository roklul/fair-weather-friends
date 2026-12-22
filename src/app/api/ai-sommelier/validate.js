// AI 侍酒師 API 的輸入驗證與輸出護欄檢查（純函式，無副作用，可單元測試）

export const ALLOWED = {
  occasion: ['business', 'birthday', 'romance', 'family', 'friends', 'casual'],
  meatCategory: ['beef', 'pork', 'chicken', 'fish', 'mix'],
  cookingStyle: ['steak', 'bbq', 'hotpot', 'braised', 'steamed_raw'],
  drinkPreference: ['cocktail', 'wine', 'beer_spirits', 'mocktail'],
};

export const LIMITS = { maxGuests: 50, maxNoteLength: 300, maxKeyLength: 200 };

const pick = (value, list, fallback) => (list.includes(value) ? value : fallback);

const toCount = (value, fallback) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(Math.max(Math.trunc(n), 0), LIMITS.maxGuests);
};

/**
 * 將不可信的請求內容整理成安全的情境物件：
 * 列舉欄位只接受白名單、人數限縮、備註去除控制字元與換行並限制長度。
 */
export function sanitizeScenario(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const note = typeof s.customNote === 'string' ? s.customNote : '';
  return {
    guests: {
      adults: Math.max(toCount(s.guests?.adults, 2), 1),
      kids: toCount(s.guests?.kids, 0),
    },
    occasion: pick(s.occasion, ALLOWED.occasion, 'friends'),
    meatCategory: pick(s.meatCategory, ALLOWED.meatCategory, 'beef'),
    cookingStyle: pick(s.cookingStyle, ALLOWED.cookingStyle, 'steak'),
    drinkPreference: pick(s.drinkPreference, ALLOWED.drinkPreference, 'cocktail'),
    // eslint-disable-next-line no-control-regex
    customNote: note.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, LIMITS.maxNoteLength),
  };
}

/** 有未成年同行或選擇無酒精時，必須嚴格僅推薦 0.0% 飲品 */
export function requiresZeroProof(scenario) {
  return scenario.guests.kids > 0 || scenario.drinkPreference === 'mocktail';
}

const ALCOHOL_TERMS = new RegExp(
  [
    'wine', 'whisk(?:e)?y', 'bourbon', 'vodka', '\\bgin\\b', '\\brum\\b', 'tequila', 'sake', 'beer', 'lager',
    'champagne', 'prosecco', 'brandy', 'cognac', 'vermouth', 'liqueur', 'negroni', 'margarita', 'daiquiri',
    'old fashioned', 'bloody mary', 'highball',
    '葡萄酒', '紅酒', '白酒', '威士忌', '伏特加', '琴酒', '蘭姆', '龍舌蘭', '清酒', '啤酒', '香檳', '調酒', '燒酒',
    'ワイン', 'ウイスキー', 'ウォッカ', 'ジン', 'ラム', 'テキーラ', '日本酒', 'ビール', 'シャンパン', 'カクテル', '焼酎',
  ].join('|'),
  'gi'
);

const SAFE_CONTEXT = /(virgin|non-?alcoholic|alcohol-?free|zero-?proof|mocktail|0\.0\s*%|no alcohol|without alcohol|dealcoholi[sz]ed|無酒精|零酒精|無酒|不含酒精|ノンアル|バージン|アルコールフリー|避免|不建議|不推薦|avoid|do not|don't|避け|控え)/i;

/**
 * 回傳 AI 輸出是否疑似推薦含酒精飲品。
 * 比對詞前後出現「無酒精／避免」等語境時略過，僅作為提示用，不會封鎖內容。
 */
export function looksAlcoholic(text) {
  if (!text) return false;
  for (const line of String(text).split('\n')) {
    if (SAFE_CONTEXT.test(line)) continue;
    ALCOHOL_TERMS.lastIndex = 0;
    if (ALCOHOL_TERMS.test(line)) return true;
  }
  return false;
}
