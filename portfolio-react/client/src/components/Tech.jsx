import { tech } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Tech({ selected, setSelected }) {
  return (
    <section>
      <Reveal as="h2" className="heading">Technologies</Reveal>
      <p className="mb-4 text-center text-zinc-400">Tap a technology to highlight where I've used it.</p>
      <div className="flex flex-wrap justify-center gap-3">
        {tech.map(({ name, Icon, color }, i) => (
          <button key={name} onClick={() => setSelected(selected === name ? null : name)}
            aria-pressed={selected === name} style={{ "--c": color, animationDelay: `${-(i % 3)}s` }}
            className="float flex w-28 flex-col items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-2 py-3 text-xs transition hover:-translate-y-1 aria-pressed:bg-(--accent) aria-pressed:text-black">
            <Icon className="text-4xl" color={selected === name ? "#000" : color} />
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
