export interface PsychProfile {
  sentiment: {
    score: number;
    label: "Very Negative" | "Negative" | "Neutral" | "Positive" | "Very Positive";
    detail: string;
    positiveRatio: number;
    negativeRatio: number;
    neutralRatio: number;
  };
  emotionalTone: {
    primary: string;
    secondary: string;
    emotions: { name: string; score: number; color: string; count: number }[];
  };
  personalityTraits: {
    name: string;
    score: number;
    description: string;
    color: string;
    level: "Low" | "Moderate" | "High";
    insight: string;
  }[];
  linguisticMarkers: {
    category: string;
    words: string[];
    count: number;
    significance: string;
    interpretation: string;
  }[];
  cognitiveStyle: {
    label: string;
    description: string;
    score: number;
  };
  vocabularyProfile: {
    richness: number;
    sophistication: "Basic" | "Moderate" | "Advanced";
    topWords: { word: string; count: number }[];
    positiveWords: string[];
    negativeWords: string[];
    sentenceCount: number;
    avgSentenceLength: number;
  };
  communicationStyle: {
    label: "Assertive" | "Passive" | "Expressive" | "Reserved" | "Analytical";
    description: string;
    score: number;
  };
  timeOrientation: {
    past: number;
    present: number;
    future: number;
    dominant: "Past-focused" | "Present-focused" | "Future-focused" | "Balanced";
    interpretation: string;
  };
  psychologicalInsights: {
    title: string;
    detail: string;
    strength: "low" | "medium" | "high";
    valence: "positive" | "neutral" | "negative";
  }[];
  summary: string;
  wordCount: number;
  uniqueWords: number;
  avgWordLength: number;
  analysisDate: string;
}

