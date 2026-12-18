// Each technology in its own small box
export default function Chips({ items, selected }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t}
          className={`rounded-md border px-2.5 py-1 text-xs transition ${selected === t ? "border-(--accent) bg-(--accent) text-black" : "border-(--accent)/50 bg-(--accent)/10 text-(--accent) hover:-translate-y-0.5 hover:bg-(--accent) hover:text-black"}`}>
          {t}
        </span>
      ))}
    </div>
  );
}
