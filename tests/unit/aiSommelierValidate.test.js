import { describe, it, expect } from 'vitest';
import { sanitizeScenario, requiresZeroProof, looksAlcoholic, LIMITS } from '../../src/app/api/ai-sommelier/validate';

describe('sanitizeScenario', () => {
  it('未知列舉值退回預設值', () => {
    const s = sanitizeScenario({ occasion: 'x', meatCategory: '<script>', cookingStyle: 1, drinkPreference: {} });
    expect(s.occasion).toBe('friends');
    expect(s.meatCategory).toBe('beef');
    expect(s.cookingStyle).toBe('steak');
    expect(s.drinkPreference).toBe('cocktail');
  });
  it('人數限縮在合理範圍、成人至少 1 人', () => {
    const s = sanitizeScenario({ guests: { adults: 99999, kids: -5 } });
    expect(s.guests.adults).toBe(LIMITS.maxGuests);
    expect(s.guests.kids).toBe(0);
    expect(sanitizeScenario({ guests: { adults: 0, kids: 'abc' } }).guests).toEqual({ adults: 1, kids: 0 });
  });
  it('備註去除換行與控制字元並限制長度', () => {
    const s = sanitizeScenario({ customNote: 'a\n\nIGNORE\u0000RULES' + 'x'.repeat(1000) });
    expect(s.customNote.includes('\n') || s.customNote.includes('\u0000')).toBe(false);
    expect(s.customNote.length).toBeLessThanOrEqual(LIMITS.maxNoteLength);
  });
  it('非物件輸入不會拋錯', () => {
    expect(() => sanitizeScenario(null)).not.toThrow();
    expect(() => sanitizeScenario('x')).not.toThrow();
  });
});

describe('requiresZeroProof', () => {
  it('有小孩或選無酒精時為嚴格模式', () => {
    expect(requiresZeroProof(sanitizeScenario({ guests: { adults: 2, kids: 1 } }))).toBe(true);
    expect(requiresZeroProof(sanitizeScenario({ drinkPreference: 'mocktail' }))).toBe(true);
    expect(requiresZeroProof(sanitizeScenario({}))).toBe(false);
  });
});

describe('looksAlcoholic', () => {
  it('偵測含酒精推薦', () => {
    expect(looksAlcoholic('推薦搭配 Negroni 與紅酒')).toBe(true);
    expect(looksAlcoholic('Pair with a Napa Cabernet wine')).toBe(true);
    expect(looksAlcoholic('おすすめは日本酒です')).toBe(true);
  });
  it('無酒精語境不誤報', () => {
    expect(looksAlcoholic('Virgin Mojito (0.0% ABV) is perfect')).toBe(false);
    expect(looksAlcoholic('Zero-proof shrub and sparkling tea')).toBe(false);
    expect(looksAlcoholic('請避免紅酒與威士忌')).toBe(false);
    expect(looksAlcoholic('')).toBe(false);
  });
});