const EMOTION_LEXICON: Record<string, { emotion: string; valence: number }> = {
  happy: { emotion: "joy", valence: 1 },
  happiness: { emotion: "joy", valence: 1 },
  love: { emotion: "love", valence: 1 },
  loved: { emotion: "love", valence: 1 },
  loving: { emotion: "love", valence: 0.9 },
  great: { emotion: "joy", valence: 0.8 },
  good: { emotion: "joy", valence: 0.6 },
  wonderful: { emotion: "joy", valence: 1 },
  amazing: { emotion: "joy", valence: 1 },
  excellent: { emotion: "joy", valence: 0.9 },
  fantastic: { emotion: "joy", valence: 1 },
  beautiful: { emotion: "joy", valence: 0.9 },
  joy: { emotion: "joy", valence: 1 },
  joyful: { emotion: "joy", valence: 1 },
  hope: { emotion: "optimism", valence: 0.8 },
  hopeful: { emotion: "optimism", valence: 0.8 },
  optimistic: { emotion: "optimism", valence: 0.9 },
  excited: { emotion: "anticipation", valence: 0.9 },
  eager: { emotion: "anticipation", valence: 0.8 },
  looking: { emotion: "anticipation", valence: 0.3 },
  forward: { emotion: "anticipation", valence: 0.3 },
  anxious: { emotion: "anxiety", valence: -0.6 },
  anxiety: { emotion: "anxiety", valence: -0.7 },
  worried: { emotion: "anxiety", valence: -0.7 },
  worry: { emotion: "anxiety", valence: -0.6 },
  nervous: { emotion: "anxiety", valence: -0.6 },
  afraid: { emotion: "fear", valence: -0.8 },
  scared: { emotion: "fear", valence: -0.8 },
  fear: { emotion: "fear", valence: -0.9 },
  frightened: { emotion: "fear", valence: -0.9 },
  terrified: { emotion: "fear", valence: -1 },
  angry: { emotion: "anger", valence: -0.8 },
  anger: { emotion: "anger", valence: -0.8 },
  hate: { emotion: "anger", valence: -0.9 },
  furious: { emotion: "anger", valence: -1 },
  frustrated: { emotion: "anger", valence: -0.7 },
  frustration: { emotion: "anger", valence: -0.7 },
  irritated: { emotion: "anger", valence: -0.6 },
  sad: { emotion: "sadness", valence: -0.7 },
  sadness: { emotion: "sadness", valence: -0.7 },
  depressed: { emotion: "sadness", valence: -1 },
  depression: { emotion: "sadness", valence: -1 },
  unhappy: { emotion: "sadness", valence: -0.7 },
  grief: { emotion: "sadness", valence: -0.9 },
  lonely: { emotion: "sadness", valence: -0.8 },
  loneliness: { emotion: "sadness", valence: -0.8 },
  crying: { emotion: "sadness", valence: -0.7 },
  tears: { emotion: "sadness", valence: -0.5 },
  surprised: { emotion: "surprise", valence: 0.2 },
  shocked: { emotion: "surprise", valence: -0.2 },
  unexpected: { emotion: "surprise", valence: 0 },
  disgusted: { emotion: "disgust", valence: -0.8 },
  disgust: { emotion: "disgust", valence: -0.8 },
  revolting: { emotion: "disgust", valence: -0.9 },
  trust: { emotion: "trust", valence: 0.7 },
  confident: { emotion: "trust", valence: 0.8 },
  confidence: { emotion: "trust", valence: 0.8 },
  reliable: { emotion: "trust", valence: 0.7 },
  proud: { emotion: "pride", valence: 0.7 },
  pride: { emotion: "pride", valence: 0.7 },
  accomplished: { emotion: "pride", valence: 0.8 },
  guilty: { emotion: "shame", valence: -0.7 },
  guilt: { emotion: "shame", valence: -0.7 },
  ashamed: { emotion: "shame", valence: -0.8 },
  shame: { emotion: "shame", valence: -0.8 },
  embarrassed: { emotion: "shame", valence: -0.6 },
  calm: { emotion: "serenity", valence: 0.5 },
  peaceful: { emotion: "serenity", valence: 0.7 },
  peace: { emotion: "serenity", valence: 0.6 },
  relaxed: { emotion: "serenity", valence: 0.6 },
  terrible: { emotion: "sadness", valence: -1 },
  horrible: { emotion: "disgust", valence: -1 },
  bad: { emotion: "sadness", valence: -0.5 },
  pain: { emotion: "sadness", valence: -0.8 },
  painful: { emotion: "sadness", valence: -0.8 },
  loss: { emotion: "sadness", valence: -0.7 },
  care: { emotion: "love", valence: 0.7 },
  caring: { emotion: "love", valence: 0.8 },
  kind: { emotion: "love", valence: 0.7 },
  kindness: { emotion: "love", valence: 0.8 },
  gentle: { emotion: "love", valence: 0.6 },
  strong: { emotion: "trust", valence: 0.6 },
  strength: { emotion: "trust", valence: 0.6 },
  weak: { emotion: "sadness", valence: -0.5 },
  power: { emotion: "pride", valence: 0.5 },
  success: { emotion: "joy", valence: 0.9 },
  successful: { emotion: "joy", valence: 0.9 },
  failure: { emotion: "sadness", valence: -0.8 },
  failed: { emotion: "sadness", valence: -0.8 },
  help: { emotion: "trust", valence: 0.6 },
  helpful: { emotion: "trust", valence: 0.7 },
  hurt: { emotion: "sadness", valence: -0.7 },
  hurting: { emotion: "sadness", valence: -0.7 },
  bored: { emotion: "sadness", valence: -0.3 },
  boredom: { emotion: "sadness", valence: -0.3 },
  content: { emotion: "serenity", valence: 0.5 },
  grateful: { emotion: "joy", valence: 0.8 },
  gratitude: { emotion: "joy", valence: 0.8 },
  thankful: { emotion: "joy", valence: 0.8 },
  appreciate: { emotion: "love", valence: 0.7 },
  missed: { emotion: "sadness", valence: -0.5 },
  missing: { emotion: "sadness", valence: -0.5 },
};

