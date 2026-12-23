// AI 侍酒師報告的純函式解析工具（無 React 依賴，供 AiReportViewer 與單元測試共用）

/**
 * 切割 **粗體** 或 「引號」片段（純函式，供測試）
 */
export function splitInlineFormatting(text = '') {
  return text.split(/(\*\*[^*]+\*\*|「[^」]+」)/g).filter((part) => part !== '');
}

/**
 * 將 AI Markdown 報告切分為結構化卡片
 */
export function parseAiReport(rawText = '', currentLang = 'zh-TW') {
  if (!rawText) return [];

  const lines = rawText.split('\n');
  const sections = [];
  let currentSection = null;

  lines.forEach((line) => {
    const trimmed = line.trim();
    // 匹配 ### 或 ## 開頭之標題
    if (trimmed.startsWith('###') || trimmed.startsWith('##')) {
      if (currentSection) {
        sections.push(currentSection);
      }
      const rawTitle = trimmed.replace(/^#+\s*/, '');
      currentSection = {
        rawTitle,
        lines: []
      };
    } else if (currentSection) {
      currentSection.lines.push(line);
    } else if (trimmed) {
      // 標題前若有前言，收錄為引言
      const introTitle =
        currentLang === 'en'
          ? '✨ Sommelier Introduction'
          : currentLang === 'ja'
          ? '✨ ソムリエによる解説・導入'
          : '✨ 侍酒師品味導言';
      currentSection = {
        rawTitle: introTitle,
        isIntro: true,
        lines: [line]
      };
    }
  });

  if (currentSection) {
    sections.push(currentSection);
  }

  return sections;
}

/**
 * 判定卡片類別（純函式，供測試）：先看 AI 輸出固定使用的 emoji，再以三語關鍵字比對。
 * 飲品須在部位之前判斷，避免「侍酒師搭餐推薦」的「推薦」被誤判為部位卡片。
 */
export function classifySection(rawTitle = '') {
  const lower = rawTitle.toLowerCase();
  if (rawTitle.includes('🍽')) return 'cuts';
  if (rawTitle.includes('🥂')) return 'drinks';
  if (rawTitle.includes('🔬')) return 'science';
  if (rawTitle.includes('💡')) return 'etiquette';
  if (/侍酒|搭餐|飲品|ドリンク|ペアリング|ソムリエ|pairing|sommelier|drink/.test(lower)) return 'drinks';
  if (/科學|科学|原理|science|synergy/.test(lower)) return 'science';
  if (/禮儀|提醒|マナー|おもてなし|etiquette|tips|service/.test(lower)) return 'etiquette';
  if (/推薦|部位|火候|火入れ|cut|cooking/.test(lower)) return 'cuts';
  return 'generic';
}
