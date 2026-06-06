import type { Note, Todo, Transaction } from "../App";
import { smartGradient, smartShadow, theme } from "../theme";
import { formatIdr, getAiSummary } from "../utils/insights";

interface Props {
  transactions: Transaction[];
  todos: Todo[];
  notes: Note[];
  dark: boolean;
}

const toneColor = {
  good: theme.success,
  warning: theme.warning,
  danger: theme.danger,
  info: theme.info,
};

export default function AITracker({ transactions, todos, notes, dark }: Props) {
  const summary = getAiSummary(transactions, todos, notes);
  const card = dark ? theme.surfaceDark : theme.surfaceLight;
  const border = dark ? theme.borderDark : theme.borderLight;
  const title = dark ? "#f8fffd" : theme.ink;
  const sub = dark ? "#91aaa6" : theme.muted;
  const track = dark ? "#1f3531" : "#e6f0ee";
  const categories = Object.entries(summary.expenseByCategory).sort(
    (a, b) => b[1] - a[1],
  );

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div
        className="rounded-lg p-5 md:p-6 text-white overflow-hidden relative"
        style={{ background: smartGradient, boxShadow: smartShadow }}
      >
        <div className="absolute inset-x-0 bottom-0 h-20 bg-black/10" />
        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">
              AI Tracker
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-2">
              Daily operating score
            </h2>
            <p className="text-sm text-white/75 mt-2 max-w-xl">
              Local assistant reading your cashflow, open tasks, and note activity.
            </p>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-6xl font-extrabold leading-none">
              {summary.focusScore}
            </span>
            <span className="text-sm text-white/70 pb-2">/ 100</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          ["Income", formatIdr(summary.income)],
          ["Expense", formatIdr(summary.expense)],
          ["Savings", `${summary.savingsRate}%`],
          ["Tasks", `${summary.taskCompletion}% done`],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg border p-4"
            style={{ background: card, borderColor: border }}
          >
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: sub }}>
              {label}
            </p>
            <p className="text-lg font-extrabold mt-2" style={{ color: title }}>
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-4">
        <div
          className="rounded-lg border p-5"
          style={{ background: card, borderColor: border }}
        >
          <h3 className="text-sm font-extrabold mb-4" style={{ color: title }}>
            Smart Recommendations
          </h3>
          <div className="space-y-3">
            {summary.insights.map((insight) => (
              <div
                key={insight.title}
                className="rounded-lg border p-4"
                style={{ borderColor: dark ? "#223f3b" : "#e5ecea" }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="mt-1 h-2.5 w-2.5 rounded-full flex-shrink-0"
                    style={{ background: toneColor[insight.tone] }}
                  />
                  <div>
                    <p className="text-sm font-bold" style={{ color: title }}>
                      {insight.title}
                    </p>
                    <p className="text-sm mt-1 leading-relaxed" style={{ color: sub }}>
                      {insight.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-lg border p-5"
          style={{ background: card, borderColor: border }}
        >
          <h3 className="text-sm font-extrabold mb-4" style={{ color: title }}>
            Expense Buckets
          </h3>
          {categories.length === 0 ? (
            <p className="text-sm py-8 text-center" style={{ color: sub }}>
              Add expenses to unlock category tracking.
            </p>
          ) : (
            <div className="space-y-4">
              {categories.map(([category, value]) => {
                const percent = summary.expense
                  ? Math.round((value / summary.expense) * 100)
                  : 0;
                return (
                  <div key={category}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-semibold" style={{ color: title }}>
                        {category}
                      </span>
                      <span style={{ color: sub }}>{formatIdr(value)}</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: track }}>
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${percent}%`,
                          background: percent > 45 ? theme.warning : theme.primary,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