const PERSONALITY_MARKERS: Record<string, { trait: string; words: string[]; invert?: boolean }> = {
  openness: {
    trait: "Openness",
    words: ["imagine", "wonder", "curious", "explore", "creative", "art", "music", "beauty", "fantasy", "novel", "unique", "complex", "idea", "philosophy", "abstract", "discover", "invent", "dream", "innovative", "interesting", "inspire", "vision", "create", "imagine", "imagine"],
  },
  conscientiousness: {
    trait: "Conscientiousness",
    words: ["plan", "organize", "careful", "detail", "schedule", "goal", "achieve", "responsible", "discipline", "structure", "method", "complete", "thorough", "precise", "systematic", "order", "consistent", "focused", "deadline", "priority", "task", "manage", "efficient", "productive"],
  },
  extraversion: {
    trait: "Extraversion",
    words: ["talk", "social", "friend", "party", "fun", "laugh", "exciting", "energetic", "outgoing", "people", "together", "enjoy", "celebrate", "share", "connect", "lively", "enthusiastic", "chat", "group", "meet", "join", "engage", "communicate", "interaction"],
  },
  agreeableness: {
    trait: "Agreeableness",
    words: ["help", "kind", "care", "support", "gentle", "warm", "compassion", "trust", "cooperate", "generous", "forgiving", "understanding", "empathy", "considerate", "friendly", "patient", "sympathetic", "nurture", "listen", "respect", "accept", "agree", "harmonious", "peaceful"],
  },
  neuroticism: {
    trait: "Emotional Stability",
    words: ["stress", "worry", "nervous", "anxious", "panic", "overwhelm", "trouble", "upset", "tense", "fear", "doubt", "unstable", "moody", "irritable", "sensitive", "dramatic", "catastrophe", "disaster", "crisis", "breakdown", "excessive", "ruminate", "obsess"],
    invert: true,
  },
};

const PAST_WORDS = ["was", "were", "had", "did", "used", "went", "said", "thought", "felt", "remembered", "happened", "looked", "came", "saw", "knew", "became", "made", "told", "seemed", "left", "lived", "worked", "tried", "played", "started", "ended", "finished", "missed", "wished", "lost"];
const PRESENT_WORDS = ["is", "are", "have", "do", "feel", "think", "know", "see", "want", "need", "get", "make", "go", "say", "look", "seems", "appears", "believe", "understand", "realize", "enjoy", "love", "hate", "like", "dislike", "matters", "happens", "exists", "works"];
const FUTURE_WORDS = ["will", "shall", "going", "plan", "hope", "expect", "intend", "would", "could", "should", "might", "may", "anticipate", "await", "dream", "wish", "want", "aspire", "aim", "prepare", "ready", "soon", "tomorrow", "eventually", "someday", "later"];

const ASSERTIVE_WORDS = ["definitely", "certainly", "clearly", "absolutely", "believe", "think", "know", "decide", "choose", "direct", "state", "declare", "insist", "assert", "confident"];
const PASSIVE_WORDS = ["maybe", "perhaps", "possibly", "might", "sorry", "apologize", "excuse", "bother", "disturb", "if that's okay", "just", "only", "little", "seem"];
const EXPRESSIVE_WORDS = ["feel", "felt", "emotion", "heart", "soul", "deeply", "intensely", "passionate", "overwhelming", "incredibly", "absolutely", "love", "hate", "amazing", "terrible"];

