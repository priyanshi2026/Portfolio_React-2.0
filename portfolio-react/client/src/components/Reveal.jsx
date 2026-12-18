import { useReveal } from "../hooks.js";

export default function Reveal({ as: Tag = "div", className = "", ...props }) {
  const [ref, shown] = useReveal();
  return <Tag ref={ref} className={`reveal ${shown ? "shown" : ""} ${className}`} {...props} />;
}
