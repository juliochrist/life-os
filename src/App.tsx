import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Finance from "./components/Finance";
import TodoList from "./components/TodoList";
import Notes from "./components/Notes";
import Dashboard from "./components/Dashboard";

type Page = "dashboard" | "finance" | "todo" | "notes";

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
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ fontFamily: " 'Plus Jakarta Sans', sans-serif" }}
    >
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main
        className="flex-1 overflow-y-auto p-8"
        style={{ background: "#f8f7ff" }}
      >
        {activePage === "dashboard" && (
          <Dashboard transactions={transactions} todos={todos} notes={notes} />
        )}
        {activePage === "finance" && (
          <Finance
            transactions={transactions}
            setTransactions={setTransactions}
          />
        )}
        {activePage === "todo" && (
          <TodoList todos={todos} setTodos={setTodos} />
        )}
        {activePage === "notes" && <Notes notes={notes} setNotes={setNotes} />}
      </main>
    </div>
  );
}

export default App;
