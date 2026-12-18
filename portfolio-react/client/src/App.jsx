import { useState } from "react";
import Hero from "./components/Hero.jsx";
import Tech from "./components/Tech.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import ColorPicker from "./components/ColorPicker.jsx";
import Contact from "./components/Contact.jsx";
import ChatWidget from "./components/ChatWidget.jsx";

export default function App() {
  const [accent, setAccent] = useState("#35c8d6");
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ "--accent": accent }} className="relative min-h-screen overflow-hidden">
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />
      <main className="relative mx-auto max-w-3xl px-5 pb-28">
        <Hero />
        <Tech selected={selected} setSelected={setSelected} />
        <Projects selected={selected} />
        <Experience selected={selected} />
        <ColorPicker accent={accent} setAccent={setAccent} />
        <Contact />
      </main>
      <ChatWidget />
    </div>
  );
}
