import { useState } from "react";
import { PsychProfile } from "@/lib/psychAnalysis";
import { downloadJSON, downloadTextReport, printReport } from "@/lib/exportReport";
import {
  Brain, RefreshCw, Quote, ChevronRight, Sparkles,
  Download, FileJson, FileText, Printer, Clock,
  MessageSquare, BookOpen, Lightbulb, BarChart2,
  ChevronDown, ChevronUp,
} from "lucide-react";

interface Props {
  profile: PsychProfile;
  extractedText: string;
  previewUrl: string | null;
  onReset: () => void;
}

const sentimentColor = (label: string) => {
  const map: Record<string, string> = {
    "Very Positive": "text-emerald-400",
    Positive: "text-green-400",
    Neutral: "text-zinc-400",
    Negative: "text-amber-400",
    "Very Negative": "text-red-400",
  };
  return map[label] || "text-zinc-400";
};

const sentimentBg = (label: string) => {
  const map: Record<string, string> = {
    "Very Positive": "bg-emerald-500/10 border-emerald-500/30",
    Positive: "bg-green-500/10 border-green-500/30",
    Neutral: "bg-zinc-800/60 border-zinc-700/50",
    Negative: "bg-amber-500/10 border-amber-500/30",
    "Very Negative": "bg-red-500/10 border-red-500/30",
  };
  return map[label] || "bg-zinc-800/60 border-zinc-700/50";
};

const insightValenceStyle = (v: string) => {
  if (v === "positive") return "border-emerald-500/30 bg-emerald-500/5";
  if (v === "negative") return "border-red-500/30 bg-red-500/5";
  return "border-zinc-700 bg-zinc-800/40";
};

