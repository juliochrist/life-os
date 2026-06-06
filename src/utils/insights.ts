import type { Note, Todo, Transaction } from "../App";

const EXPENSE_KEYWORDS = [
  { words: ["makan", "food", "kopi", "coffee", "resto"], category: "Food" },
  { words: ["grab", "gojek", "transport", "bensin", "parkir"], category: "Transport" },
  { words: ["token", "listrik", "wifi", "pulsa", "rent", "sewa"], category: "Bills" },
  { words: ["baju", "shopee", "tokopedia", "mall"], category: "Shopping" },
  { words: ["course", "buku", "kelas", "skill"], category: "Growth" },
];

export interface AiInsight {
  title: string;
  body: string;
  tone: "good" | "warning" | "danger" | "info";
}

export function formatIdr(value: number) {
  return value.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });
}

export function getMonthTransactions(transactions: Transaction[], month = new Date().getMonth()) {
  const year = new Date().getFullYear();
  return transactions.filter((transaction) => {
    const date = new Date(transaction.date);
    return date.getMonth() === month && date.getFullYear() === year;
  });
}

export function categorizeTransaction(label: string) {
  const lower = label.toLowerCase();
  return (
    EXPENSE_KEYWORDS.find((item) => item.words.some((word) => lower.includes(word)))
      ?.category || "General"
  );
}

export function getAiSummary(
  transactions: Transaction[],
  todos: Todo[],
  notes: Note[],
) {
  const monthTransactions = getMonthTransactions(transactions);
  const income = monthTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);
  const expense = monthTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0;
  const openTodos = todos.filter((todo) => !todo.done);
  const highPriorityOpen = openTodos.filter((todo) => todo.priority === "high");
  const completedTodos = todos.filter((todo) => todo.done).length;
  const taskCompletion = todos.length ? Math.round((completedTodos / todos.length) * 100) : 0;
  const recentNotes = notes.filter((note) => {
    const ageInDays =
      (Date.now() - new Date(note.updatedAt).getTime()) / (1000 * 60 * 60 * 24);
    return ageInDays <= 7;
  }).length;

  const expenseByCategory = monthTransactions
    .filter((item) => item.type === "expense")
    .reduce<Record<string, number>>((groups, item) => {
      const category = categorizeTransaction(item.label);
      groups[category] = (groups[category] || 0) + item.amount;
      return groups;
    }, {});

  const topExpenseCategory = Object.entries(expenseByCategory).sort(
    (a, b) => b[1] - a[1],
  )[0];

  const focusScore = Math.max(
    0,
    Math.min(
      100,
      48 +
        (taskCompletion >= 70 ? 18 : taskCompletion >= 40 ? 8 : -8) +
        (savingsRate >= 25 ? 16 : savingsRate >= 0 ? 6 : -14) +
        (recentNotes > 0 ? 8 : -4) -
        highPriorityOpen.length * 4,
    ),
  );

  const nextTask =
    highPriorityOpen[0] ||
    openTodos.find((todo) => todo.priority === "medium") ||
    openTodos[0] ||
    null;

  const insights: AiInsight[] = [];

  if (income === 0 && expense === 0) {
    insights.push({
      title: "Start tracking cashflow",
      body: "Add your first income and expense so the assistant can read your monthly pattern.",
      tone: "info",
    });
  } else if (expense > income) {
    insights.push({
      title: "Spending is above income",
      body: `This month is negative by ${formatIdr(Math.abs(balance))}. Pause non-essential spend until the next income lands.`,
      tone: "danger",
    });
  } else if (savingsRate < 20) {
    insights.push({
      title: "Savings rate is thin",
      body: `You are keeping ${savingsRate}% of income. Aim for 20%+ by trimming the largest expense bucket.`,
      tone: "warning",
    });
  } else {
    insights.push({
      title: "Cashflow looks healthy",
      body: `You are keeping ${savingsRate}% of income this month. Keep the rhythm and review big expenses weekly.`,
      tone: "good",
    });
  }

  if (topExpenseCategory) {
    insights.push({
      title: `${topExpenseCategory[0]} is the top spend`,
      body: `${formatIdr(topExpenseCategory[1])} went there this month. Tag future transactions clearly to make this sharper.`,
      tone: topExpenseCategory[1] > income * 0.35 && income > 0 ? "warning" : "info",
    });
  }

  if (nextTask) {
    insights.push({
      title: "Next best task",
      body: `${nextTask.text} is the strongest next move based on priority and status.`,
      tone: nextTask.priority === "high" ? "warning" : "info",
    });
  } else {
    insights.push({
      title: "Task queue is clear",
      body: "No open tasks right now. Add one focused outcome for today so the dashboard stays actionable.",
      tone: "good",
    });
  }

  if (recentNotes === 0) {
    insights.push({
      title: "No recent notes",
      body: "Capture one decision, idea, or lesson today. Notes make the app more useful over time.",
      tone: "info",
    });
  }

  return {
    balance,
    expense,
    expenseByCategory,
    focusScore,
    income,
    insights,
    nextTask,
    openTodos: openTodos.length,
    recentNotes,
    savingsRate,
    taskCompletion,
  };
}
