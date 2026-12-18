import { useState } from "react";
import { EMAIL } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  // mailto only works if the device has a mail app, so also offer copy
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy my email:", EMAIL);
    }
  }

  return (
    <section className="pt-4 text-center">
      <Reveal as="h2" className="heading">Contact me</Reveal>
      <p className="mb-4 text-zinc-300">{EMAIL}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href={`mailto:${EMAIL}`} className="rounded-full bg-(--accent) px-6 py-2 font-medium text-black">Email me</a>
        <button onClick={copy} className="rounded-full border border-(--accent) px-6 py-2" aria-live="polite">
          {copied ? "Copied!" : "Copy email"}
        </button>
      </div>
    </section>
  );
}
