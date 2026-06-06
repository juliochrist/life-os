import { useState } from "react";
import type { Todo } from "../App";
import { smartGradient, theme } from "../theme";

interface Props {
  todos: Todo[];
  setTodos: (t: Todo[]) => void;
  dark: boolean;
}

const PRIORITY_STYLE = {
  high: { label: "High", bg: "#fff1e6", text: "#ea580c" },
  medium: { label: "Medium", bg: "#ecfeff", text: "#0891b2" },
  low: { label: "Low", bg: "#dcfce7", text: "#15803d" },
};

export default function TodoList({ todos, setTodos, dark }: Props) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, done: false, priority }]);
    setText("");
  };

  const addTemplate = (template: string, level: "high" | "medium" | "low") => {
    const id = todos.reduce((max, todo) => Math.max(max, todo.id), 0) + 1;
    setTodos([...todos, { id, text: template, done: false, priority: level }]);
  };

  const toggleTodo = (id: number) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id: number) => setTodos(todos.filter((t) => t.id !== id));

  const remaining = todos.filter((t) => !t.done).length;
  const done = todos.filter((t) => t.done).length;
  const percent =
    todos.length > 0 ? Math.round((done / todos.length) * 100) : 0;

  const card = dark ? theme.surfaceDark : theme.surfaceLight;
  const border = dark ? theme.borderDark : theme.borderLight;
  const title = dark ? "#f8fffd" : theme.ink;
  const sub = dark ? "#91aaa6" : theme.muted;
  const input = dark ? "#142925" : "#f8fbfa";
  const inputBorder = dark ? theme.borderDark : theme.borderLight;
  const inputText = dark ? "#ffffff" : "#334155";
  const nextTask = todos.find((todo) => !todo.done && todo.priority === "high") || todos.find((todo) => !todo.done);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-end justify-between">
        <h2
          className="text-xl md:text-2xl font-extrabold"
          style={{ color: title }}
        >
          To Do
        </h2>
        <p className="text-sm" style={{ color: sub }}>
          {remaining} tugas tersisa
        </p>
      </div>

      {todos.length > 0 && (
        <div
          className="rounded-lg p-5 shadow-sm border"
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
            style={{ background: dark ? "#1f3531" : "#e6f0ee" }}
          >
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${percent}%`,
                background: smartGradient,
              }}
            />
          </div>
          <div className="flex gap-4 mt-3 text-xs" style={{ color: sub }}>
            <span>{done} selesai</span>
            <span>{remaining} tersisa</span>
          </div>
        </div>
      )}

      <div
        className="rounded-lg p-5 text-white"
        style={{ background: smartGradient }}
      >
        <p className="text-xs font-bold uppercase tracking-widest text-white/70">
          Focus Recommendation
        </p>
        <p className="text-lg font-extrabold mt-2">
          {nextTask ? nextTask.text : "Create one priority for today"}
        </p>
        <p className="text-sm text-white/75 mt-1">
          {nextTask
            ? "Finish this first before adding more work."
            : "A useful day starts with one clear outcome."}
        </p>
      </div>

      <div
        className="rounded-lg p-5 shadow-sm border space-y-3"
        style={{ background: card, borderColor: border }}
      >
        <p className="text-sm font-bold" style={{ color: title }}>
          Tambah Tugas
        </p>
        <input
          className="w-full rounded-lg px-4 py-2.5 text-sm outline-none"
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
            className="flex-1 rounded-lg px-3 py-2.5 text-sm outline-none"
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
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
          <button
            onClick={addTodo}
            className="text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:opacity-90 transition-all"
            style={{ background: smartGradient }}
          >
            + Tambah
          </button>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            ["Review spending", "medium"],
            ["Plan tomorrow", "low"],
            ["Finish priority work", "high"],
          ].map(([template, level]) => (
            <button
              key={template}
              onClick={() => addTemplate(template, level as "high" | "medium" | "low")}
              className="rounded-lg border px-3 py-2 text-xs font-semibold"
              style={{ borderColor: inputBorder, color: sub }}
            >
              {template}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {todos.length === 0 && (
          <p className="text-sm text-center py-8" style={{ color: sub }}>
            Belum ada tugas. Tambah satu prioritas hari ini.
          </p>
        )}
        {[...todos]
          .sort((a, b) => Number(a.done) - Number(b.done))
          .map((todo) => {
            const p = PRIORITY_STYLE[todo.priority];
            return (
              <div
                key={todo.id}
                className={`flex items-center gap-3 rounded-lg px-5 py-3.5 border shadow-sm group transition-all ${todo.done ? "opacity-50" : ""}`}
                style={{ background: card, borderColor: border }}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    borderColor: todo.done ? theme.primary : "#d1d5db",
                    background: todo.done ? theme.primary : "transparent",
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
