import type { Page } from "../App";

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
        background:
          "linear-gradient(160deg, #6c63ff 0%, #4f46e5 40%, #7c3aed 100%)",
      }}
    >
      <div
        className="absolute top-[-40px] left-[-40px] w-48 h-48 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #a78bfa, transparent)" }}
      />
      <div
        className="absolute bottom-[-60px] right-[-30px] w-56 h-56 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #818cf8, transparent)" }}
      />

      {/* Logo */}
      <div className="mb-8 px-2 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg mb-3">
          ⚡
        </div>
        <p className="text-xs text-white/50 tracking-widest uppercase font-semibold">
          L O G O
        </p>
        <h1 className="text-xl font-extrabold tracking-widest text-white uppercase">
          Life OS
        </h1>
      </div>

      {/* Nav */}
      <div className="flex flex-col gap-1 relative z-10">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id as Page)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left transition-all duration-200 font-medium
              ${activePage === item.id ? "bg-white text-indigo-600 font-bold shadow-lg" : "text-white/70 hover:text-white hover:bg-white/10"}`}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="my-3 border-t border-white/10 relative z-10" />

      <div className="flex flex-col gap-1 relative z-10">
        {[
          { id: "bucket", label: "Bucket List", icon: "🪣" },
          { id: "jadwal", label: "Jadwal", icon: "🗓️" },
        ].map((item) => (
          <button
            key={item.id}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left text-white/50 hover:text-white hover:bg-white/10 transition-all"
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Dark mode toggle */}
      <div className="relative z-10 mt-2">
        <button
          onClick={() => setDark(!dark)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          <span>{dark ? "☀️" : "🌙"}</span>
          <span>{dark ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>

      {/* Help Box */}
      <div className="mt-auto relative z-10">
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20">
          <p className="text-xs font-bold text-white mb-1">Need Help?</p>
          <p className="text-xs text-white/50 mb-3">Check our documentation</p>
          <button className="w-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold py-2 rounded-xl transition-all">
            📖 Live Support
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
