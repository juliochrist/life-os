import { useState } from "react";
import type { Goal } from "../App";
import { smartGradient, theme } from "../theme";

interface Props {
  goals: Goal[];
  setGoals: (goals: Goal[]) => void;
  dark: boolean;
}

const categories: Goal["category"][] = ["money", "health", "career", "personal"];

const categoryLabel = {
  money: "Money",
  health: "Health",
  career: "Career",
  personal: "Personal",
};

export default function Goals({ goals, setGoals, dark }: Props) {
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("100");
  const [category, setCategory] = useState<Goal["category"]>("personal");
  const [deadline, setDeadline] = useState("");

  const card = dark ? theme.surfaceDark : theme.surfaceLight;
  const border = dark ? theme.borderDark : theme.borderLight;
  const pageTitle = dark ? "#f8fffd" : theme.ink;
  const sub = dark ? "#91aaa6" : theme.muted;
  const input = dark ? "#142925" : "#f8fbfa";
  const inputText = dark ? "#ffffff" : "#334155";
  const track = dark ? "#1f3531" : "#e6f0ee";
  const totalProgress = goals.length
    ? Math.round(
        goals.reduce((sum, goal) => sum + Math.min(goal.progress / goal.target, 1), 0) /
          goals.length *
          100,
      )
    : 0;

  const addGoal = () => {
    const cleanTitle = title.trim();
    const numericTarget = Number(target);
    if (!cleanTitle || !numericTarget || numericTarget <= 0 || !deadline) return;

    const id = goals.reduce((max, goal) => Math.max(max, goal.id), 0) + 1;
    setGoals([
      ...goals,
      {
        id,
        title: cleanTitle,
        target: numericTarget,
        progress: 0,
        category,
        deadline,
      },
    ]);
    setTitle("");
    setTarget("100");
    setCategory("personal");
    setDeadline("");
  };

  const updateProgress = (id: number, progress: number) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id
          ? { ...goal, progress: Math.max(0, Math.min(progress, goal.target)) }
          : goal,
      ),
    );
  };

  const deleteGoal = (id: number) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div
        className="rounded-lg p-5 md:p-6 text-white"
        style={{ background: smartGradient }}
      >
        <p className="text-xs font-bold uppercase tracking-widest text-white/70">
          Goals
        </p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mt-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">
              Build the bigger system
            </h2>
            <p className="text-sm text-white/75 mt-2">
              Track targets with deadlines so the app becomes more than daily tasks.
            </p>
          </div>
          <div>
            <p className="text-5xl font-extrabold">{totalProgress}%</p>
            <p className="text-xs text-white/70">overall progress</p>
          </div>
        </div>
      </div>

      <div
        className="rounded-lg border p-5 space-y-3"
        style={{ background: card, borderColor: border }}
      >
        <p className="text-sm font-bold" style={{ color: pageTitle }}>
          Add Goal
        </p>
        <input
          className="w-full rounded-lg px-4 py-2.5 text-sm outline-none border"
          style={{ background: input, borderColor: border, color: inputText }}
          placeholder="Example: Emergency fund, gym streak, launch MVP..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-2">
          <input
            className="rounded-lg px-4 py-2.5 text-sm outline-none border"
            style={{ background: input, borderColor: border, color: inputText }}
            type="number"
            min="1"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
            placeholder="Target"
          />
          <input
            className="rounded-lg px-4 py-2.5 text-sm outline-none border"
            style={{ background: input, borderColor: border, color: inputText }}
            type="date"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
          />
          <select
            className="rounded-lg px-4 py-2.5 text-sm outline-none border"
            style={{ background: input, borderColor: border, color: inputText }}
            value={category}
            onChange={(event) => setCategory(event.target.value as Goal["category"])}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {categoryLabel[item]}
              </option>
            ))}
          </select>
          <button
            onClick={addGoal}
            className="rounded-lg px-5 py-2.5 text-sm font-bold text-white"
            style={{ background: smartGradient }}
          >
            Add
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {goals.length === 0 && (
          <p className="text-sm text-center py-10 md:col-span-2" style={{ color: sub }}>
            No goals yet. Add one target worth tracking.
          </p>
        )}
        {goals.map((goal) => {
          const percent = Math.min(Math.round((goal.progress / goal.target) * 100), 100);
          return (
            <div
              key={goal.id}
              className="rounded-lg border p-5 space-y-4"
              style={{ background: card, borderColor: border }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest" style={{ color: sub }}>
                    {categoryLabel[goal.category]}
                  </p>
                  <h3 className="text-base font-extrabold mt-1" style={{ color: pageTitle }}>
                    {goal.title}
                  </h3>
                  <p className="text-xs mt-1" style={{ color: sub }}>
                    Deadline {new Date(goal.deadline).toLocaleDateString("id-ID")}
                  </p>
                </div>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="text-xs font-bold text-orange-500"
                >
                  Delete
                </button>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span style={{ color: sub }}>
                    {goal.progress} / {goal.target}
                  </span>
                  <span className="font-bold" style={{ color: pageTitle }}>
                    {percent}%
                  </span>
                </div>
                <div className="h-2 rounded-full" style={{ background: track }}>
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${percent}%`, background: theme.primary }}
                  />
                </div>
              </div>
              <input
                className="w-full accent-teal-700"
                type="range"
                min="0"
                max={goal.target}
                value={goal.progress}
                onChange={(event) => updateProgress(goal.id, Number(event.target.value))}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
