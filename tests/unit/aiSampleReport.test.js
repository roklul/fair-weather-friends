import { describe, it, expect } from 'vitest';
import { AI_SAMPLE_REPORTS, getSampleReport } from '../../src/data/aiSampleReport';
import { parseAiReport, classifySection, splitInlineFormatting } from '../../src/components/AiSommelier/aiReportParser';
import { looksAlcoholic } from '../../src/app/api/ai-sommelier/validate';

const LANGS = ['zh-TW', 'en', 'ja'];

// 與 /api/ai-sommelier route.js 的 HEADINGS 一致
const HEADINGS = {
  en: { cuts: 'Recommended Cuts & Cooking', drinks: 'Sommelier Drink Pairing', science: 'Flavor Synergy Science', etiquette: 'Occasion Etiquette & Service Tips' },
  ja: { cuts: 'おすすめ部位と火入れ', drinks: 'ソムリエのドリンクペアリング', science: '風味シナジーの科学', etiquette: 'シーン別マナーとおもてなしのヒント' },
  'zh-TW': { cuts: '推薦菜單與部位火候', drinks: '侍酒師搭餐推薦', science: '風味科學原理', etiquette: '場合禮儀與聚餐小提醒' }
};

describe('AI 侍酒師範例報告', () => {
  it.each(LANGS)('%s：標註受控展示旗標', (lang) => {
    expect(AI_SAMPLE_REPORTS[lang].isDemo).toBe(true);
    expect(AI_SAMPLE_REPORTS[lang].isPurchasable).toBe(false);
  });

  it.each(LANGS)('%s：解析為引言 + 4 張主題卡片，順序正確', (lang) => {
    const sections = parseAiReport(AI_SAMPLE_REPORTS[lang].markdown, lang);
    expect(sections).toHaveLength(5);
    expect(sections[0].isIntro).toBe(true);
    expect(sections.slice(1).map((s) => classifySection(s.rawTitle))).toEqual(['cuts', 'drinks', 'science', 'etiquette']);
  });

  it.each(LANGS)('%s：未成年情境的範例只推薦 0.0% 飲品', (lang) => {
    expect(looksAlcoholic(AI_SAMPLE_REPORTS[lang].markdown)).toBe(false);
  });

  it('未知語言回退為繁體中文', () => {
    expect(getSampleReport('fr')).toBe(AI_SAMPLE_REPORTS['zh-TW']);
  });
});

describe('AI 報告卡片分類', () => {
  it.each(LANGS)('%s：不帶 emoji 的標題也分到正確卡片', (lang) => {
    const h = HEADINGS[lang];
    expect(classifySection(h.cuts)).toBe('cuts');
    expect(classifySection(h.drinks)).toBe('drinks');
    expect(classifySection(h.science)).toBe('science');
    expect(classifySection(h.etiquette)).toBe('etiquette');
  });
});

describe('行內粗體解析', () => {
  it('**粗體** 整段切出，不留星號', () => {
    expect(splitInlineFormatting('建議選擇**無酒精莫吉托**這款')).toEqual(['建議選擇', '**無酒精莫吉托**', '這款']);
  });

  it('「引號」切出', () => {
    expect(splitInlineFormatting('約「三分熟」即可')).toEqual(['約', '「三分熟」', '即可']);
  });
});