const STOP_WORDS = new Set(["the", "and", "that", "this", "with", "for", "are", "from", "his", "her", "they", "their", "have", "been", "was", "were", "but", "not", "you", "what", "when", "who", "how", "all", "can", "its", "one", "had", "said", "she", "him", "out", "use", "man", "new", "now", "get", "may", "way", "did", "our", "any", "ago", "your"]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function tokenizeSentences(text: string): string[] {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
}

function computeSentiment(words: string[]): { score: number; positiveRatio: number; negativeRatio: number; neutralRatio: number } {
  let total = 0;
  let positiveCount = 0;
  let negativeCount = 0;
  let matchCount = 0;

  for (const word of words) {
    const entry = EMOTION_LEXICON[word];
    if (entry) {
      total += entry.valence;
      matchCount++;
      if (entry.valence > 0.1) positiveCount++;
      else if (entry.valence < -0.1) negativeCount++;
    }
  }

  const score = matchCount > 0 ? total / matchCount : 0;
  const neutralCount = matchCount - positiveCount - negativeCount;
  const denom = Math.max(matchCount, 1);

  return {
    score,
    positiveRatio: positiveCount / denom,
    negativeRatio: negativeCount / denom,
    neutralRatio: neutralCount / denom,
  };
}

function computeEmotions(words: string[], wordCount: number): { name: string; score: number; color: string; count: number }[] {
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

  const scores: Record<string, number> = {};
  for (const word of words) {
    const entry = EMOTION_LEXICON[word];
    if (entry) {
      scores[entry.emotion] = (scores[entry.emotion] || 0) + 1;
    }
  }

  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      score: Math.min(count / Math.max(wordCount * 0.04, 1), 1),
      color: emotionColors[name] || "#94a3b8",
      count,
    }));
}

function computePersonality(words: string[]): Record<string, number> {
  const scores: Record<string, number> = {};
  for (const [key, marker] of Object.entries(PERSONALITY_MARKERS)) {
    let count = 0;
    for (const w of marker.words) {
      count += words.filter((x) => x === w).length;
    }
    const raw = Math.min(count / (marker.words.length * 0.15), 1);
    const score = marker.invert ? 1 - raw * 0.7 : raw * 0.7;
    scores[key] = Math.max(0.15, Math.min(0.95, 0.3 + score));
  }
  return scores;
}

function detectLinguisticMarkers(words: string[]): PsychProfile["linguisticMarkers"] {
  const checks = [
    {
      category: "Self-Focus (I-language)",
      list: ["i", "me", "my", "myself", "mine"],
      significance: "Reflects self-awareness, introspection, or internal processing.",
      interpretation: "Writers who use 'I' language frequently tend to be more self-aware and personally engaged. In psychology, high self-reference can correlate with both introspection and depression depending on context.",
    },
    {
      category: "Collective Identity (We-language)",
      list: ["we", "us", "our", "ourselves", "ours"],
      significance: "Signals group belonging and shared identity.",
      interpretation: "High 'we' usage suggests the writer identifies strongly with a group — be it family, community, or team — and sees themselves as part of a larger whole.",
    },
    {
      category: "Absolute Thinking",
      list: ["always", "never", "everyone", "nobody", "everything", "nothing", "must", "impossible", "every", "none"],
      significance: "Black-and-white thinking patterns.",
      interpretation: "Absolutist language is a cognitive pattern associated with perfectionism, strong convictions, or in clinical contexts, cognitive distortions common in anxiety and depression.",
    },
    {
      category: "Hedging & Uncertainty",
      list: ["maybe", "perhaps", "possibly", "might", "could", "sometimes", "often", "seem", "appear", "guess", "suppose"],
      significance: "Tentativeness and epistemic humility.",
      interpretation: "Hedging language reflects caution, open-mindedness, or low confidence. It's associated with agreeableness and can also signal social anxiety or imposter syndrome.",
    },
    {
      category: "Negation Patterns",
      list: ["not", "no", "never", "cannot", "won't", "don't", "isn't", "aren't", "didn't", "doesn't", "hadn't", "shouldn't", "wouldn't"],
      significance: "Avoidance, denial, or boundary-setting.",
      interpretation: "Heavy negation can indicate resistance, defensive thinking, or clear boundary awareness. Psycholinguists note that the brain processes negation more slowly — frequent use may reflect mental effort.",
    },
    {
      category: "Intensifiers & Amplifiers",
      list: ["very", "really", "extremely", "incredibly", "absolutely", "totally", "completely", "utterly", "deeply", "highly"],
      significance: "Emotional amplification in expression.",
      interpretation: "Heavy use of intensifiers suggests emotional expressiveness or a tendency to amplify experiences. This can reflect passion, urgency, or a dramatic communication style.",
    },
    {
      category: "Social References",
      list: ["friend", "family", "mother", "father", "sister", "brother", "people", "someone", "everyone", "person", "child", "children", "partner", "husband", "wife"],
      significance: "Relationship focus and social orientation.",
      interpretation: "A high density of social words suggests the writer is relationship-oriented and frames their world through interpersonal connections — a hallmark of agreeableness.",
    },
    {
      category: "Cognitive Processing",
      list: ["think", "know", "consider", "realize", "understand", "believe", "feel", "wonder", "reflect", "remember", "imagine", "notice", "assume"],
      significance: "Active internal mental processing.",
      interpretation: "Cognitive process words indicate a thoughtful, reflective communicator who actively examines their own thinking — a marker of introspection and analytical depth.",
    },
  ];

  return checks
    .map((c) => {
      const found = words.filter((w) => c.list.includes(w));
      return {
        category: c.category,
        words: [...new Set(found)],
        count: found.length,
        significance: c.significance,
        interpretation: c.interpretation,
      };
    })
    .filter((m) => m.count > 0);
}

