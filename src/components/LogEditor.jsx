import { useState } from "react";

export default function LogEditor({ selectedDate }) {
  const [text, setText] = useState("");

  const saveEntry = () => {
    console.log("Save log:", {
      date: selectedDate,
      message: text,
      tag: "CP",
    });
    setText("");
  };

  return (
    <div className="log-editor">
      <h3>Add a new log (private)</h3>
      <textarea
        className="log-editor-textarea"
        placeholder="type here..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button className="save-button" onClick={saveEntry}>
        Save Log
      </button>
    </div>
  );
}
