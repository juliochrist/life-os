import { useState } from "react";
import type { Transaction } from "../App";

interface Props {
  transactions: Transaction[];
  setTransactions: (t: Transaction[]) => void;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function Finance({ transactions, setTransactions }: Props) {
  const [month, setMonth] = useState(new Date().getMonth());
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("income");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const filtered = transactions.filter(
    (t) => new Date(t.date).getMonth() === month,
  );
  const totalIncome = filtered
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);
  const totalExpense = filtered
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);
  const balance = totalIncome - totalExpense;

  const addTransaction = () => {
    if (!label || !amount) return;
    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        label,
        amount: Number(amount),
        type,
        date: new Date(date).toISOString(),
      },
    ]);
    setLabel("");
    setAmount("");
  };

  const deleteTransaction = (id: number) =>
    setTransactions(transactions.filter((t) => t.id !== id));
  const fmt = (n: number) =>
    n.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-extrabold text-gray-800">💰Financial</h2>

      {/* Month Selector */}
      <div className="flex gap-2 flex-wrap">
        {MONTHS.map((m, i) => (
          <button
            key={i}
            onClick={() => setMonth(i)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all
            ${
              month === i
                ? "text-white shadow-md"
                : "bg-white text-gray-400 hover:text-indigo-500 border border-gray-200"
            }`}
            style={
              month === i
                ? { background: "linear-gradient(135deg, #6c63ff, #4f46e5)" }
                : {}
            }
          >
            {m}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div
          className="rounded-2xl p-5 text-white shadow-lg"
          style={{ background: "linear-gradient(135deg, #f87171, #ef4444)" }}
        >
          <p className="text-xs font-semibold opacity-80 mb-1">Pemasukan</p>
          <p className="font-bold text-lg">{fmt(totalIncome)}</p>
        </div>
        <div
          className="rounded-2xl p-5 text-white shadow-lg"
          style={{ background: "linear-gradient(135deg, #fb923c, #f97316)" }}
        >
          <p className="text-xs font-semibold opacity-80 mb-1">Pengeluaran</p>
          <p className="font-bold text-lg">{fmt(totalExpense)}</p>
        </div>
        <div
          className="rounded-2xl p-5 text-white shadow-lg"
          style={{ background: "linear-gradient(135deg, #34d399, #10b981)" }}
        >
          <p className="text-xs font-semibold opacity-80 mb-1">Saldo</p>
          <p className="font-bold text-lg">{fmt(balance)}</p>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
        <p className="text-sm font-bold text-gray-700">Tambah Transaksi</p>
        <input
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none placeholder:text-gray-300 focus:ring-2 focus:ring-indigo-300 text-gray-700"
          placeholder="Keterangan..."
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <div className="flex gap-2 flex-wrap">
          <input
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none placeholder:text-gray-300 focus:ring-2 focus:ring-indigo-300 text-gray-700"
            placeholder="Jumlah (IDR)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="date"
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outine-none text-gray-700 focus:ring-2 focus:ring-indigo-300"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <select
            className="bg=gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-gray-700 outline-none"
            value={type}
            onChange={(e) => setType(e.target.value as "income" | "expense")}
          >
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
          <button
            onClick={addTransaction}
            className="text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:opacity-90 transition-all"
            style={{ background: "linear-gradient(135deg, #6c63ff, #4f45e5)" }}
          >
            + Tambah
          </button>
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <p className="text-gray-300 text-sm text-center py-8">
            Belum ada transaksi bulan ini.{" "}
          </p>
        )}
        {filtered.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between bg-white rounded-xl px-5 pt-3.5 border border-gray-100 shadow-sm group"
          >
            <div>
              <p className="text-sm font-semibold text-gray-700">{t.label}</p>
              <p className="text-xs text-gray-300">
                {new Date(t.date).toLocaleDateString("id-ID")}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p
                className={`text-sm font-bold ${t.type === "income" ? "text-emerald-500" : "text-red-400"}`}
              >
                {t.type === "income" ? "+" : "-"}
                {fmt(t.amount)}
              </p>
              <button
                onClick={() => deleteTransaction(t.id)}
                className="text-gray-200 hover:text-red-400 text-xs transition-all opacity-0 group-hover:opacity-100"
              >
                x
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
