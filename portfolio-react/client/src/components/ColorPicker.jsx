import Reveal from "./Reveal.jsx";

const COLORS = [["Cyan", "#35c8d6"], ["Pink", "#f27ab0"], ["Gold", "#ffc857"], ["Violet", "#a78bfa"]];

export default function ColorPicker({ accent, setAccent }) {
  return (
    <section className="text-center">
      <Reveal as="h2" className="heading">Try a colour</Reveal>
      <div className="flex flex-wrap justify-center gap-2">
        {COLORS.map(([name, c]) => (
          <button key={name} onClick={() => setAccent(c)} aria-pressed={accent === c}
            className="rounded-full border border-(--accent) px-4 py-1 aria-pressed:bg-(--accent) aria-pressed:text-black">
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
