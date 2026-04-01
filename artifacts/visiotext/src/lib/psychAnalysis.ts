export interface PsychProfile {
  sentiment: {
    score: number;
    label: "Very Negative" | "Negative" | "Neutral" | "Positive" | "Very Positive";
    detail: string;
  };
  emotionalTone: {
    primary: string;
    secondary: string;
    emotions: { name: string; score: number; color: string }[];
  };
  personalityTraits: {
    name: string;
    score: number;
    description: string;
    color: string;
  }[];
  linguisticMarkers: {
    category: string;
    words: string[];
    significance: string;
  }[];
  cognitiveStyle: {
    label: string;
    description: string;
    score: number;
  };
  summary: string;
  wordCount: number;
  uniqueWords: number;
  avgWordLength: number;
}

const EMOTION_LEXICON: Record<string, { emotion: string; valence: number }> = {
  happy: { emotion: "joy", valence: 1 },
  love: { emotion: "love", valence: 1 },
  great: { emotion: "joy", valence: 0.8 },
  good: { emotion: "joy", valence: 0.6 },
  wonderful: { emotion: "joy", valence: 1 },
  amazing: { emotion: "joy", valence: 1 },
  excellent: { emotion: "joy", valence: 0.9 },
  fantastic: { emotion: "joy", valence: 1 },
  beautiful: { emotion: "joy", valence: 0.9 },
  hope: { emotion: "optimism", valence: 0.8 },
  excited: { emotion: "anticipation", valence: 0.9 },
  eager: { emotion: "anticipation", valence: 0.8 },
  anxious: { emotion: "anxiety", valence: -0.6 },
  worried: { emotion: "anxiety", valence: -0.7 },
  afraid: { emotion: "fear", valence: -0.8 },
  scared: { emotion: "fear", valence: -0.8 },
  fear: { emotion: "fear", valence: -0.9 },
  angry: { emotion: "anger", valence: -0.8 },
  hate: { emotion: "anger", valence: -0.9 },
  furious: { emotion: "anger", valence: -1 },
  frustrated: { emotion: "anger", valence: -0.7 },
  sad: { emotion: "sadness", valence: -0.7 },
  depressed: { emotion: "sadness", valence: -1 },
  unhappy: { emotion: "sadness", valence: -0.7 },
  grief: { emotion: "sadness", valence: -0.9 },
  lonely: { emotion: "sadness", valence: -0.8 },
  surprised: { emotion: "surprise", valence: 0.2 },
  shocked: { emotion: "surprise", valence: -0.2 },
  disgusted: { emotion: "disgust", valence: -0.8 },
  trust: { emotion: "trust", valence: 0.7 },
  confident: { emotion: "trust", valence: 0.8 },
  proud: { emotion: "pride", valence: 0.7 },
  guilty: { emotion: "shame", valence: -0.7 },
  ashamed: { emotion: "shame", valence: -0.8 },
  calm: { emotion: "serenity", valence: 0.5 },
  peaceful: { emotion: "serenity", valence: 0.7 },
  terrible: { emotion: "sadness", valence: -1 },
  horrible: { emotion: "disgust", valence: -1 },
  bad: { emotion: "sadness", valence: -0.5 },
  pain: { emotion: "sadness", valence: -0.8 },
  loss: { emotion: "sadness", valence: -0.7 },
  care: { emotion: "love", valence: 0.7 },
  kind: { emotion: "love", valence: 0.7 },
  gentle: { emotion: "love", valence: 0.6 },
  strong: { emotion: "trust", valence: 0.6 },
  weak: { emotion: "sadness", valence: -0.5 },
  power: { emotion: "pride", valence: 0.5 },
  success: { emotion: "joy", valence: 0.9 },
  failure: { emotion: "sadness", valence: -0.8 },
  help: { emotion: "trust", valence: 0.6 },
  hurt: { emotion: "sadness", valence: -0.7 },
};

