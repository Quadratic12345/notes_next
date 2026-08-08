type EditorProps = {
  note: string;
  setNote: (note: string) => void;
  saveNote: () => void;
};

export default function Editor({
  note,
  setNote,
  saveNote,
}: EditorProps) {
  return (
    <section className="flex-1 p-6">
      <h2 className="mb-4 text-xl font-semibold">Editor</h2>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your note..."
        className="h-64 w-full rounded-lg border p-4"
      />

      <button
        onClick={saveNote}
        className="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-white"
      >
        Save Note
      </button>
    </section>
  );
}