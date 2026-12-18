import { useEffect, useRef, useState } from "react";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Types each word, deletes it, then moves to the next
export function useTyping(words) {
  const [text, setText] = useState(reducedMotion() ? words.join(" · ") : "");
  useEffect(() => {
    if (reducedMotion()) return;
    let word = 0, length = 0, step = 1;
    const timer = setInterval(() => {
      length += step;
      setText(words[word].slice(0, Math.max(length, 0)));
      if (length >= words[word].length + 12) step = -1;
      if (length <= 0) { step = 1; word = (word + 1) % words.length; }
    }, 90);
    return () => clearInterval(timer);
  }, [words]);
  return text;
}

// Counts from 0 up to a number
export function useCount(target) {
  const [n, setN] = useState(reducedMotion() ? target : 0);
  useEffect(() => {
    if (reducedMotion()) return;
    const timer = setInterval(() => setN((v) => {
      const next = Math.min(target, v + Math.ceil(target / 40));
      if (next === target) clearInterval(timer);
      return next;
    }), 35);
    return () => clearInterval(timer);
  }, [target]);
  return n;
}

// Fades an element in when it scrolls into view
export function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return setShown(true);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect(); }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}
