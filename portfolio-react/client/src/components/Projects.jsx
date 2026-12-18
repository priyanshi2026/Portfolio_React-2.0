import { projects } from "../data.js";
import Chips from "./Chips.jsx";
import Reveal from "./Reveal.jsx";

export default function Projects({ selected }) {
  return (
    <section id="projects">
      <Reveal as="h2" className="heading">Projects</Reveal>
      {projects.map(({ title, when, text, stack, Icon, gradient }) => (
        <Reveal key={title} className="mb-5 grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
          <p className="text-sm text-(--accent) sm:text-right">{when}</p>
          <article className={`flex gap-4 rounded-2xl border bg-zinc-900 p-5 ${selected && stack.includes(selected) ? "border-(--accent) ring-2 ring-(--accent)" : "border-zinc-800"}`}>
            <div className={`grid size-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${gradient} text-3xl text-black`} aria-hidden="true">
              <Icon />
            </div>
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-zinc-300">{text}</p>
              <Chips items={stack} selected={selected} />
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  );
}
