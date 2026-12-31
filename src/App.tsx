import "./App.css";
import ChatComponent from "./components/ChatComponent";

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#09090b] flex items-center justify-center p-3 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-indigo-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[100px]"
      />

      <main className="relative z-10 w-full max-w-3xl h-[92vh] sm:h-[86vh] rounded-3xl border border-white/[0.08] bg-zinc-950/75 backdrop-blur-2xl shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)] overflow-hidden">
        <ChatComponent />
      </main>
    </div>
  );
}

export default App;
