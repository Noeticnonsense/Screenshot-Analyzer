import { PsychProfile } from "@/lib/psychAnalysis";
import { Brain, RefreshCw, Quote, ChevronRight, Sparkles } from "lucide-react";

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
    Neutral: "bg-zinc-500/10 border-zinc-500/30",
    Negative: "bg-amber-500/10 border-amber-500/30",
    "Very Negative": "bg-red-500/10 border-red-500/30",
  };
  return map[label] || "bg-zinc-500/10 border-zinc-500/30";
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

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">{children}</h3>
  );
}

export default function Results({ profile, extractedText, previewUrl, onReset }: Props) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className={`border rounded-2xl p-5 ${sentimentBg(profile.sentiment.label)}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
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

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Words", value: profile.wordCount },
          { label: "Unique", value: profile.uniqueWords },
          { label: "Avg Length", value: `${profile.avgWordLength}` },
        ].map((s) => (
          <div key={s.label} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-3 text-center">
            <div className="text-xl font-bold text-zinc-200">{s.value}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <SectionTitle>Personality Profile (Big Five)</SectionTitle>
          <div className="flex flex-col gap-4">
            {profile.personalityTraits.map((trait) => (
              <div key={trait.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: trait.color }} />
                    <span className="text-sm font-medium text-zinc-300">{trait.name}</span>
                  </div>
                  <span className="text-xs text-zinc-500">{Math.round(trait.score * 100)}%</span>
                </div>
                <ScoreBar score={trait.score} color={trait.color} />
                <p className="text-xs text-zinc-600 mt-1">{trait.description}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <SectionTitle>Emotional Tone</SectionTitle>
            {profile.emotionalTone.emotions.length > 0 ? (
              <div className="flex flex-col gap-3">
                {profile.emotionalTone.emotions.slice(0, 4).map((e) => (
                  <div key={e.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-zinc-300">{e.name}</span>
                      <span className="text-xs" style={{ color: e.color }}>
                        {Math.round(e.score * 100)}%
                      </span>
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
            <SectionTitle>Cognitive Style</SectionTitle>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center shrink-0">
                <Brain size={18} className="text-violet-400" />
              </div>
              <div>
                <p className="text-zinc-200 font-semibold">{profile.cognitiveStyle.label}</p>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{profile.cognitiveStyle.description}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {profile.linguisticMarkers.length > 0 && (
        <Card>
          <SectionTitle>Linguistic Markers</SectionTitle>
          <div className="flex flex-col gap-3">
            {profile.linguisticMarkers.map((marker) => (
              <div key={marker.category} className="flex gap-3 p-3 bg-zinc-800/50 rounded-xl">
                <ChevronRight size={14} className="text-violet-400 mt-0.5 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-zinc-300">{marker.category}</span>
                    <div className="flex gap-1 flex-wrap">
                      {marker.words.slice(0, 5).map((w) => (
                        <span key={w} className="px-1.5 py-0.5 bg-zinc-700 text-zinc-400 text-xs rounded">
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500">{marker.significance}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <SectionTitle>Extracted Text</SectionTitle>
          <div className="flex gap-2">
            <Quote size={14} className="text-zinc-600 shrink-0 mt-1" />
            <p className="text-sm text-zinc-400 leading-relaxed line-clamp-6">{extractedText}</p>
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

      <div className="text-center pb-4">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-zinc-100 rounded-xl transition-colors text-sm font-medium"
        >
          <RefreshCw size={14} />
          Analyze Another
        </button>
        <p className="text-xs text-zinc-700 mt-3">
          Results are AI-generated estimates for educational exploration only.
        </p>
      </div>
    </div>
  );
}
