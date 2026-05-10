import { useState } from "react";
import type { Transaction } from "../App";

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

  const card = dark ? "#1a1a1a" : "#ffffff";
  const border = dark ? "#2a2a2a" : "#f3f4f6";
  const title = dark ? "#ffffff" : "#1f2937";
  const sub = dark ? "#666" : "#6b7280";
  const input = dark ? "#2a2a2a" : "#f9fafb";
  const inputBorder = dark ? "#3a3a3a" : "#e5e7eb";
  const inputText = dark ? "#ffffff" : "#374151";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2
        className="text-xl md:text-2xl font-extrabold"
        style={{ color: title }}
      >
        💰 Financial
      </h2>

      {/* Month Selector */}
      <div className="flex gap-2 flex-wrap">
        {MONTHS.map((m, i) => (
          <button
            key={i}
            onClick={() => setMonth(i)}
            className="px-3 py-1 rounded-full text-xs font-semibold transition-all"
            style={
              month === i
                ? {
                    background: "linear-gradient(135deg, #6c63ff, #4f46e5)",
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
            gradient: "linear-gradient(135deg, #f87171, #ef4444)",
          },
          {
            label: "Pengeluaran",
            value: fmt(totalExpense),
            gradient: "linear-gradient(135deg, #fb923c, #f97316)",
          },
          {
            label: "Saldo",
            value: fmt(balance),
            gradient: "linear-gradient(135deg, #34d399, #10b981)",
          },
        ].map((c, i) => (
          <div
            key={i}
            className="rounded-2xl p-4 text-white shadow-lg"
            style={{ background: c.gradient }}
          >
            <p className="text-xs opacity-70 mb-1">{c.label}</p>
            <p className="text-xs md:text-sm font-extrabold">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div
        className="rounded-2xl p-5 shadow-sm border space-y-3"
        style={{ background: card, borderColor: border }}
      >
        <p className="text-sm font-bold" style={{ color: title }}>
          Tambah Transaksi
        </p>
        <input
          className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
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
            className="flex-1 min-w-0 rounded-xl px-4 py-2.5 text-sm outline-none"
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
            className="rounded-xl px-3 py-2.5 text-sm outline-none"
            style={{
              background: input,
              border: `1px solid ${inputBorder}`,
              color: inputText,
            }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <select
            className="rounded-xl px-3 py-2.5 text-sm outline-none"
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
            className="text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:opacity-90 transition-all w-full md:w-auto"
            style={{ background: "linear-gradient(135deg, #6c63ff, #4f46e5)" }}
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
            className="flex items-center justify-between rounded-xl px-5 py-3.5 border shadow-sm group"
            style={{ background: card, borderColor: border }}
          >
            <div>
              <p className="text-sm font-semibold" style={{ color: title }}>
                {t.label}
              </p>
              <p className="text-xs" style={{ color: sub }}>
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
