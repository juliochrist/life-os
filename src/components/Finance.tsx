import { useState } from "react";
import type { Transaction } from "../App";
import { smartGradient, theme } from "../theme";
import { categorizeTransaction } from "../utils/insights";

interface Props {
  transactions: Transaction[];
  setTransactions: (t: Transaction[]) => void;
  dark: boolean;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export default function Finance({
  transactions,
  setTransactions,
  dark,
}: Props) {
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
  const expenseRatio = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;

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

  const card = dark ? theme.surfaceDark : theme.surfaceLight;
  const border = dark ? theme.borderDark : theme.borderLight;
  const title = dark ? "#f8fffd" : theme.ink;
  const sub = dark ? "#91aaa6" : theme.muted;
  const input = dark ? "#142925" : "#f8fbfa";
  const inputBorder = dark ? theme.borderDark : theme.borderLight;
  const inputText = dark ? "#ffffff" : "#334155";

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold" style={{ color: title }}>
            Financial
          </h2>
          <p className="text-sm mt-1" style={{ color: sub }}>
            Track income, expenses, and smart category signals.
          </p>
        </div>
        <div
          className="rounded-lg px-4 py-3 text-white"
          style={{ background: smartGradient }}
        >
          <p className="text-xs text-white/70">Expense ratio</p>
          <p className="text-lg font-extrabold">{expenseRatio}%</p>
        </div>
      </div>

      {/* Month Selector */}
      <div className="flex gap-2 flex-wrap">
        {MONTHS.map((m, i) => (
          <button
            key={i}
            onClick={() => setMonth(i)}
            className="px-3 py-1 rounded-lg text-xs font-semibold transition-all"
            style={
              month === i
                ? {
                    background: smartGradient,
                    color: "#fff",
                  }
                : {
                    background: dark ? "#2a2a2a" : "#ffffff",
                    color: sub,
                    border: `1px solid ${inputBorder}`,
                  }
            }
          >
            {m}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: "Pemasukan",
            value: fmt(totalIncome),
            gradient: "linear-gradient(135deg, #0f766e, #14b8a6)",
          },
          {
            label: "Pengeluaran",
            value: fmt(totalExpense),
            gradient: "linear-gradient(135deg, #f97316, #f59e0b)",
          },
          {
            label: "Saldo",
            value: fmt(balance),
            gradient: "linear-gradient(135deg, #2563eb, #0ea5e9)",
          },
        ].map((c, i) => (
          <div
            key={i}
            className="rounded-lg p-4 text-white shadow-lg"
            style={{ background: c.gradient }}
          >
            <p className="text-xs opacity-70 mb-1">{c.label}</p>
            <p className="text-xs md:text-sm font-extrabold">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div
        className="rounded-lg p-5 shadow-sm border space-y-3"
        style={{ background: card, borderColor: border }}
      >
        <p className="text-sm font-bold" style={{ color: title }}>
          Tambah Transaksi
        </p>
        <input
          className="w-full rounded-lg px-4 py-2.5 text-sm outline-none"
          style={{
            background: input,
            border: `1px solid ${inputBorder}`,
            color: inputText,
          }}
          placeholder="Keterangan..."
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <input
            className="flex-1 min-w-0 rounded-lg px-4 py-2.5 text-sm outline-none"
            style={{
              background: input,
              border: `1px solid ${inputBorder}`,
              color: inputText,
            }}
            placeholder="Jumlah (Rp)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="date"
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{
              background: input,
              border: `1px solid ${inputBorder}`,
              color: inputText,
            }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <select
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{
              background: input,
              border: `1px solid ${inputBorder}`,
              color: inputText,
            }}
            value={type}
            onChange={(e) => setType(e.target.value as "income" | "expense")}
          >
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
          <button
            onClick={addTransaction}
            className="text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:opacity-90 transition-all w-full md:w-auto"
            style={{ background: smartGradient }}
          >
            + Tambah
          </button>
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <p className="text-sm text-center py-8" style={{ color: sub }}>
            Belum ada transaksi bulan ini.
          </p>
        )}
        {filtered.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between rounded-lg px-5 py-3.5 border shadow-sm group"
            style={{ background: card, borderColor: border }}
          >
            <div>
              <p className="text-sm font-semibold" style={{ color: title }}>
                {t.label}
              </p>
              <p className="text-xs" style={{ color: sub }}>
                {new Date(t.date).toLocaleDateString("id-ID")} · {categorizeTransaction(t.label)}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p
                className={`text-sm font-bold ${t.type === "income" ? "text-teal-600" : "text-orange-500"}`}
              >
                {t.type === "income" ? "+" : "-"}
                {fmt(t.amount)}
              </p>
              <button
                onClick={() => deleteTransaction(t.id)}
                className="text-xs opacity-0 group-hover:opacity-100 transition-all text-red-400"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