function getCognitiveStyle(words: string[]): PsychProfile["cognitiveStyle"] {
  const analytical = words.filter((w) =>
    ["because", "therefore", "however", "although", "analyze", "consider", "reason", "logic", "cause", "effect", "evidence", "data", "conclude", "argument", "premise"].includes(w)
  ).length;
  const narrative = words.filter((w) =>
    ["then", "after", "before", "story", "happened", "felt", "remember", "imagine", "dream", "thought", "experience", "moment", "time", "suddenly", "eventually"].includes(w)
  ).length;
  const concrete = words.filter((w) =>
    ["specific", "exactly", "precise", "clear", "certain", "definite", "actual", "real", "fact", "number", "result", "detail"].includes(w)
  ).length;

  const max = Math.max(analytical, narrative, concrete, 1);
  const score = analytical / max;

  if (analytical >= narrative && analytical >= concrete) {
    return { label: "Analytical", description: "Reasoning through cause-effect logic and structured arguments.", score };
  } else if (narrative >= analytical && narrative >= concrete) {
    return { label: "Narrative", description: "Processing experience through story, feeling, and personal meaning.", score: 1 - score };
  } else {
    return { label: "Pragmatic", description: "Grounded in concrete facts, specifics, and real-world outcomes.", score: 0.5 };
  }
}

function getVocabularyProfile(words: string[], rawText: string): PsychProfile["vocabularyProfile"] {
  const uniqueCount = new Set(words).size;
  const richness = wordCount > 0 ? uniqueCount / words.length : 0;

  const SOPHISTICATED_WORDS = new Set(["analyze", "perspective", "nuanced", "profound", "intrinsic", "inherent", "fundamental", "philosophical", "psychological", "cognitive", "empirical", "subjective", "objective", "paradox", "ambivalent", "resilience", "articulate", "deliberate", "manifest", "transcend", "illuminate"]);
  const sophisticatedCount = words.filter((w) => SOPHISTICATED_WORDS.has(w)).length;
  const sophistication: "Basic" | "Moderate" | "Advanced" =
    sophisticatedCount >= 3 || (richness > 0.75 && words.length > 30) ? "Advanced"
    : richness > 0.55 ? "Moderate"
    : "Basic";

  const freq: Record<string, number> = {};
  for (const w of words) {
    if (!STOP_WORDS.has(w)) freq[w] = (freq[w] || 0) + 1;
  }
  const topWords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([word, count]) => ({ word, count }));

  const positiveWords = words.filter((w) => {
    const e = EMOTION_LEXICON[w];
    return e && e.valence > 0.3;
  });
  const negativeWords = words.filter((w) => {
    const e = EMOTION_LEXICON[w];
    return e && e.valence < -0.3;
  });

  const sentences = tokenizeSentences(rawText);
  const sentenceCount = sentences.length;
  const avgSentenceLength = sentenceCount > 0 ? Math.round(words.length / sentenceCount) : 0;

  return {
    richness: parseFloat(richness.toFixed(2)),
    sophistication,
    topWords,
    positiveWords: [...new Set(positiveWords)].slice(0, 8),
    negativeWords: [...new Set(negativeWords)].slice(0, 8),
    sentenceCount,
    avgSentenceLength,
  };
}

