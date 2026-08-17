import { useEffect, useState } from "react";

function CursorGlow() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveGlow = (e) => {
      setCursor({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveGlow);

    return () => {
      window.removeEventListener("mousemove", moveGlow);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed h-15 w-15 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-2xl"
      style={{
        left: cursor.x,
        top: cursor.y,
      }}
    />
  );
}

export default CursorGlow;