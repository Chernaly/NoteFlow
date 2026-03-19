// Common Chinese + English stop words
const STOP_WORDS = new Set([
  // Chinese
  '的', '了', '在', '是', '我', '有', '和', '就', '不', '人', '都', '一', '一个',
  '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好',
  '自己', '这', '他', '她', '它', '们', '那', '里', '为', '来', '对', '于', '与',
  '但', '而', '个', '中', '被', '从', '把', '让', '能', '可以', '所', '以', '之',
  '用', '将', '等', '及', '其', '或', '这个', '那个', '什么', '怎么', '如果',
  '因为', '所以', '但是', '然后', '虽然', '已经', '还', '又', '只', '更', '最',
  '比', '吧', '呢', '啊', '哦', '嗯', '呀',
  // English
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'can', 'shall', 'to', 'of', 'in', 'for',
  'on', 'with', 'at', 'by', 'from', 'as', 'into', 'about', 'like',
  'through', 'after', 'over', 'between', 'out', 'against', 'during',
  'without', 'before', 'under', 'around', 'among', 'and', 'but', 'or',
  'nor', 'not', 'so', 'yet', 'both', 'either', 'neither', 'each',
  'every', 'all', 'any', 'few', 'more', 'most', 'other', 'some',
  'such', 'no', 'only', 'own', 'same', 'than', 'too', 'very',
  'just', 'because', 'if', 'when', 'where', 'how', 'what', 'which',
  'who', 'whom', 'this', 'that', 'these', 'those', 'i', 'me', 'my',
  'we', 'our', 'you', 'your', 'he', 'him', 'his', 'she', 'her',
  'it', 'its', 'they', 'them', 'their',
]);

// Split Chinese text into individual characters and English words
function tokenize(text: string): string[] {
  // Match Chinese characters or English words
  const matches = text.match(/[\u4e00-\u9fff]|[a-zA-Z]{2,}/g);
  if (!matches) return [];
  return matches.map((w) => w.toLowerCase());
}

export interface KeywordStat {
  word: string;
  count: number;
}

export function extractKeywords(text: string, topN = 20): KeywordStat[] {
  const tokens = tokenize(text);
  const freq = new Map<string, number>();
  for (const t of tokens) {
    if (!STOP_WORDS.has(t) && t.length >= 2) {
      freq.set(t, (freq.get(t) || 0) + 1);
    }
  }
  return Array.from(freq.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, topN);
}

export function extractKeywordsFromNotes(
  notes: { content: string }[],
  topN = 20
): KeywordStat[] {
  const allText = notes.map((n) => n.content).join('\n');
  return extractKeywords(allText, topN);
}