function getCommunicationStyle(words: string[]): PsychProfile["communicationStyle"] {
  const assertive = words.filter((w) => ASSERTIVE_WORDS.includes(w)).length;
  const passive = words.filter((w) => PASSIVE_WORDS.includes(w)).length;
  const expressive = words.filter((w) => EXPRESSIVE_WORDS.includes(w)).length;

  const max = Math.max(assertive, passive, expressive, 1);

  if (assertive === max && assertive > 1) {
    return { label: "Assertive", description: "Direct, self-assured communication with clear conviction.", score: assertive / max };
  } else if (expressive === max && expressive > 1) {
    return { label: "Expressive", description: "Emotionally rich and feeling-driven communication style.", score: expressive / max };
  } else if (passive === max && passive > 1) {
    return { label: "Passive", description: "Tentative, cautious language with frequent hedging.", score: passive / max };
  } else {
    return { label: "Reserved", description: "Neutral and measured — neither strongly assertive nor passive.", score: 0.5 };
  }
}

function getTimeOrientation(words: string[]): PsychProfile["timeOrientation"] {
  const past = words.filter((w) => PAST_WORDS.includes(w)).length;
  const present = words.filter((w) => PRESENT_WORDS.includes(w)).length;
  const future = words.filter((w) => FUTURE_WORDS.includes(w)).length;
  const total = Math.max(past + present + future, 1);

  const pastR = past / total;
  const presentR = present / total;
  const futureR = future / total;

  const maxVal = Math.max(pastR, presentR, futureR);
  const diff = maxVal - (total > 0 ? Math.min(pastR, presentR, futureR) : 0);

  let dominant: PsychProfile["timeOrientation"]["dominant"] = "Balanced";
  if (diff > 0.2) {
    if (pastR === maxVal) dominant = "Past-focused";
    else if (presentR === maxVal) dominant = "Present-focused";
    else dominant = "Future-focused";
  }

  const interpretationMap: Record<string, string> = {
    "Past-focused": "A retrospective orientation — the writer tends to reflect on what has happened, which can indicate nostalgia, rumination, or a learning mindset.",
    "Present-focused": "A here-and-now focus — the writer is grounded in current experience, suggesting mindfulness or immediate engagement with life.",
    "Future-focused": "Forward-looking language — the writer is planning, hoping, or anticipating. This often correlates with optimism and goal-directed thinking.",
    "Balanced": "The writer spans past, present, and future relatively evenly — a sign of temporal flexibility and integrated thinking.",
  };

  return {
    past: parseFloat(pastR.toFixed(2)),
    present: parseFloat(presentR.toFixed(2)),
    future: parseFloat(futureR.toFixed(2)),
    dominant,
    interpretation: interpretationMap[dominant],
  };
}

