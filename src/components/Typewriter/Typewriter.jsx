import { useEffect, useState } from "react";

export default function Typewriter({ text = "", speed = 40, ...props }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const safeText = typeof text === "string" ? text : "";
    const interval = setInterval(() => {
      setDisplayed((prev) => {
        if (i < safeText.length) {
          const next = prev + safeText[i];
          i++;
          return next;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <span {...props}>{displayed}</span>;
}