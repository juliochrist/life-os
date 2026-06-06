import { useState } from "react";
import type { ScheduleItem } from "../App";
import { smartGradient, theme } from "../theme";

interface Props {
  schedule: ScheduleItem[];
  setSchedule: (schedule: ScheduleItem[]) => void;
  dark: boolean;
}

const typeLabel = {
  work: "Work",
  personal: "Personal",
  finance: "Finance",
  review: "Review",
};

const typeColor = {
  work: theme.info,
  personal: theme.primary,
  finance: theme.accent,
  review: theme.success,
};

export default function Schedule({ schedule, setSchedule, dark }: Props) {
  const today = new Date().toISOString().split("T")[0];
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("09:00");
  const [type, setType] = useState<ScheduleItem["type"]>("work");

  const card = dark ? theme.surfaceDark : theme.surfaceLight;
  const border = dark ? theme.borderDark : theme.borderLight;
  const pageTitle = dark ? "#f8fffd" : theme.ink;
  const sub = dark ? "#91aaa6" : theme.muted;
  const input = dark ? "#142925" : "#f8fbfa";
  const inputText = dark ? "#ffffff" : "#334155";

  const sorted = [...schedule].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
  );
  const todayItems = sorted.filter((item) => item.date === today);
  const upcomingItems = sorted.filter((item) => item.date !== today);
  const doneToday = todayItems.filter((item) => item.done).length;

  const addItem = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle || !date || !time) return;
    const id = schedule.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    setSchedule([
      ...schedule,
      {
        id,
        title: cleanTitle,
        date,
        time,
        type,
        done: false,
      },
    ]);
    setTitle("");
    setDate(today);
    setTime("09:00");
    setType("work");
  };

  const addTemplate = (templateTitle: string, templateTime: string, itemType: ScheduleItem["type"]) => {
    const id = schedule.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    setSchedule([
      ...schedule,
      {
        id,
        title: templateTitle,
        date: today,
        time: templateTime,
        type: itemType,
        done: false,
      },
    ]);
  };

  const toggleDone = (id: number) => {
    setSchedule(
      schedule.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  };

  const deleteItem = (id: number) => {
    setSchedule(schedule.filter((item) => item.id !== id));
  };

  const renderItems = (items: ScheduleItem[]) =>
    items.map((item) => (
      <div
        key={item.id}
        className={`rounded-lg border p-4 flex items-center gap-4 group ${
          item.done ? "opacity-55" : ""
        }`}
        style={{ background: card, borderColor: border }}
      >
        <button
          onClick={() => toggleDone(item.id)}
          className="h-5 w-5 rounded-full border-2 flex-shrink-0"
          style={{
            borderColor: item.done ? theme.primary : border,
            background: item.done ? theme.primary : "transparent",
          }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full flex-shrink-0"
              style={{ background: typeColor[item.type] }}
            />
            <p
              className={`text-sm font-bold truncate ${item.done ? "line-through" : ""}`}
              style={{ color: pageTitle }}
            >
              {item.title}
            </p>
          </div>
          <p className="text-xs mt-1" style={{ color: sub }}>
            {item.date === today
              ? "Today"
              : new Date(item.date).toLocaleDateString("id-ID")}{" "}
            at {item.time} · {typeLabel[item.type]}
          </p>
        </div>
        <button
          onClick={() => deleteItem(item.id)}
          className="text-xs font-bold text-orange-500 opacity-0 group-hover:opacity-100 transition-all"
        >
          Delete
        </button>
      </div>
    ));

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="rounded-lg p-5 md:p-6 text-white" style={{ background: smartGradient }}>
        <p className="text-xs font-bold uppercase tracking-widest text-white/70">
          Schedule
        </p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mt-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">
              Run the day on purpose
            </h2>
            <p className="text-sm text-white/75 mt-2">
              Plan focus blocks, finance reviews, and personal commitments.
            </p>
          </div>
          <div>
            <p className="text-5xl font-extrabold">
              {doneToday}/{todayItems.length}
            </p>
            <p className="text-xs text-white/70">done today</p>
          </div>
        </div>
      </div>

      <div
        className="rounded-lg border p-5 space-y-3"
        style={{ background: card, borderColor: border }}
      >
        <p className="text-sm font-bold" style={{ color: pageTitle }}>
          Add Schedule
        </p>
        <input
          className="w-full rounded-lg px-4 py-2.5 text-sm outline-none border"
          style={{ background: input, borderColor: border, color: inputText }}
          placeholder="Example: Client call, review budget, gym..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && addItem()}
        />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-2">
          <input
            className="rounded-lg px-4 py-2.5 text-sm outline-none border"
            style={{ background: input, borderColor: border, color: inputText }}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
          <input
            className="rounded-lg px-4 py-2.5 text-sm outline-none border"
            style={{ background: input, borderColor: border, color: inputText }}
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
          <select
            className="rounded-lg px-4 py-2.5 text-sm outline-none border"
            style={{ background: input, borderColor: border, color: inputText }}
            value={type}
            onChange={(event) => setType(event.target.value as ScheduleItem["type"])}
          >
            {Object.entries(typeLabel).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <button
            onClick={addItem}
            className="rounded-lg px-5 py-2.5 text-sm font-bold text-white"
            style={{ background: smartGradient }}
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            ["Morning focus block", "09:00", "work"],
            ["Finance review", "17:00", "finance"],
            ["Daily shutdown", "21:00", "review"],
          ].map(([templateTitle, templateTime, itemType]) => (
            <button
              key={templateTitle}
              onClick={() =>
                addTemplate(
                  templateTitle,
                  templateTime,
                  itemType as ScheduleItem["type"],
                )
              }
              className="rounded-lg border px-3 py-2 text-xs font-semibold"
              style={{ borderColor: border, color: sub }}
            >
              {templateTitle}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="space-y-2">
          <h3 className="text-sm font-extrabold" style={{ color: pageTitle }}>
            Today
          </h3>
          {todayItems.length === 0 ? (
            <p className="text-sm text-center py-8" style={{ color: sub }}>
              No schedule for today.
            </p>
          ) : (
            renderItems(todayItems)
          )}
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-extrabold" style={{ color: pageTitle }}>
            Upcoming
          </h3>
          {upcomingItems.length === 0 ? (
            <p className="text-sm text-center py-8" style={{ color: sub }}>
              No upcoming plans yet.
            </p>
          ) : (
            renderItems(upcomingItems)
          )}
        </section>
      </div>
    </div>
  );
}
