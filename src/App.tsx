import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Finance from "./components/Finance";
import TodoList from "./components/TodoList";
import Notes from "./components/Notes";
import Dashboard from "./components/Dashboard";
import AITracker from "./components/AITracker";
import Goals from "./components/Goals";
import Schedule from "./components/Schedule";
import { theme } from "./theme";

export type Page =
  | "dashboard"
  | "finance"
  | "todo"
  | "notes"
  | "ai"
  | "goals"
  | "schedule";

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

export interface Goal {
  id: number;
  title: string;
  target: number;
  progress: number;
  category: "money" | "health" | "career" | "personal";
  deadline: string;
}

export interface ScheduleItem {
  id: number;
  title: string;
  date: string;
  time: string;
  type: "work" | "personal" | "finance" | "review";
  done: boolean;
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
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem("goals");
    return saved ? JSON.parse(saved) : [];
  });
  const [schedule, setSchedule] = useState<ScheduleItem[]>(() => {
    const saved = localStorage.getItem("schedule");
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
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);
  useEffect(() => {
    localStorage.setItem("schedule", JSON.stringify(schedule));
  }, [schedule]);
  useEffect(() => {
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [dark]);

  const bg = dark ? theme.darkBg : theme.lightBg;
  const bottomNavBg = dark ? theme.surfaceDark : theme.surfaceLight;
  const bottomNavBorder = dark ? theme.borderDark : theme.borderLight;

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
        className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8"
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
        {activePage === "ai" && (
          <AITracker
            transactions={transactions}
            todos={todos}
            notes={notes}
            dark={dark}
          />
        )}
        {activePage === "goals" && (
          <Goals goals={goals} setGoals={setGoals} dark={dark} />
        )}
        {activePage === "schedule" && (
          <Schedule
            schedule={schedule}
            setSchedule={setSchedule}
            dark={dark}
          />
        )}
      </main>

      {/* Bottom Nav Mobile */}
      <div
        className="fixed bottom-0 left-0 right-0 flex md:hidden z-50 border-t overflow-x-auto"
        style={{ background: bottomNavBg, borderColor: bottomNavBorder }}
      >
        {[
          { id: "dashboard", label: "Home", icon: "🏠" },
          { id: "finance", label: "Keuangan", icon: "💰" },
          { id: "todo", label: "To Do", icon: "✅" },
          { id: "notes", label: "Notes", icon: "📝" },
          { id: "ai", label: "AI", icon: "◎" },
          { id: "goals", label: "Goals", icon: "◇" },
          { id: "schedule", label: "Plan", icon: "□" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id as Page)}
            className="min-w-16 flex-1 flex flex-col items-center py-3 gap-1 text-xs font-semibold transition-all"
            style={{
              color:
                activePage === item.id ? theme.primary : dark ? "#7faaa4" : theme.muted,
            }}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
        <button
          onClick={() => setDark(!dark)}
          className="flex-1 flex flex-col items-center py-3 gap-1 text-xs font-semibold transition-all"
          style={{ color: dark ? theme.accent : theme.muted }}
        >
          <span className="text-lg">{dark ? "☀️" : "🌙"} </span>
          <span>{dark ? "Light" : "Dark"} </span>
        </button>
      </div>
    </div>
  );
}

export default App;