const PERSONALITY_MARKERS: Record<string, { trait: string; words: string[] }> = {
  openness: {
    trait: "Openness",
    words: ["imagine", "wonder", "curious", "explore", "creative", "art", "music", "beauty", "fantasy", "novel", "unique", "complex", "idea", "philosophy", "abstract", "discover", "invent"],
  },
  conscientiousness: {
    trait: "Conscientiousness",
    words: ["plan", "organize", "careful", "detail", "schedule", "goal", "achieve", "responsible", "discipline", "structure", "method", "complete", "thorough", "precise", "systematic", "order"],
  },
  extraversion: {
    trait: "Extraversion",
    words: ["talk", "social", "friend", "party", "fun", "laugh", "exciting", "energetic", "outgoing", "people", "together", "enjoy", "celebrate", "share", "connect", "lively", "enthusiastic"],
  },
  agreeableness: {
    trait: "Agreeableness",
    words: ["help", "kind", "care", "support", "gentle", "warm", "compassion", "trust", "cooperate", "generous", "forgiving", "understanding", "empathy", "considerate", "friendly", "patient"],
  },
  neuroticism: {
    trait: "Emotional Stability",
    words: ["stress", "worry", "nervous", "anxious", "panic", "overwhelm", "trouble", "upset", "tense", "fear", "doubt", "unstable", "moody", "irritable", "sensitive", "dramatic"],
    invert: true,
  } as any,
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function computeSentiment(words: string[]): number {
  let total = 0;
  let count = 0;
  for (const word of words) {
    const entry = EMOTION_LEXICON[word];
    if (entry) {
      total += entry.valence;
      count++;
    }
  }
  return count > 0 ? total / count : 0;
}

function computeEmotions(words: string[]): Record<string, number> {
  const scores: Record<string, number> = {};
  for (const word of words) {
    const entry = EMOTION_LEXICON[word];
    if (entry) {
      scores[entry.emotion] = (scores[entry.emotion] || 0) + 1;
    }
  }
  return scores;
}

function computePersonality(words: string[]): Record<string, number> {
  const wordSet = new Set(words);
  const scores: Record<string, number> = {};
  for (const [key, marker] of Object.entries(PERSONALITY_MARKERS)) {
    let count = 0;
    for (const w of marker.words) {
      if (wordSet.has(w) || words.filter((x) => x === w).length > 0) count++;
    }
    const raw = Math.min(count / marker.words.length, 1);
    const score = (marker as any).invert ? 1 - raw * 3 : raw * 3;
    scores[key] = Math.max(0, Math.min(1, 0.3 + score * 0.7));
  }
  return scores;
}

function detectLinguisticMarkers(words: string[], text: string): PsychProfile["linguisticMarkers"] {
  const firstPersonSingular = words.filter((w) => ["i", "me", "my", "myself", "mine"].includes(w));
  const firstPersonPlural = words.filter((w) => ["we", "us", "our", "ourselves"].includes(w));
  const absoluteWords = words.filter((w) => ["always", "never", "everyone", "nobody", "everything", "nothing", "must", "should", "impossible"].includes(w));
  const tentativeWords = words.filter((w) => ["maybe", "perhaps", "possibly", "might", "could", "sometimes", "often"].includes(w));
  const negationWords = words.filter((w) => ["not", "no", "never", "cannot", "won't", "don't", "isn't", "aren't"].includes(w));

  const markers: PsychProfile["linguisticMarkers"] = [];

  if (firstPersonSingular.length > 0) {
    markers.push({
      category: "Self-Focus",
      words: [...new Set(firstPersonSingular)],
      significance: "High use of 'I' language may reflect self-awareness or internal focus.",
    });
  }
  if (firstPersonPlural.length > 0) {
    markers.push({
      category: "Collective Thinking",
      words: [...new Set(firstPersonPlural)],
      significance: "Use of 'we' language suggests group identity and social connection.",
    });
  }
  if (absoluteWords.length > 0) {
    markers.push({
      category: "Absolute Thinking",
      words: [...new Set(absoluteWords)],
      significance: "All-or-nothing words may indicate cognitive rigidity or strong conviction.",
    });
  }
  if (tentativeWords.length > 0) {
    markers.push({
      category: "Hedging Language",
      words: [...new Set(tentativeWords)],
      significance: "Tentative language reflects uncertainty, cautiousness, or humility.",
    });
  }
  if (negationWords.length > 0) {
    markers.push({
      category: "Negation Patterns",
      words: [...new Set(negationWords)],
      significance: "Frequent negation may signal avoidance, denial, or defensive thinking.",
    });
  }

  return markers;
}

function getCognitiveStyle(words: string[], sentimentScore: number): PsychProfile["cognitiveStyle"] {
  const analytical = words.filter((w) =>
    ["because", "therefore", "however", "although", "analyze", "consider", "reason", "logic", "cause", "effect", "evidence", "data"].includes(w)
  ).length;
  const narrative = words.filter((w) =>
    ["then", "after", "before", "story", "happened", "felt", "remember", "imagine", "dream", "thought"].includes(w)
  ).length;
  const concrete = words.filter((w) =>
    ["specific", "exactly", "precise", "clear", "certain", "definite", "actual", "real", "fact"].includes(w)
  ).length;

  const total = analytical + narrative + concrete;
  const score = total > 0 ? analytical / total : 0.5;

  if (score > 0.5) {
    return { label: "Analytical", description: "You tend to reason logically and seek cause-effect explanations.", score };
  } else if (narrative > analytical && narrative > concrete) {
    return { label: "Narrative", description: "You process experience through storytelling and personal meaning-making.", score: 1 - score };
  } else {
    return { label: "Pragmatic", description: "You focus on concrete realities and practical outcomes.", score: 0.5 };
  }
}

export function analyzeText(rawText: string): PsychProfile {
  const words = tokenize(rawText);
  const wordCount = words.length;
  const uniqueWords = new Set(words).size;
  const avgWordLength = wordCount > 0 ? words.reduce((s, w) => s + w.length, 0) / wordCount : 0;

  const sentimentScore = computeSentiment(words);
  const emotionMap = computeEmotions(words);
  const personalityMap = computePersonality(words);

  const sentimentLabel = (score: number): PsychProfile["sentiment"]["label"] => {
    if (score >= 0.6) return "Very Positive";
    if (score >= 0.2) return "Positive";
    if (score > -0.2) return "Neutral";
    if (score > -0.6) return "Negative";
    return "Very Negative";
  };

  const sentimentDetail = (label: string) => {
    const map: Record<string, string> = {
      "Very Positive": "Your writing radiates warmth and optimism — a deeply positive emotional register.",
      Positive: "Your language leans toward constructive, uplifting expression.",
      Neutral: "Your emotional expression is balanced and measured.",
      Negative: "Undercurrents of difficulty or discomfort are present in your writing.",
      "Very Negative": "Your writing carries significant emotional weight and distress.",
    };
    return map[label] || "";
  };

  const label = sentimentLabel(sentimentScore);

  const emotionColors: Record<string, string> = {
    joy: "#facc15",
    love: "#f472b6",
    optimism: "#34d399",
    anticipation: "#60a5fa",
    anxiety: "#fb923c",
    fear: "#f87171",
    anger: "#ef4444",
    sadness: "#818cf8",
    surprise: "#c084fc",
    disgust: "#a3e635",
    trust: "#2dd4bf",
    pride: "#fbbf24",
    shame: "#94a3b8",
    serenity: "#67e8f9",
  };

  const sortedEmotions = Object.entries(emotionMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      score: Math.min(count / Math.max(wordCount * 0.05, 1), 1),
      color: emotionColors[name] || "#94a3b8",
    }));

  const personalityTraits = [
    { key: "openness", name: "Openness", description: "Creative curiosity and interest in new ideas.", color: "#c084fc" },
    { key: "conscientiousness", name: "Conscientiousness", description: "Organization, discipline, and goal-orientation.", color: "#60a5fa" },
    { key: "extraversion", name: "Extraversion", description: "Social energy and outward engagement.", color: "#facc15" },
    { key: "agreeableness", name: "Agreeableness", description: "Cooperation, warmth, and empathy.", color: "#34d399" },
    { key: "neuroticism", name: "Emotional Stability", description: "Resilience and emotional regulation.", color: "#f472b6" },
  ].map((t) => ({
    name: t.name,
    score: personalityMap[t.key] ?? 0.3,
    description: t.description,
    color: t.color,
  }));

  const linguisticMarkers = detectLinguisticMarkers(words, rawText);
  const cognitiveStyle = getCognitiveStyle(words, sentimentScore);

  const topEmotion = sortedEmotions[0]?.name || "Neutral";
  const secondEmotion = sortedEmotions[1]?.name || "Balanced";

  const summary = generateSummary(label, topEmotion, personalityTraits, cognitiveStyle.label, wordCount);

  return {
    sentiment: { score: sentimentScore, label, detail: sentimentDetail(label) },
    emotionalTone: { primary: topEmotion, secondary: secondEmotion, emotions: sortedEmotions },
    personalityTraits,
    linguisticMarkers,
    cognitiveStyle,
    summary,
    wordCount,
    uniqueWords,
    avgWordLength: parseFloat(avgWordLength.toFixed(1)),
  };
}

function generateSummary(
  sentiment: string,
  topEmotion: string,
  traits: PsychProfile["personalityTraits"],
  cogStyle: string,
  wordCount: number
): string {
  const sorted = [...traits].sort((a, b) => b.score - a.score);
  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];

  const parts: string[] = [];
  parts.push(`This ${wordCount}-word sample reveals a ${sentiment.toLowerCase()} emotional register with a dominant ${topEmotion.toLowerCase()} tone.`);
  if (highest) {
    parts.push(`${highest.name} stands out as a key personality dimension — ${highest.description.toLowerCase()}`);
  }
  if (lowest && lowest.score < 0.4) {
    parts.push(`${lowest.name} scores lower, suggesting this may be an area of growth or contrast.`);
  }
  parts.push(`The writer's cognitive style appears to be ${cogStyle.toLowerCase()}, shaping how they frame and communicate experience.`);
  return parts.join(" ");
}
