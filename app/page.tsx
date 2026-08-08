"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Editor from "@/components/Editor";

export default function Home() {
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");

  function saveNote() {
    setSavedNote(note);
  }

  return (
    <main className="flex min-h-screen">
      <Sidebar note={savedNote} />

      <Editor
        note={note}
        setNote={setNote}
        saveNote={saveNote}
      />
    </main>
  );
}