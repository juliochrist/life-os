import { useState } from "react";
import type { Note } from "../App";
import { smartGradient, theme } from "../theme";

interface Props {
  notes: Note[];
  setNotes: (n: Note[]) => void;
  dark: boolean;
}

const COLORS = ["#ccfbf1", "#dbeafe", "#fef3c7", "#dcfce7", "#f1f5f9"];

export default function Notes({ notes, setNotes, dark }: Props) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const selected = notes.find((n) => n.id === selectedId);

  const newNote = () => {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const note: Note = {
      id: Date.now(),
      title: "Untitled",
      content: "",
      color,
      updatedAt: new Date().toISOString(),
    };
    setNotes([note, ...notes]);
    setSelectedId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const newTemplateNote = (templateTitle: string, templateContent: string) => {
    const id = notes.reduce((max, note) => Math.max(max, note.id), 0) + 1;
    const color = COLORS[id % COLORS.length];
    const note: Note = {
      id,
      title: templateTitle,
      content: templateContent,
      color,
      updatedAt: new Date().toISOString(),
    };
    setNotes([note, ...notes]);
    selectNote(note);
  };

  const saveNote = () => {
    if (!selectedId) return;
    setNotes(
      notes.map((n) =>
        n.id === selectedId
          ? {
              ...n,
              title: title || "Untitled",
              content,
              updatedAt: new Date().toISOString(),
            }
          : n,
      ),
    );
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter((n) => n.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
      setTitle("");
      setContent("");
    }
  };

  const selectNote = (note: Note) => {
    setSelectedId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const card = dark ? theme.surfaceDark : theme.surfaceLight;
  const border = dark ? theme.borderDark : theme.borderLight;
  const title2 = dark ? "#f8fffd" : theme.ink;
  const sub = dark ? "#91aaa6" : theme.muted;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <h2
          className="text-xl md:text-2xl font-extrabold"
          style={{ color: title2 }}
        >
          Notes
        </h2>
        <button
          onClick={newNote}
          className="text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:opacity-90 transition-all"
          style={{ background: smartGradient }}
        >
          + Note Baru
        </button>
      </div>

      {!selectedId && (
        <div
          className="rounded-lg border p-4"
          style={{ background: card, borderColor: border }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: sub }}>
            Quick Capture
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {[
              ["Daily Review", "Win:\n\nProblem:\n\nNext action:"],
              ["Money Lesson", "What happened:\n\nWhy:\n\nRule for next time:"],
              ["Idea", "Idea:\n\nWhy it matters:\n\nFirst experiment:"],
            ].map(([templateTitle, templateContent]) => (
              <button
                key={templateTitle}
                onClick={() => newTemplateNote(templateTitle, templateContent)}
                className="rounded-lg border px-3 py-3 text-left text-sm font-semibold"
                style={{ borderColor: border, color: title2 }}
              >
                {templateTitle}
              </button>
            ))}
          </div>
        </div>
      )}

      {notes.length === 0 && !selectedId && (
        <div className="text-center py-16">
          <p className="text-sm" style={{ color: sub }}>
            Belum ada notes. Buat yang pertama.
          </p>
        </div>
      )}

      {notes.length > 0 && !selectedId && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              onClick={() => selectNote(note)}
              className="rounded-lg p-5 cursor-pointer group relative shadow-sm hover:shadow-md transition-all"
              style={{ background: note.color }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNote(note.id);
                }}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-xs opacity-0 group-hover:opacity-100 transition-all"
              >
                ✕
              </button>
              <p className="font-bold text-gray-700 text-sm mb-1 truncate">
                {note.title}
              </p>
              <p className="text-xs text-gray-500 line-clamp-3">
                {note.content || "Kosong..."}
              </p>
              <p className="text-xs text-gray-400 mt-3">
                {new Date(note.updatedAt).toLocaleDateString("id-ID")}
              </p>
            </div>
          ))}
        </div>
      )}

      {selectedId && selected && (
        <div
          className="rounded-lg shadow-sm border overflow-hidden"
          style={{ background: card, borderColor: border }}
        >
          <div
            className="flex items-center justify-between px-5 py-3 border-b"
            style={{ background: selected.color, borderColor: border }}
          >
            <input
              className="bg-transparent text-lg font-extrabold text-gray-700 outline-none placeholder:text-gray-400 flex-1"
              placeholder="Judul..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={saveNote}
            />
            <button
              onClick={() => {
                saveNote();
                setSelectedId(null);
              }}
              className="text-xs text-gray-500 hover:text-gray-700 font-semibold ml-4"
            >
              ← Kembali
            </button>
          </div>
          <textarea
            className="w-full p-5 text-sm outline-none resize-none leading-relaxed"
            style={{ minHeight: "400px", background: card, color: title2 }}
            placeholder="Tulis sesuatu..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onBlur={saveNote}
          />
        </div>
      )}
    </div>
  );
}