function generatePsychologicalInsights(
  profile: Omit<PsychProfile, "psychologicalInsights" | "summary" | "analysisDate">
): PsychProfile["psychologicalInsights"] {
  const insights: PsychProfile["psychologicalInsights"] = [];

  const highTraits = profile.personalityTraits.filter((t) => t.score > 0.65);
  const lowTraits = profile.personalityTraits.filter((t) => t.score < 0.4);

  if (highTraits.length > 0) {
    insights.push({
      title: `Dominant Trait: ${highTraits[0].name}`,
      detail: `${highTraits[0].name} is your most expressed dimension. ${highTraits[0].insight}`,
      strength: "high",
      valence: "positive",
    });
  }

  if (lowTraits.length > 0) {
    insights.push({
      title: `Lower Expression: ${lowTraits[0].name}`,
      detail: `${lowTraits[0].name} shows lower expression in this text. This may reflect the context of writing rather than a fixed trait.`,
      strength: "low",
      valence: "neutral",
    });
  }

  const negMarker = profile.linguisticMarkers.find((m) => m.category === "Negation Patterns");
  if (negMarker && negMarker.count > 3) {
    insights.push({
      title: "High Negation Activity",
      detail: `${negMarker.count} negation words detected. This level of negation may signal boundary-setting, resistance, or a strong preference to define things by what they are not.`,
      strength: "medium",
      valence: "neutral",
    });
  }

  const absoluteMarker = profile.linguisticMarkers.find((m) => m.category === "Absolute Thinking");
  if (absoluteMarker && absoluteMarker.count > 2) {
    insights.push({
      title: "Black-and-White Thinking Detected",
      detail: "All-or-nothing language appears frequently. While this can signal conviction, it may also reflect cognitive rigidity or heightened stress.",
      strength: "medium",
      valence: "negative",
    });
  }

  if (profile.timeOrientation.dominant === "Past-focused" && profile.sentiment.score < 0) {
    insights.push({
      title: "Retrospective Negative Framing",
      detail: "The combination of past-tense focus and negative sentiment may suggest rumination — replaying difficult events. Mindfulness and forward-reframing exercises may be beneficial.",
      strength: "high",
      valence: "negative",
    });
  }

  if (profile.timeOrientation.dominant === "Future-focused" && profile.sentiment.score > 0) {
    insights.push({
      title: "Optimistic Forward Orientation",
      detail: "Future-focused language paired with positive sentiment is a strong marker of resilience and goal-directed optimism.",
      strength: "high",
      valence: "positive",
    });
  }

  if (profile.vocabularyProfile.richness > 0.7) {
    insights.push({
      title: "High Vocabulary Diversity",
      detail: `A type-token ratio of ${(profile.vocabularyProfile.richness * 100).toFixed(0)}% suggests a rich, varied vocabulary — often associated with higher verbal intelligence and expressive depth.`,
      strength: "medium",
      valence: "positive",
    });
  }

  if (profile.communicationStyle.label === "Expressive") {
    insights.push({
      title: "Emotionally Expressive Communicator",
      detail: "This writer leads with feeling rather than fact. Emotion is the primary channel of meaning-making, which reflects empathy and interpersonal warmth.",
      strength: "medium",
      valence: "positive",
    });
  }

  return insights.slice(0, 5);
}

let wordCount = 0;

