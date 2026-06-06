import type { Transaction, Todo, Note } from "../App";
import { smartGradient, smartShadow, theme } from "../theme";
import { getAiSummary } from "../utils/insights";

interface Props {
  transactions: Transaction[];
  todos: Todo[];
  notes: Note[];
  dark: boolean;
}

export default function Dashboard({ transactions, todos, notes, dark }: Props) {
  const now = new Date();
  const thisMonth = transactions.filter(
    (t) => new Date(t.date).getMonth() === now.getMonth(),
  );
  const totalIncome = thisMonth
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);
  const totalExpense = thisMonth
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);
  const balance = totalIncome - totalExpense;
  const doneTodos = todos.filter((t) => t.done).length;
  const totalTodos = todos.length;
  const percent =
    totalTodos > 0 ? Math.round((doneTodos / totalTodos) * 100) : 0;
  const ai = getAiSummary(transactions, todos, notes);
  const fmt = (n: number) =>
    n.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    });

  const card = dark ? theme.surfaceDark : theme.surfaceLight;
  const border = dark ? theme.borderDark : theme.borderLight;
  const title = dark ? "#f8fffd" : theme.ink;
  const sub = dark ? "#91aaa6" : theme.muted;

  const CARDS = [
    {
      label: "Income",
      value: fmt(totalIncome),
      gradient: "linear-gradient(135deg, #0f766e, #14b8a6)",
    },
    {
      label: "Expenses",
      value: fmt(totalExpense),
      gradient: "linear-gradient(135deg, #f97316, #f59e0b)",
    },
    {
      label: "Saldo",
      value: fmt(balance),
      gradient: "linear-gradient(135deg, #2563eb, #0ea5e9)",
    },
    {
      label: "Total Transaksi",
      value: `${thisMonth.length} transaksi`,
      gradient: "linear-gradient(135deg, #334155, #0f172a)",
    },
  ];

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <div
        className="rounded-lg p-5 md:p-6 text-white"
        style={{ background: smartGradient, boxShadow: smartShadow }}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">
              Life OS Command Center
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-2">
              Selamat datang
            </h2>
            <p className="text-sm mt-2 text-white/75">
              Ringkasan uang, tugas, notes, dan sinyal AI buat hari ini.
            </p>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-extrabold">{ai.focusScore}</span>
            <span className="text-sm text-white/70 pb-1">AI score</span>
          </div>
        </div>
      </div>

      <div
        className="rounded-lg border p-4"
        style={{ background: card, borderColor: border }}
      >
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: sub }}>
          AI Brief
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ai.insights.slice(0, 3).map((item) => (
            <div
              key={item.title}
              className="rounded-lg p-3"
              style={{ background: dark ? "#142925" : "#f6faf9" }}
            >
              <p className="text-sm font-bold" style={{ color: title }}>
                {item.title}
              </p>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: sub }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3
          className="text-xs font-bold uppercase tracking-widest mb-3"
          style={{ color: sub }}
        >
          Financial Overview
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CARDS.map((c, i) => (
            <div
              key={i}
              className="rounded-lg p-4 text-white shadow-lg"
              style={{ background: c.gradient }}
            >
              <p className="text-xs font-semibold opacity-70 uppercase tracking-wide mb-2">
                {c.label}
              </p>
              <p className="text-sm md:text-base font-extrabold leading-tight">
                {c.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="rounded-lg p-5 shadow-sm border"
          style={{ background: card, borderColor: border }}
        >
          <h3
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: sub }}
          >
            To Do Overview
          </h3>
          {totalTodos === 0 ? (
            <p className="text-sm text-center py-4" style={{ color: sub }}>
              Belum ada tugas.
            </p>
          ) : (
            <div className="flex items-center justify-between">
              <div className="space-y-3 flex-1">
                {[
                  { label: "Selesai", percent, color: theme.primary },
                  {
                    label: "Tersisa",
                    percent: 100 - percent,
                    color: "#f97316",
                  },
                ].map((item, i) => (
                  <div key={i}>
                    <div
                      className="flex justify-between text-xs mb-1"
                      style={{ color: sub }}
                    >
                      <span>{item.label}</span>
                      <span>{item.percent}%</span>
                    </div>
                    <div
                        className="w-full rounded-full h-1.5"
                        style={{ background: dark ? "#1f3531" : "#e6f0ee" }}
                    >
                      <div
                        className="h-1.5 rounded-full transition-all"
                        style={{
                          width: `${item.percent}%`,
                          background: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
                <p className="text-xs mt-2" style={{ color: sub }}>
                  {doneTodos} dari {totalTodos} selesai
                </p>
              </div>
              <div className="ml-6 relative w-16 h-16">
                <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke={dark ? "#1f3531" : "#e6f0ee"}
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke={theme.primary}
                    strokeWidth="3"
                    strokeDasharray={`${percent} ${100 - percent}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold" style={{ color: title }}>
                    {percent}%
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          className="rounded-lg p-5 shadow-sm border"
          style={{ background: card, borderColor: border }}
        >
          <h3
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: sub }}
          >
            Notes Overview
          </h3>
          {notes.length === 0 ? (
            <p className="text-sm text-center py-4" style={{ color: sub }}>
              Belum ada notes.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {notes.slice(0, 4).map((note) => (
                <div
                  key={note.id}
                  className="rounded-lg p-3 text-sm font-bold text-gray-700 truncate"
                  style={{ background: note.color }}
                >
                  {note.title}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
