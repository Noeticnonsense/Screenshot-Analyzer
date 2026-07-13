import { useState, useRef, useCallback } from "react";
import { createWorker } from "tesseract.js";
import { analyzeText, PsychProfile } from "@/lib/psychAnalysis";
import Results from "@/components/Results";
import { useAuth } from "@workspace/replit-auth-web";
import { Upload, Camera, FileText, Brain, Loader2, AlertCircle, LogOut } from "lucide-react";

type Stage = "idle" | "uploading" | "ocr" | "analyzing" | "done" | "error";

export default function Home() {
  const { user, logout } = useAuth();
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [profile, setProfile] = useState<PsychProfile | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [inputMode, setInputMode] = useState<"image" | "text">("image");
  const [manualText, setManualText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processImage = useCallback(async (file: File) => {
    setStage("ocr");
    setProgress(0);
    setStatusText("Initializing OCR engine...");
    setError("");

    try {
      const worker = await createWorker("eng", 1, {
        logger: (m: any) => {
          if (m.status === "recognizing text") {
            setProgress(Math.round(m.progress * 100));
            setStatusText(`Extracting text... ${Math.round(m.progress * 100)}%`);
          }
        },
      });

      setStatusText("Reading image...");
      const { data } = await worker.recognize(file);
      await worker.terminate();

      const text = data.text.trim();
      setExtractedText(text);

      if (text.length < 10) {
        setError("Not enough text detected in the image. Please try a clearer image with more visible text.");
        setStage("error");
        return;
      }

      setStage("analyzing");
      setStatusText("Running psychological analysis...");
      setProgress(0);

      await new Promise((r) => setTimeout(r, 800));
      setProgress(40);
      await new Promise((r) => setTimeout(r, 600));
      setProgress(80);
      const result = analyzeText(text);
      setProgress(100);

      await new Promise((r) => setTimeout(r, 300));
      setProfile(result);
      setStage("done");
    } catch (e: any) {
      setError("An error occurred during analysis. Please try again.");
      setStage("error");
    }
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        setError("Please upload an image file.");
        setStage("error");
        return;
      }
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      processImage(file);
    },
    [processImage]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleManualAnalysis = useCallback(() => {
    if (manualText.trim().length < 10) {
      setError("Please enter at least 10 characters of text.");
      setStage("error");
      return;
    }
    setStage("analyzing");
    setStatusText("Running psychological analysis...");
    setExtractedText(manualText);
    setProgress(0);
    setTimeout(() => {
      setProgress(50);
      setTimeout(() => {
        setProgress(100);
        const result = analyzeText(manualText);
        setProfile(result);
        setStage("done");
      }, 600);
    }, 400);
  }, [manualText]);

  const reset = () => {
    setStage("idle");
    setProgress(0);
    setStatusText("");
    setExtractedText("");
    setProfile(null);
    setPreviewUrl(null);
    setError("");
    setManualText("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isProcessing = stage === "ocr" || stage === "analyzing";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 flex flex-col">
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-zinc-100">VisioText</h1>
            <p className="text-xs text-zinc-500">Psychology Analyzer</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {stage === "done" && (
              <button
                onClick={reset}
                className="text-xs text-zinc-400 hover:text-zinc-200 border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-lg transition-colors"
              >
                Analyze New
              </button>
            )}
            {user?.profileImageUrl ? (
              <img src={user.profileImageUrl} alt="" className="w-7 h-7 rounded-full object-cover" />
            ) : (
              <div className="w-7 h-7 rounded-full bg-violet-700 flex items-center justify-center text-xs font-bold text-white">
                {(user?.firstName?.[0] ?? user?.email?.[0] ?? "?").toUpperCase()}
              </div>
            )}
            <button
              onClick={logout}
              title="Log out"
              className="text-zinc-500 hover:text-zinc-300 transition-colors p-1 rounded-lg hover:bg-zinc-800"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {stage === "done" && profile ? (
          <Results
            profile={profile}
            extractedText={extractedText}
            previewUrl={previewUrl}
            onReset={reset}
          />
        ) : (
          <div className="flex flex-col items-center gap-8">
            <div className="text-center mt-4">
              <h2 className="text-3xl font-bold text-zinc-100 mb-3 tracking-tight">
                Uncover the psychology behind text
              </h2>
              <p className="text-zinc-400 max-w-lg mx-auto text-sm leading-relaxed">
                Upload a handwritten note, screenshot, or any image with writing. VisioText extracts the text and runs a psychological profile — sentiment, personality traits, emotional tone, and cognitive patterns.
              </p>
            </div>

            <div className="flex gap-2 p-1 bg-zinc-900 rounded-xl border border-zinc-800">
              <button
                onClick={() => setInputMode("image")}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  inputMode === "image"
                    ? "bg-violet-600 text-white shadow-lg"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Camera size={14} />
                  From Image
                </span>
              </button>
              <button
                onClick={() => setInputMode("text")}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  inputMode === "text"
                    ? "bg-violet-600 text-white shadow-lg"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <span className="flex items-center gap-2">
                  <FileText size={14} />
                  Direct Text
                </span>
              </button>
            </div>

            {inputMode === "image" ? (
              <div className="w-full max-w-2xl">
                {isProcessing ? (
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-12 flex flex-col items-center gap-6">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        {stage === "ocr" ? (
                          <Camera size={20} className="text-violet-400" />
                        ) : (
                          <Brain size={20} className="text-violet-400" />
                        )}
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-zinc-300 font-medium mb-1">{statusText}</p>
                      <p className="text-zinc-500 text-sm">This may take a moment...</p>
                    </div>
                    <div className="w-full bg-zinc-800 rounded-full h-1.5 max-w-xs">
                      <div
                        className="bg-violet-500 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    {previewUrl && (
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="max-h-32 rounded-lg opacity-50 object-contain"
                      />
                    )}
                  </div>
                ) : (
                  <label
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                    className="block rounded-2xl border-2 border-dashed border-zinc-700 hover:border-violet-500 bg-zinc-900/30 hover:bg-violet-500/5 transition-all cursor-pointer group"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    />
                    <div className="p-16 flex flex-col items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-zinc-800 group-hover:bg-violet-500/20 flex items-center justify-center transition-colors">
                        <Upload size={24} className="text-zinc-500 group-hover:text-violet-400 transition-colors" />
                      </div>
                      <div className="text-center">
                        <p className="text-zinc-300 font-medium mb-1">Drop an image here or click to browse</p>
                        <p className="text-zinc-500 text-sm">Supports JPG, PNG, WEBP, GIF — any image with readable text</p>
                      </div>
                      <div className="flex gap-2 mt-2">
                        {["Handwriting", "Screenshots", "Notes", "Documents"].map((t) => (
                          <span key={t} className="px-2.5 py-1 text-xs bg-zinc-800 text-zinc-400 rounded-full">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </label>
                )}

                {stage === "error" && (
                  <div className="mt-4 flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                    <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-red-400 text-sm font-medium">{error}</p>
                      <button onClick={reset} className="text-xs text-red-400/70 hover:text-red-400 mt-1 underline">
                        Try again
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full max-w-2xl flex flex-col gap-4">
                <textarea
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  placeholder="Paste or type text here for psychological analysis..."
                  className="w-full h-48 bg-zinc-900 border border-zinc-700 rounded-2xl p-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 resize-none text-sm leading-relaxed"
                />
                {stage === "error" && (
                  <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                    <AlertCircle size={14} className="text-red-400 mt-0.5 shrink-0" />
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                )}
                <button
                  onClick={handleManualAnalysis}
                  disabled={isProcessing || manualText.trim().length < 10}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-medium rounded-xl transition-colors"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain size={16} />
                      Analyze Text
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="grid grid-cols-3 gap-4 w-full max-w-2xl mt-2">
              {[
                { icon: "🧠", title: "Personality Traits", desc: "Big Five psychological dimensions" },
                { icon: "💬", title: "Emotional Tone", desc: "Primary and secondary emotions detected" },
                { icon: "🔍", title: "Linguistic Markers", desc: "Cognitive and behavioral patterns" },
              ].map((f) => (
                <div key={f.title} className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <p className="text-zinc-300 font-medium text-sm">{f.title}</p>
                  <p className="text-zinc-600 text-xs mt-1">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-900 py-4 text-center">
        <p className="text-zinc-700 text-xs">
          VisioText • Psychology Analyzer — for educational purposes only, not a clinical tool
        </p>
      </footer>
    </div>
  );
}
