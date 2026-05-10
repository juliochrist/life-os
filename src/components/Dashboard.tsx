import type { Transaction, Todo, Note } from "../App";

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
  const fmt = (n: number) =>
    n.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    });

  const card = dark ? "#1a1a1a" : "#ffffff";
  const border = dark ? "#2a2a2a" : "#f3f4f6";
  const title = dark ? "#ffffff" : "#1f2937";
  const sub = dark ? "#666" : "#6b7280";

  const CARDS = [
    {
      label: "Income",
      value: fmt(totalIncome),
      gradient: "linear-gradient(135deg, #f87171, #ef4444)",
    },
    {
      label: "Expenses",
      value: fmt(totalExpense),
      gradient: "linear-gradient(135deg, #fb923c, #f97316)",
    },
    {
      label: "Saldo",
      value: fmt(balance),
      gradient: "linear-gradient(135deg, #34d399, #10b981)",
    },
    {
      label: "Total Transaksi",
      value: `${thisMonth.length} transaksi`,
      gradient: "linear-gradient(135deg, #fbbf24, #f59e0b)",
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2
          className="text-xl md:text-2xl font-extrabold"
          style={{ color: title }}
        >
          👋 Selamat Datang!
        </h2>
        <p className="text-sm mt-1" style={{ color: sub }}>
          Ini ringkasan aktivitas lo hari ini.
        </p>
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
              className="rounded-2xl p-4 text-white shadow-lg"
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
          className="rounded-2xl p-5 shadow-sm border"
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
                  { label: "Selesai", percent, color: "#6c63ff" },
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
                      style={{ background: dark ? "#2a2a2a" : "#f3f4f6" }}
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
                    stroke={dark ? "#2a2a2a" : "#e5e7eb"}
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#6c63ff"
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
          className="rounded-2xl p-5 shadow-sm border"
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
                  className="rounded-xl p-3 text-sm font-bold text-gray-600 truncate"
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