export function analyzeText(rawText: string): PsychProfile {
  const words = tokenize(rawText);
  wordCount = words.length;
  const uniqueWords = new Set(words).size;
  const avgWordLength = wordCount > 0 ? words.reduce((s, w) => s + w.length, 0) / wordCount : 0;

  const sentimentData = computeSentiment(words);
  const emotionList = computeEmotions(words, wordCount);
  const personalityMap = computePersonality(words);

  const sentimentLabel = (score: number): PsychProfile["sentiment"]["label"] => {
    if (score >= 0.6) return "Very Positive";
    if (score >= 0.2) return "Positive";
    if (score > -0.2) return "Neutral";
    if (score > -0.6) return "Negative";
    return "Very Negative";
  };

  const sentimentDetailMap: Record<string, string> = {
    "Very Positive": "Your writing radiates warmth and optimism — a deeply positive emotional register.",
    Positive: "Your language leans toward constructive, uplifting expression.",
    Neutral: "Your emotional expression is balanced and measured.",
    Negative: "Undercurrents of difficulty or discomfort are present in your writing.",
    "Very Negative": "Your writing carries significant emotional weight and distress.",
  };

  const label = sentimentLabel(sentimentData.score);

  const traitInsights: Record<string, string> = {
    Openness: "Creative curiosity and receptiveness to new ideas appear strongly in this text.",
    Conscientiousness: "Organization, discipline, and goal-directed thinking come through clearly.",
    Extraversion: "Social energy and outward engagement are prominent themes.",
    Agreeableness: "Warmth, empathy, and cooperative values are at the forefront.",
    "Emotional Stability": "Emotional regulation and resilience appear well-expressed.",
  };

  const traitLevels = [
    { key: "openness", name: "Openness", description: "Creative curiosity and interest in new ideas.", color: "#c084fc" },
    { key: "conscientiousness", name: "Conscientiousness", description: "Organization, discipline, and goal-orientation.", color: "#60a5fa" },
    { key: "extraversion", name: "Extraversion", description: "Social energy and outward engagement.", color: "#facc15" },
    { key: "agreeableness", name: "Agreeableness", description: "Cooperation, warmth, and empathy.", color: "#34d399" },
    { key: "neuroticism", name: "Emotional Stability", description: "Resilience and emotional regulation.", color: "#f472b6" },
  ].map((t) => {
    const score = personalityMap[t.key] ?? 0.3;
    const level: "Low" | "Moderate" | "High" = score > 0.65 ? "High" : score > 0.4 ? "Moderate" : "Low";
    return {
      name: t.name,
      score,
      description: t.description,
      color: t.color,
      level,
      insight: traitInsights[t.name] || "",
    };
  });

  const linguisticMarkers = detectLinguisticMarkers(words);
  const cognitiveStyle = getCognitiveStyle(words);
  const vocabularyProfile = getVocabularyProfile(words, rawText);
  const communicationStyle = getCommunicationStyle(words);
  const timeOrientation = getTimeOrientation(words);

  const topEmotion = emotionList[0]?.name || "Neutral";
  const secondEmotion = emotionList[1]?.name || "Balanced";

  const partialProfile = {
    sentiment: {
      score: sentimentData.score,
      label,
      detail: sentimentDetailMap[label] || "",
      positiveRatio: sentimentData.positiveRatio,
      negativeRatio: sentimentData.negativeRatio,
      neutralRatio: sentimentData.neutralRatio,
    },
    emotionalTone: { primary: topEmotion, secondary: secondEmotion, emotions: emotionList },
    personalityTraits: traitLevels,
    linguisticMarkers,
    cognitiveStyle,
    vocabularyProfile,
    communicationStyle,
    timeOrientation,
    wordCount,
    uniqueWords,
    avgWordLength: parseFloat(avgWordLength.toFixed(1)),
    summary: "",
    analysisDate: new Date().toLocaleString(),
  };

  const psychologicalInsights = generatePsychologicalInsights(partialProfile);
  const summary = generateSummary(label, topEmotion, traitLevels, cognitiveStyle.label, wordCount, timeOrientation.dominant, communicationStyle.label);

  return { ...partialProfile, psychologicalInsights, summary };
}

function generateSummary(
  sentiment: string,
  topEmotion: string,
  traits: PsychProfile["personalityTraits"],
  cogStyle: string,
  wc: number,
  timeOrient: string,
  commStyle: string
): string {
  const sorted = [...traits].sort((a, b) => b.score - a.score);
  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];

  const parts: string[] = [];
  parts.push(`This ${wc}-word sample carries a ${sentiment.toLowerCase()} emotional register, with ${topEmotion.toLowerCase()} as the dominant emotional signal.`);
  if (highest) {
    parts.push(`${highest.name} stands out as the strongest personality dimension — ${highest.description.toLowerCase()}`);
  }
  if (lowest && lowest.score < 0.4) {
    parts.push(`${lowest.name} is expressed less prominently in this text.`);
  }
  parts.push(`The writer communicates in a ${commStyle.toLowerCase()} style with a ${cogStyle.toLowerCase()} cognitive approach, and their language shows a ${timeOrient.toLowerCase()} orientation.`);
  return parts.join(" ");
}
