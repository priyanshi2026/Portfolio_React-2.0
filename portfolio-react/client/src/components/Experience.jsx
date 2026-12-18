import { experience } from "../data.js";
import Chips from "./Chips.jsx";
import Reveal from "./Reveal.jsx";

export default function Experience({ selected }) {
  return (
    <section id="experience">
      <Reveal as="h2" className="heading">Experience</Reveal>
      {experience.map(({ company, role, when, where, text, stack }) => (
        <Reveal key={company} className="mb-5 grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
          <div className="text-sm text-zinc-400 sm:text-right">
            <p className="text-(--accent)">{when}</p>
            <p>{where}</p>
          </div>
          <article className={`rounded-2xl border bg-zinc-900 p-5 ${selected && stack.includes(selected) ? "border-(--accent) ring-2 ring-(--accent)" : "border-zinc-800"}`}>
            <h3 className="text-lg font-bold">{company}</h3>
            <p className="text-sm text-zinc-400">{role}</p>
            <p className="mt-2 text-zinc-300">{text}</p>
            <Chips items={stack} selected={selected} />
          </article>
        </Reveal>
      ))}
    </section>
  );
}
