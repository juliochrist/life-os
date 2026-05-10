import { useState } from "react";
import type { Todo } from "../App";

interface Props {
  todos: Todo[];
  setTodos: (t: Todo[]) => void;
}

const PRIORITY_STYLE = {
  high: { label: "🔴 High", bg: "#fee2e2", text: "#ef4444" },
  medium: { label: "🟡 Meidum", bg: "#fef9c3", text: "#ca8a04" },
  low: { label: "🟢 Low", bg: "#dcfce7", text: "#16a34a" },
};

export default function TodoList({ todos, setTodos }: Props) {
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

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl font-extrabold text-gray-800">✅ To Do</h2>
        <p className="text-sm text-gray-400">{remaining} tugas tersisa</p>
      </div>

      {/* Progress */}
      {todos.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Progress</span>
            <span>{percent}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${percent}%`,
                background: "linear-gradient(90deg, #6c63ff, #4f46e5)",
              }}
            />
          </div>
          <div className="flex gap-4 mt-3 text-xs text-gray-400">
            <span>✅ {done} beres</span>
            <span>⏳ {remaining} lagi yuk</span>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
        <p className="text-sm font-bold text-gray-700">Tambah Kerjaan</p>
        <input
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none placeholder:text-gray-300 focus:ring-2 focus:ring-indigo-300 text-gray-700"
          placeholder="Kerjaan lagi nih..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <div className="flex gap-2">
          <select
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 outline-none"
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
            className="text-white px-5 py-2.5 rounded-xl ttext-sm font-bold shadow-md hover:opacity-90 transition-all"
            style={{ background: "linear-gradient(135deg, #6c63ff, #4f46e5)" }}
          >
            + Tambah
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="space-y-2">
        {todos.length === 0 && (
          <p className="text-gray-300 text-sm text-center py-8">
            Belum ada kerjaan. Santai dulu! 😎
          </p>
        )}
        {todos
          .sort((a, b) => Number(a.done) - Number(b.done))
          .map((todo) => {
            const p = PRIORITY_STYLE[todo.priority];
            return (
              <div
                key={todo.id}
                className={`flex items-center gap-3 bg-white rounded-xl px-5 py-3.5 border border-gray-100 shadow-sm group transition-all ${todo.done ? "opacity-50" : ""}`}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className="w-5 h-5 rounded-full broder-2 flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    borderColor: todo.done ? "#6c63ff" : "#d1d5db",
                    background: todo.done ? "#6c63ff" : "transparent",
                  }}
                >
                  {todo.done && <span className="text-white text-xs">✓</span>}
                </button>
                <span
                  className={`flex-1 text-sm font-medium text-gray-700 ${todo.done ? "line-through text-gray-300" : ""}`}
                >
                  {todo.text}
                </span>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: p.bg, color: p.text }}
                >
                  {p.label}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-gray-200 hover:text-red-400 text-xs transition-all opacity-0 group-hover:opacity-100"
                >
                  x
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}
