import { useState } from "react";

export default function ProjectInput({ onSubmit }) {
  const [text, setText] = useState("");

  return (
    <div className="card">
      <h3 className="font-semibold mb-2">🧠 Describe your project</h3>

      <textarea
        className="w-full border rounded p-2 mb-2"
        rows="4"
        placeholder="e.g. Building a fintech app with 3 developers and tight deadlines"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 py-2 rounded"
        onClick={() => onSubmit(text)}
      >
        Generate UI
      </button>
    </div>
  );
}
