import { useState } from "react";

export default function ChatInput({ setMessages, disabled = false }: any) {
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text.trim()) return;

    setMessages((prev: any) => [
      ...prev,
      { role: "user", content: text },
      { role: "assistant", content: "Sure! Let's do it step by step." }
    ]);

    setText("");
  };

  return (
    <div className="chat-input">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask anything..."
        disabled={disabled}
      />
      <button onClick={sendMessage} disabled={disabled}>
        Send
      </button>
    </div>
  );
}
