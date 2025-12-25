import { useState } from "react";

export default function LeaveItHere() {
  const [text, setText] = useState("");

  return (
    <div className="screen">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="You don’t need to explain. Just let it out."
        style={{
             width: "100%",
            height: "120px",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid var(--border-soft)",
            background: "#faf8ff",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.9rem",
}}


      />

   <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
  <button
    style={{
        flex: 1,
        padding: "10px",
        borderRadius: "10px",
        border: "1px solid var(--border-soft)",
        background: "var(--bg-soft)",
        fontSize: "0.85rem",
        color: "var(--text-main)",
        }}

    onClick={() => localStorage.setItem("note", text)}
  >
    Keep it
  </button>

  <button
    style={{
        flex: 1,
        padding: "10px",
        borderRadius: "10px",
        border: "1px solid var(--border-soft)",
        background: "var(--bg-soft)",
        fontSize: "0.85rem",
        color: "var(--text-main)",
        }}

    onClick={() => setText("")}
  >
    Let it go
  </button>
</div>
    </div>
  );
}
