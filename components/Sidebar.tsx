type SidebarProps = {
  note: string;
};

export default function Sidebar({ note }: SidebarProps) {
  return (
    <aside className="w-1/3 border-r p-4">
      <h1 className="mb-4 text-2xl font-bold">My Notes</h1>

      <div className="rounded-lg bg-gray-100 p-3">
        {note || "No note yet"}
      </div>
    </aside>
  );
}