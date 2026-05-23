import { PsychProfile } from "./psychAnalysis";

export function downloadJSON(profile: PsychProfile, extractedText: string) {
  const data = {
    analysisDate: profile.analysisDate,
    extractedText,
    summary: profile.summary,
    sentiment: profile.sentiment,
    emotionalTone: profile.emotionalTone,
    personalityTraits: profile.personalityTraits,
    linguisticMarkers: profile.linguisticMarkers,
    cognitiveStyle: profile.cognitiveStyle,
    communicationStyle: profile.communicationStyle,
    timeOrientation: profile.timeOrientation,
    vocabularyProfile: profile.vocabularyProfile,
    psychologicalInsights: profile.psychologicalInsights,
    stats: {
      wordCount: profile.wordCount,
      uniqueWords: profile.uniqueWords,
      avgWordLength: profile.avgWordLength,
    },
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  triggerDownload(blob, `visiotext-analysis-${dateSlug()}.json`);
}

export function downloadTextReport(profile: PsychProfile, extractedText: string) {
  const lines: string[] = [];
  const hr = "─".repeat(60);

  lines.push("VISIOTEXT PSYCHOLOGY ANALYZER — FULL REPORT");
  lines.push(`Generated: ${profile.analysisDate}`);
  lines.push(hr);

  lines.push("\n📝 ANALYZED TEXT");
  lines.push(extractedText.trim());

  lines.push(`\n📊 TEXT STATISTICS`);
  lines.push(`  Word Count:          ${profile.wordCount}`);
  lines.push(`  Unique Words:        ${profile.uniqueWords}`);
  lines.push(`  Avg Word Length:     ${profile.avgWordLength} chars`);
  lines.push(`  Sentence Count:      ${profile.vocabularyProfile.sentenceCount}`);
  lines.push(`  Avg Sentence Len:    ${profile.vocabularyProfile.avgSentenceLength} words`);
  lines.push(`  Vocabulary Richness: ${(profile.vocabularyProfile.richness * 100).toFixed(0)}%`);
  lines.push(`  Sophistication:      ${profile.vocabularyProfile.sophistication}`);

  lines.push(`\n🧠 PSYCHOLOGICAL SUMMARY`);
  lines.push(profile.summary);

  lines.push(`\n💬 SENTIMENT ANALYSIS`);
  lines.push(`  Overall:    ${profile.sentiment.label} (score: ${profile.sentiment.score.toFixed(2)})`);
  lines.push(`  Positive:   ${(profile.sentiment.positiveRatio * 100).toFixed(0)}%`);
  lines.push(`  Negative:   ${(profile.sentiment.negativeRatio * 100).toFixed(0)}%`);
  lines.push(`  Detail: ${profile.sentiment.detail}`);

  lines.push(`\n🎭 EMOTIONAL TONE`);
  lines.push(`  Primary:   ${profile.emotionalTone.primary}`);
  lines.push(`  Secondary: ${profile.emotionalTone.secondary}`);
  for (const e of profile.emotionalTone.emotions) {
    const bar = "█".repeat(Math.round(e.score * 10)) + "░".repeat(10 - Math.round(e.score * 10));
    lines.push(`  ${e.name.padEnd(14)} ${bar}  ${Math.round(e.score * 100)}%  (${e.count} occurrences)`);
  }

  lines.push(`\n👤 PERSONALITY PROFILE (Big Five)`);
  for (const t of profile.personalityTraits) {
    const bar = "█".repeat(Math.round(t.score * 10)) + "░".repeat(10 - Math.round(t.score * 10));
    lines.push(`  ${t.name.padEnd(22)} ${bar}  ${Math.round(t.score * 100)}%  [${t.level}]`);
    lines.push(`    ${t.description}`);
  }

  lines.push(`\n🗣️ COMMUNICATION & COGNITIVE STYLE`);
  lines.push(`  Communication: ${profile.communicationStyle.label} — ${profile.communicationStyle.description}`);
  lines.push(`  Cognitive:     ${profile.cognitiveStyle.label} — ${profile.cognitiveStyle.description}`);

  lines.push(`\n⏳ TIME ORIENTATION`);
  lines.push(`  Dominant: ${profile.timeOrientation.dominant}`);
  const tBar = (v: number) => "█".repeat(Math.round(v * 10)) + "░".repeat(10 - Math.round(v * 10));
  lines.push(`  Past     ${tBar(profile.timeOrientation.past)}  ${(profile.timeOrientation.past * 100).toFixed(0)}%`);
  lines.push(`  Present  ${tBar(profile.timeOrientation.present)}  ${(profile.timeOrientation.present * 100).toFixed(0)}%`);
  lines.push(`  Future   ${tBar(profile.timeOrientation.future)}  ${(profile.timeOrientation.future * 100).toFixed(0)}%`);
  lines.push(`  ${profile.timeOrientation.interpretation}`);

  lines.push(`\n🔍 LINGUISTIC MARKERS`);
  for (const m of profile.linguisticMarkers) {
    lines.push(`  ${m.category} (${m.count} occurrences)`);
    lines.push(`    Words: ${m.words.slice(0, 6).join(", ")}`);
    lines.push(`    Meaning: ${m.significance}`);
    lines.push(`    Insight: ${m.interpretation}`);
  }

  lines.push(`\n💡 PSYCHOLOGICAL INSIGHTS`);
  for (const insight of profile.psychologicalInsights) {
    lines.push(`  ▸ ${insight.title}`);
    lines.push(`    ${insight.detail}`);
  }

  lines.push(`\n📚 VOCABULARY PROFILE`);
  if (profile.vocabularyProfile.topWords.length > 0) {
    lines.push(`  Top Words: ${profile.vocabularyProfile.topWords.map((w) => `${w.word}(${w.count})`).join(", ")}`);
  }
  if (profile.vocabularyProfile.positiveWords.length > 0) {
    lines.push(`  Positive Words: ${profile.vocabularyProfile.positiveWords.join(", ")}`);
  }
  if (profile.vocabularyProfile.negativeWords.length > 0) {
    lines.push(`  Negative Words: ${profile.vocabularyProfile.negativeWords.join(", ")}`);
  }

  lines.push(`\n${hr}`);
  lines.push("VisioText Psychology Analyzer — for educational purposes only, not a clinical tool.");

  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  triggerDownload(blob, `visiotext-report-${dateSlug()}.txt`);
}

export function printReport() {
  window.print();
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function dateSlug() {
  return new Date().toISOString().slice(0, 10);
}
