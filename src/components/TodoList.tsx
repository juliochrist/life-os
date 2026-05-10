import { useState } from "react";
import type { Todo } from "../App";

interface Props {
  todos: Todo[];
  setTodos: (t: Todo[]) => void;
  dark: boolean;
}

const PRIORITY_STYLE = {
  high: { label: "🔴 High", bg: "#fee2e2", text: "#ef4444" },
  medium: { label: "🟡 Medium", bg: "#fef9c3", text: "#ca8a04" },
  low: { label: "🟢 Low", bg: "#dcfce7", text: "#16a34a" },
};

export default function TodoList({ todos, setTodos, dark }: Props) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, done: false, priority }]);
    setText("");
  };

  const toggleTodo = (id: number) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id: number) => setTodos(todos.filter((t) => t.id !== id));

  const remaining = todos.filter((t) => !t.done).length;
  const done = todos.filter((t) => t.done).length;
  const percent =
    todos.length > 0 ? Math.round((done / todos.length) * 100) : 0;

  const card = dark ? "#1a1a1a" : "#ffffff";
  const border = dark ? "#2a2a2a" : "#f3f4f6";
  const title = dark ? "#ffffff" : "#1f2937";
  const sub = dark ? "#666" : "#6b7280";
  const input = dark ? "#2a2a2a" : "#f9fafb";
  const inputBorder = dark ? "#3a3a3a" : "#e5e7eb";
  const inputText = dark ? "#ffffff" : "#374151";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-end justify-between">
        <h2
          className="text-xl md:text-2xl font-extrabold"
          style={{ color: title }}
        >
          ✅ To Do
        </h2>
        <p className="text-sm" style={{ color: sub }}>
          {remaining} tugas tersisa
        </p>
      </div>

      {todos.length > 0 && (
        <div
          className="rounded-2xl p-5 shadow-sm border"
          style={{ background: card, borderColor: border }}
        >
          <div
            className="flex justify-between text-xs mb-2"
            style={{ color: sub }}
          >
            <span>Progress</span>
            <span>{percent}%</span>
          </div>
          <div
            className="w-full rounded-full h-2"
            style={{ background: dark ? "#2a2a2a" : "#f3f4f6" }}
          >
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${percent}%`,
                background: "linear-gradient(90deg, #6c63ff, #4f46e5)",
              }}
            />
          </div>
          <div className="flex gap-4 mt-3 text-xs" style={{ color: sub }}>
            <span>✅ {done} selesai</span>
            <span>⏳ {remaining} tersisa</span>
          </div>
        </div>
      )}

      <div
        className="rounded-2xl p-5 shadow-sm border space-y-3"
        style={{ background: card, borderColor: border }}
      >
        <p className="text-sm font-bold" style={{ color: title }}>
          Tambah Tugas
        </p>
        <input
          className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
          style={{
            background: input,
            border: `1px solid ${inputBorder}`,
            color: inputText,
          }}
          placeholder="Tugas baru..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <div className="flex gap-2">
          <select
            className="flex-1 rounded-xl px-3 py-2.5 text-sm outline-none"
            style={{
              background: input,
              border: `1px solid ${inputBorder}`,
              color: inputText,
            }}
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "high" | "medium" | "low")
            }
          >
            <option value="high">🔴 High Priority</option>
            <option value="medium">🟡 Medium Priority</option>
            <option value="low">🟢 Low Priority</option>
          </select>
          <button
            onClick={addTodo}
            className="text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:opacity-90 transition-all"
            style={{ background: "linear-gradient(135deg, #6c63ff, #4f46e5)" }}
          >
            + Tambah
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {todos.length === 0 && (
          <p className="text-sm text-center py-8" style={{ color: sub }}>
            Belum ada tugas. Santai dulu! 😎
          </p>
        )}
        {[...todos]
          .sort((a, b) => Number(a.done) - Number(b.done))
          .map((todo) => {
            const p = PRIORITY_STYLE[todo.priority];
            return (
              <div
                key={todo.id}
                className={`flex items-center gap-3 rounded-xl px-5 py-3.5 border shadow-sm group transition-all ${todo.done ? "opacity-50" : ""}`}
                style={{ background: card, borderColor: border }}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    borderColor: todo.done ? "#6c63ff" : "#d1d5db",
                    background: todo.done ? "#6c63ff" : "transparent",
                  }}
                >
                  {todo.done && <span className="text-white text-xs">✓</span>}
                </button>
                <span
                  className={`flex-1 text-sm font-medium ${todo.done ? "line-through" : ""}`}
                  style={{ color: todo.done ? sub : title }}
                >
                  {todo.text}
                </span>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full hidden md:inline"
                  style={{ background: p.bg, color: p.text }}
                >
                  {p.label}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-400 text-xs opacity-0 group-hover:opacity-100 transition-all"
                >
                  ✕
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}
