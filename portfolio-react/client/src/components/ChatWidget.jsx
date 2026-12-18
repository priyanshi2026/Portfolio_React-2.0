import { useEffect, useRef, useState } from "react";
import { quickAnswers } from "../data.js";

// Set VITE_CHAT_URL in client/.env to use the Firebase + Gemini backend.
// Without it, the chat answers from the quick answers in data.js.
const CHAT_URL = import.meta.env.VITE_CHAT_URL;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: "Hi! Ask me anything about Priyanshi." }]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView();
  }, [messages, open]);

  async function answer(message, history) {
    if (!CHAT_URL) {
      const hit = quickAnswers.find(([q]) => q === message);
      return hit ? hit[1] : "Good question! I don't have that one ready. Email me and I'll reply.";
    }
    const res = await fetch(CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data.reply;
  }

  async function send(question) {
    const message = question.trim();
    if (!message || busy) return;
    const history = messages.slice(1);
    setMessages([...messages, { role: "user", content: message }]);
    setText("");
    setBusy(true);
    try {
      const reply = await answer(message, history);
      setMessages((old) => [...old, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages((old) => [...old, { role: "assistant", content: err.message || "Something went wrong." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <section className="fixed bottom-20 right-4 z-20 flex max-h-[70vh] w-[min(360px,calc(100vw-2rem))] flex-col rounded-2xl border border-white/15 bg-zinc-900 p-4 shadow-2xl">
          <div className="flex-1 space-y-2 overflow-y-auto" aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${m.role === "user" ? "ml-auto bg-(--accent) text-black" : "bg-white/10"}`}>{m.content}</p>
            ))}
            {busy && <p className="text-sm text-zinc-400">Thinking…</p>}
            <div ref={end} />
          </div>
          <div className="my-2 flex flex-wrap gap-2">
            {quickAnswers.map(([q]) => (
              <button key={q} onClick={() => send(q)} disabled={busy}
                className="rounded-full border border-(--accent) px-3 py-1 text-xs disabled:opacity-50">{q}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} aria-label="Your question"
              placeholder="Ask a question" className="min-w-0 flex-1 rounded-lg border border-white/20 bg-black px-3 py-2 text-sm" />
            <button disabled={busy} className="rounded-lg bg-(--accent) px-4 text-sm font-medium text-black disabled:opacity-50">Send</button>
          </form>
        </section>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ask about me"
        className="fixed bottom-4 right-4 z-20 grid size-12 place-items-center rounded-full bg-(--accent) text-xl text-black shadow-lg">
        {open ? "×" : "💬"}
      </button>
    </>
  );
}