const insightStrengthDot = (s: string) => {
  if (s === "high") return "bg-violet-400";
  if (s === "medium") return "bg-amber-400";
  return "bg-zinc-500";
};

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${Math.round(score * 100)}%`, backgroundColor: color }}
      />
    </div>
  );
}

function TriBar({ past, present, future }: { past: number; present: number; future: number }) {
  return (
    <div className="flex h-2 rounded-full overflow-hidden gap-px">
      <div className="bg-violet-400 transition-all duration-700" style={{ width: `${past * 100}%` }} />
      <div className="bg-sky-400 transition-all duration-700" style={{ width: `${present * 100}%` }} />
      <div className="bg-emerald-400 transition-all duration-700" style={{ width: `${future * 100}%` }} />
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      {icon && <span className="text-zinc-500">{icon}</span>}
      <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{children}</h3>
    </div>
  );
}

function Expandable({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors mt-1"
      >
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        {open ? "Hide" : label}
      </button>
      {open && <div className="mt-2">{children}</div>}
    </div>
  );
}

export default function Results({ profile, extractedText, previewUrl, onReset }: Props) {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 print:gap-4">

      {/* Top action bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap print:hidden">
        <p className="text-xs text-zinc-500">
          Analyzed {new Date(profile.analysisDate).toLocaleString?.() ?? profile.analysisDate}
        </p>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setExportOpen((o) => !o)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-xl transition-colors"
            >
              <Download size={14} />
              Export / Save
              <ChevronDown size={12} className={`transition-transform ${exportOpen ? "rotate-180" : ""}`} />
            </button>
            {exportOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl z-50 overflow-hidden">
                <button
                  onClick={() => { downloadTextReport(profile, extractedText); setExportOpen(false); }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-zinc-300 hover:bg-zinc-800 transition-colors text-left"
                >
                  <FileText size={14} className="text-sky-400" />
                  <div>
                    <div className="font-medium">Text Report (.txt)</div>
                    <div className="text-xs text-zinc-500">Full readable report</div>
                  </div>
                </button>
                <button
                  onClick={() => { downloadJSON(profile, extractedText); setExportOpen(false); }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-zinc-300 hover:bg-zinc-800 transition-colors text-left"
                >
                  <FileJson size={14} className="text-emerald-400" />
                  <div>
                    <div className="font-medium">Raw Data (.json)</div>
                    <div className="text-xs text-zinc-500">All scores & metadata</div>
                  </div>
                </button>
                <button
                  onClick={() => { printReport(); setExportOpen(false); }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-zinc-300 hover:bg-zinc-800 transition-colors text-left"
                >
                  <Printer size={14} className="text-amber-400" />
                  <div>
                    <div className="font-medium">Print / Save PDF</div>
                    <div className="text-xs text-zinc-500">Use browser print dialog</div>
                  </div>
                </button>
              </div>
            )}
          </div>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium rounded-xl transition-colors"
          >
            <RefreshCw size={14} />
            New Analysis
          </button>
        </div>
      </div>

      {/* Summary banner */}
      <div className={`border rounded-2xl p-5 ${sentimentBg(profile.sentiment.label)}`}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} className="text-violet-400" />
              <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Psychological Summary</span>
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed">{profile.summary}</p>
          </div>
          <div className="text-right shrink-0">
            <span className={`text-xl font-bold ${sentimentColor(profile.sentiment.label)}`}>
              {profile.sentiment.label}
            </span>
            <p className="text-xs text-zinc-500 mt-0.5">Overall Sentiment</p>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {[
          { label: "Words", value: profile.wordCount },
          { label: "Unique", value: profile.uniqueWords },
          { label: "Sentences", value: profile.vocabularyProfile.sentenceCount },
          { label: "Avg Sentence", value: `${profile.vocabularyProfile.avgSentenceLength}w` },
          { label: "Avg Word", value: `${profile.avgWordLength}c` },
          { label: "Vocabulary", value: `${(profile.vocabularyProfile.richness * 100).toFixed(0)}%` },
        ].map((s) => (
          <div key={s.label} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-3 text-center">
            <div className="text-lg font-bold text-zinc-200">{s.value}</div>
            <div className="text-xs text-zinc-600 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Sentiment breakdown */}
      <Card>
        <SectionTitle icon={<BarChart2 size={13} />}>Sentiment Breakdown</SectionTitle>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Positive", value: profile.sentiment.positiveRatio, color: "#34d399", bg: "bg-emerald-500/10" },
            { label: "Negative", value: profile.sentiment.negativeRatio, color: "#f87171", bg: "bg-red-500/10" },
            { label: "Neutral", value: profile.sentiment.neutralRatio, color: "#94a3b8", bg: "bg-zinc-600/20" },
          ].map((b) => (
            <div key={b.label} className={`${b.bg} rounded-xl p-3 text-center`}>
              <div className="text-xl font-bold" style={{ color: b.color }}>
                {(b.value * 100).toFixed(0)}%
              </div>
              <div className="text-xs text-zinc-500 mt-0.5">{b.label}</div>
              <div className="mt-2">
                <ScoreBar score={b.value} color={b.color} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed">{profile.sentiment.detail}</p>
      </Card>

      {/* Personality + Emotional Tone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <SectionTitle icon={<Brain size={13} />}>Personality Profile (Big Five)</SectionTitle>
          <div className="flex flex-col gap-4">
            {profile.personalityTraits.map((trait) => (
              <div key={trait.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: trait.color }} />
                    <span className="text-sm font-medium text-zinc-300">{trait.name}</span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-md font-medium"
                      style={{
                        backgroundColor: trait.color + "22",
                        color: trait.color,
                      }}
                    >
                      {trait.level}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">{Math.round(trait.score * 100)}%</span>
                </div>
                <ScoreBar score={trait.score} color={trait.color} />
                <p className="text-xs text-zinc-600 mt-1">{trait.description}</p>
                {trait.level === "High" && (
                  <p className="text-xs text-zinc-500 mt-0.5 italic">{trait.insight}</p>
                )}
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <SectionTitle icon={<Sparkles size={13} />}>Emotional Tone</SectionTitle>
            {profile.emotionalTone.emotions.length > 0 ? (
              <div className="flex flex-col gap-3">
                {profile.emotionalTone.emotions.slice(0, 6).map((e) => (
                  <div key={e.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-zinc-300">{e.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-zinc-600">{e.count}×</span>
                        <span className="text-xs font-mono" style={{ color: e.color }}>
                          {Math.round(e.score * 100)}%
                        </span>
                      </div>
                    </div>
                    <ScoreBar score={e.score} color={e.color} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-600">No strong emotional signals detected.</p>
            )}
          </Card>

          <Card>
            <SectionTitle icon={<MessageSquare size={13} />}>Communication & Cognitive Style</SectionTitle>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3 p-3 bg-zinc-800/50 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                  <MessageSquare size={14} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-200">{profile.communicationStyle.label}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{profile.communicationStyle.description}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-zinc-800/50 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center shrink-0">
                  <Brain size={14} className="text-sky-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-200">{profile.cognitiveStyle.label}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{profile.cognitiveStyle.description}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Time Orientation */}
      <Card>
        <SectionTitle icon={<Clock size={13} />}>Time Orientation</SectionTitle>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Past", value: profile.timeOrientation.past, color: "#a78bfa" },
            { label: "Present", value: profile.timeOrientation.present, color: "#38bdf8" },
            { label: "Future", value: profile.timeOrientation.future, color: "#34d399" },
          ].map((t) => (
            <div key={t.label} className="text-center p-3 bg-zinc-800/50 rounded-xl">
              <div className="text-xl font-bold" style={{ color: t.color }}>
                {(t.value * 100).toFixed(0)}%
              </div>
              <div className="text-xs text-zinc-500 mt-0.5">{t.label}</div>
            </div>
          ))}
        </div>
        <div className="mb-3">
          <TriBar
            past={profile.timeOrientation.past}
            present={profile.timeOrientation.present}
            future={profile.timeOrientation.future}
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-violet-400">Past</span>
            <span className="text-xs text-sky-400">Present</span>
            <span className="text-xs text-emerald-400">Future</span>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-zinc-200">{profile.timeOrientation.dominant}</span>
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed">{profile.timeOrientation.interpretation}</p>
      </Card>

      {/* Psychological Insights */}
      {profile.psychologicalInsights.length > 0 && (
        <Card>
          <SectionTitle icon={<Lightbulb size={13} />}>Psychological Insights</SectionTitle>
          <div className="flex flex-col gap-3">
            {profile.psychologicalInsights.map((insight) => (
              <div
                key={insight.title}
                className={`flex gap-3 p-3 border rounded-xl ${insightValenceStyle(insight.valence)}`}
              >
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${insightStrengthDot(insight.strength)}`} />
                <div>
                  <p className="text-sm font-semibold text-zinc-200 mb-0.5">{insight.title}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed">{insight.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Linguistic Markers */}
      {profile.linguisticMarkers.length > 0 && (
        <Card>
          <SectionTitle icon={<BookOpen size={13} />}>Linguistic Markers — Detailed</SectionTitle>
          <div className="flex flex-col gap-3">
            {profile.linguisticMarkers.map((marker) => (
              <div key={marker.category} className="p-3 bg-zinc-800/50 rounded-xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <ChevronRight size={13} className="text-violet-400 shrink-0" />
                  <span className="text-sm font-medium text-zinc-200">{marker.category}</span>
                  <span className="text-xs px-2 py-0.5 bg-zinc-700 text-zinc-400 rounded-full ml-auto">
                    {marker.count}×
                  </span>
                </div>
                <div className="flex gap-1 flex-wrap mb-2">
                  {marker.words.slice(0, 7).map((w) => (
                    <span key={w} className="px-2 py-0.5 bg-zinc-700/80 text-zinc-300 text-xs rounded-md">
                      {w}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-zinc-500 mb-1">{marker.significance}</p>
                <Expandable label="See psychological interpretation">
                  <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-800 rounded-lg p-2.5">
                    {marker.interpretation}
                  </p>
                </Expandable>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Vocabulary Profile */}
      <Card>
        <SectionTitle icon={<BookOpen size={13} />}>Vocabulary Profile</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-zinc-500 mb-2 font-medium">Sophistication Level</p>
            <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-xl">
              <div className="text-2xl font-bold text-violet-400">{profile.vocabularyProfile.sophistication}</div>
              <div className="text-xs text-zinc-500 leading-relaxed">
                Vocabulary richness score of {(profile.vocabularyProfile.richness * 100).toFixed(0)}% — ratio of unique to total words.
              </div>
            </div>
            {profile.vocabularyProfile.topWords.length > 0 && (
              <div className="mt-3">
                <p className="text-xs text-zinc-500 mb-2 font-medium">Most Used Words</p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.vocabularyProfile.topWords.map((w) => (
                    <span key={w.word} className="px-2 py-1 bg-zinc-800 rounded-lg text-xs text-zinc-300">
                      {w.word}
                      <span className="text-zinc-600 ml-1">×{w.count}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3">
            {profile.vocabularyProfile.positiveWords.length > 0 && (
              <div>
                <p className="text-xs text-zinc-500 mb-1.5 font-medium">Positive Words Detected</p>
                <div className="flex flex-wrap gap-1">
                  {profile.vocabularyProfile.positiveWords.map((w) => (
                    <span key={w} className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs rounded-md">
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {profile.vocabularyProfile.negativeWords.length > 0 && (
              <div>
                <p className="text-xs text-zinc-500 mb-1.5 font-medium">Negative Words Detected</p>
                <div className="flex flex-wrap gap-1">
                  {profile.vocabularyProfile.negativeWords.map((w) => (
                    <span key={w} className="px-2 py-0.5 bg-red-500/10 text-red-400 text-xs rounded-md">
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Source text & image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <SectionTitle>Analyzed Text</SectionTitle>
          <div className="flex gap-2">
            <Quote size={14} className="text-zinc-600 shrink-0 mt-1" />
            <p className="text-sm text-zinc-400 leading-relaxed line-clamp-8">{extractedText}</p>
          </div>
        </Card>

        {previewUrl && (
          <Card>
            <SectionTitle>Source Image</SectionTitle>
            <img
              src={previewUrl}
              alt="Source"
              className="w-full rounded-xl object-contain max-h-40"
            />
          </Card>
        )}
      </div>

      {/* Footer actions */}
      <div className="text-center pb-4 print:hidden">
        <p className="text-xs text-zinc-700">
          Results are language-pattern estimates for educational exploration only — not a clinical assessment.
        </p>
      </div>
    </div>
  );
}
