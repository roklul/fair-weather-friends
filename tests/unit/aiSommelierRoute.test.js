import { describe, it, expect, vi, afterEach } from 'vitest';
import { POST } from '../../src/app/api/ai-sommelier/route';

const call = (body) => POST({ json: async () => body });

describe('AI 侍酒師 API 金鑰保護', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('金鑰含非法字元時直接回 400，不呼叫 OpenAI', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const res = await call({ apiKey: 'sk-FAKE123\nTAIL456' });

    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('例外訊息含金鑰時，回應與紀錄都不帶出', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Bearer sk-FAKE123 is invalid')));
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});

    const res = await call({ apiKey: 'sk-FAKE123', currentLang: 'en' });
    const data = await res.json();

    expect(res.status).toBe(500);
    expect(data.error).not.toContain('sk-FAKE123');
    expect(JSON.stringify(log.mock.calls)).not.toContain('sk-FAKE123');
  });

  it('不轉傳 OpenAI 的原始錯誤訊息', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({ error: { message: 'key sk-FA***123 not allowed' } }),
    }));

    const res = await call({ apiKey: 'sk-proj-abc_DEF-123' });
    const data = await res.json();

    expect(res.status).toBe(403);
    expect(data.error).not.toContain('sk-');
  });
});
