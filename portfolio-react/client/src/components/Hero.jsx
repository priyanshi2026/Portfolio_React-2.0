import { roles, socials } from "../data.js";
import { useTyping } from "../hooks.js";

export default function Hero() {
  const role = useTyping(roles);
  return (
    <header className="flex flex-col items-center gap-6 pt-6 text-center">
      <nav className="flex w-full justify-end gap-5 text-3xl" aria-label="Profile links">
        {socials.map(({ name, href, Icon }) => (
          <a key={name} href={href} aria-label={name} target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener" className="transition hover:-translate-y-1 hover:text-(--accent)">
            <Icon />
          </a>
        ))}
      </nav>
      <img src="/photo.jpg" alt="Priyanshi Tiwari" width="340" height="412"
        className="float aspect-[600/727] w-[min(340px,100%)] rounded-2xl border-2 border-(--accent) object-cover" />
      <div className="enter">
        <h1 className="text-5xl font-light sm:text-7xl">Priyanshi Tiwari</h1>
        <p className="mt-2 min-h-8 text-xl text-(--accent)" aria-label={roles.join(", ")}>{role}&nbsp;</p>
        <p className="mx-auto mt-3 max-w-xl text-zinc-400">
          Bachelor of Technology in CSE with Artificial Intelligence student at Galgotias College of Engineering and Technology. I build responsive web apps with
          React, Node.js and Express, and add AI features with the OpenAI API.
        </p>
      </div>
    </header>
  );
}
