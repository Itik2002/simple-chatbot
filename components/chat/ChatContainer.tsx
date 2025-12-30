"use client";

import { useState } from "react";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import ChatEmptyState from "./ChatEmptyState";

export default function ChatContainer() {
  const [messages, setMessages] = useState<any[]>([]);

  if (messages.length === 0) {
    return (
      <div className="chat-home">
        <ChatEmptyState />
        <ChatInput setMessages={setMessages} disabled />
      </div>
    );
  }

  return (
    <div className="chat-page">
      <ChatMessages messages={messages} />
      <ChatInput setMessages={setMessages} />
    </div>
  );
}
