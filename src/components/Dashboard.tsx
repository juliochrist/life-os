import type { Transaction, Todo, Note } from "../App";

interface Props {
  transactions: Transaction[];
  todos: Todo[];
  notes: Note[];
}

export default function Dashboard({ transactions, todos, notes }: Props) {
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
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-extrabold text-gray-800">
          👋🏻 Selamat Datang!
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Ini ringkasan aktivitas lo hari ini.
        </p>
      </div>

      {/* Financial Cards */}
      <div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">
          Financial Overview
        </h3>
        <div className="grid grid-cols-4 gap-4">
          {CARDS.map((card, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 text-white shadow-lg"
              style={{ background: card.gradient }}
            >
              <p className="text-xs font-semibold opacity-70 uppercase tracking-wide mb-2">
                {card.label}
              </p>
              <p className="text-lg font-extrabold leading-tight">
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Todo Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-5">
            To Do Overview
          </h3>
          {totalTodos === 0 ? (
            <p className="text-gray-300 text-sm text-center py-4">
              Belum ada kerjaan.
            </p>
          ) : (
            <div className="flex items-center justify-between">
              <div className="space-y-3 flex-1">
                {[
                  { label: "Selesai", percent: percent, color: "#6c63ff" },
                  {
                    label: "Tersisa",
                    percent: 100 - percent,
                    color: "#f97316",
                  },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>{item.label}</span>
                      <span>{item.percent}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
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
                <p className="text-xs text-gray-400 mt-2">
                  {doneTodos} dari {totalTodos} selesai
                </p>
              </div>
              <div className="ml-6 relative w-20 h-20">
                <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#e5e7eb"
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
                  <span className="text-xs font-bold text-gray-700">
                    {percent}%
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Notes Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">
            Notes Overview
          </h3>
          {notes.length === 0 ? (
            <p className="text-gray-300 text-sm text-center py-4">
              Belum ada notes.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {notes.slice(0, 4).map((note) => (
                <div
                  key={note.id}
                  className="rounded-xl p-4 text-sm font-bold text-gray-600 truncate"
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
