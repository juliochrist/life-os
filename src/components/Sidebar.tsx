import type { Page } from "../App";
import { smartGradient } from "../theme";

interface Props {
  activePage: Page;
  setActivePage: (page: Page) => void;
  dark: boolean;
  setDark: (d: boolean) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "finance", label: "Financial", icon: "💰" },
  { id: "todo", label: "To Do", icon: "✅" },
  { id: "notes", label: "Notes", icon: "📝" },
  { id: "ai", label: "AI Tracker", icon: "◎" },
  { id: "goals", label: "Goals", icon: "◇" },
  { id: "schedule", label: "Schedule", icon: "□" },
];

export default function Sidebar({
  activePage,
  setActivePage,
  dark,
  setDark,
}: Props) {
  return (
    <aside
      className="w-64 flex flex-col py-8 px-5 gap-2 relative overflow-hidden h-screen"
      style={{
        background: smartGradient,
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-28 opacity-20"
        style={{ background: "linear-gradient(180deg, #ffffff, transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-40 opacity-30"
        style={{ background: "linear-gradient(0deg, #073b35, transparent)" }}
      />

      {/* Logo */}
      <div className="mb-8 px-2 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg mb-3">
          ◎
        </div>
        <p className="text-xs text-white/60 tracking-widest uppercase font-semibold">
          Smart Control
        </p>
        <h1 className="text-xl font-extrabold text-white uppercase">
          Life OS
        </h1>
      </div>

      {/* Nav */}
      <div className="flex flex-col gap-1 relative z-10">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id as Page)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-left transition-all duration-200 font-medium
              ${activePage === item.id ? "bg-white text-teal-700 font-bold shadow-lg" : "text-white/75 hover:text-white hover:bg-white/10"}`}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Dark mode toggle */}
      <div className="relative z-10 mt-2">
        <button
          onClick={() => setDark(!dark)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          <span>{dark ? "☀️" : "🌙"}</span>
          <span>{dark ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>

      {/* Help Box */}
      <div className="mt-auto relative z-10">
        <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm border border-white/20">
          <p className="text-xs font-bold text-white mb-1">AI Daily Brief</p>
          <p className="text-xs text-white/60 mb-3">Track money, focus, and notes.</p>
          <button
            onClick={() => setActivePage("ai")}
            className="w-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold py-2 rounded-lg transition-all"
          >
            Open Tracker
          </button>
        </div>
        <p className="text-xs text-white/30 mt-4 px-2">
          {new Date().toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </aside>
  );
}
