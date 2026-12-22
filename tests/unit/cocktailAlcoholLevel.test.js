import { describe, it, expect } from 'vitest';
import { COCKTAILS_DATA as COCKTAILS } from '../../src/data/cocktailData';
import { getLocalizedCocktail } from '../../src/data/cocktailI18n';

describe('調酒酒精濃度描述多語化', () => {
  it('en / ja 不殘留中文，且保留 ABV 數值', () => {
    const han = /[\u4e00-\u9fff]/;
    for (const c of COCKTAILS) {
      const en = getLocalizedCocktail(c, 'en').alcoholLevel;
      const ja = getLocalizedCocktail(c, 'ja').alcoholLevel;
      expect(han.test(en)).toBe(false);
      expect(/[酒體輕盈結構等高]/.test(ja)).toBe(false);
      expect(en).toMatch(/\d+-\d+% ABV/);
      expect(ja).toMatch(/\d+-\d+% ABV/);
    }
  });
  it('zh-TW 維持原文', () => {
    expect(getLocalizedCocktail(COCKTAILS[0], 'zh-TW').alcoholLevel).toBe(COCKTAILS[0].alcoholLevel);
  });
});
