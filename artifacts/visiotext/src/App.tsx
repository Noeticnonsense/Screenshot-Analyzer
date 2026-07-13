import { useAuth } from "@workspace/replit-auth-web";
import Home from "@/pages/home";
import { Brain, LogIn, Loader2 } from "lucide-react";

function LoginGate() {
  const { isLoading, isAuthenticated, login } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="animate-spin text-violet-400" size={32} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-8 px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-900/40">
            <Brain size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-100">VisioText</h1>
            <p className="text-zinc-500 mt-1">Psychology Analyzer</p>
          </div>
          <p className="text-zinc-400 max-w-sm leading-relaxed">
            Uncover the psychology behind any text. Upload an image or paste text to get a full psychological profile — sentiment, personality, emotional tone, and more.
          </p>
        </div>

        <button
          onClick={login}
          className="inline-flex items-center gap-3 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-2xl transition-colors shadow-lg shadow-violet-900/30 text-base"
        >
          <LogIn size={18} />
          Log in to continue
        </button>

        <p className="text-xs text-zinc-600">
          Your analyses are private and stored only in your browser session.
        </p>
      </div>
    );
  }

  return <Home />;
}

export default function App() {
  return <LoginGate />;
}
