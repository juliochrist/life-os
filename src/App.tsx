import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Finance from "./components/Finance";
import TodoList from "./components/TodoList";
import Notes from "./components/Notes";
import Dashboard from "./components/Dashboard";

export type Page = "dashboard" | "finance" | "todo" | "notes";

export interface Transaction {
  id: number;
  label: string;
  amount: number;
  type: "income" | "expense";
  date: string;
}

export interface Todo {
  id: number;
  text: string;
  done: boolean;
  priority: "high" | "medium" | "low";
}

export interface Note {
  id: number;
  title: string;
  content: string;
  color: string;
  updatedAt: string;
}

function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("dark") === "true";
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("toods");
    return saved ? JSON.parse(saved) : [];
  });
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  // Auto save ke localStorage setiap ada perubahan
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  useEffect(() => {
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [dark]);

  const bg = dark ? "#0f0f0f" : "#f8f7ff";
  const bottomNavBg = dark ? "#1a1a1a" : "#ffffff";
  const bottomNavBorder = dark ? "#2a2a2a" : "#f3f4f6";

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: bg }}
    >
      <div className="hidden md:block">
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          dark={dark}
          setDark={setDark}
        />
      </div>

      <main
        className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md-pb-8"
        style={{ background: bg }}
      >
        {activePage === "dashboard" && (
          <Dashboard
            transactions={transactions}
            todos={todos}
            notes={notes}
            dark={dark}
          />
        )}
        {activePage === "finance" && (
          <Finance
            transactions={transactions}
            setTransactions={setTransactions}
            dark={dark}
          />
        )}
        {activePage === "todo" && (
          <TodoList todos={todos} setTodos={setTodos} dark={dark} />
        )}
        {activePage === "notes" && (
          <Notes notes={notes} setNotes={setNotes} dark={dark} />
        )}
      </main>

      {/* Bottom Nav Mobile */}
      <div
        className="fixed bottom-0 left-0 right-0 flex md:hidden z-50 broder-t"
        style={{ background: bottomNavBg, borderColor: bottomNavBorder }}
      >
        {[
          { id: "dashboard", label: "Home", icon: "🏠" },
          { id: "finance", label: "Keuangan", icon: "💰" },
          { id: "todo", label: "To Do", icon: "✅" },
          { id: "notes", label: "Notes", icon: "📝" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id as Page)}
            className="flex-1 flex flex-col items-center py-3 gap-1 text-xs font-semibold transition-all"
            style={{
              color:
                activePage === item.id ? "#6c63ff" : dark ? "#666" : "#9ca3af",
            }}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
        <button
          onClick={() => setDark(!dark)}
          className="flex-1 flex flex-col items-center py-3 gap-1 text-xs font-semibold transition-all"
          style={{ color: dark ? "#6c63ff" : "#9ca3af" }}
        >
          <span className="text-lg">{dark ? "☀️" : "🌙"} </span>
          <span>{dark ? "Light" : "Dark"} </span>
        </button>
      </div>
    </div>
  );
}

export default App;
