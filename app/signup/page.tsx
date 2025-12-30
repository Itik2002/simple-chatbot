"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signup } from "@/lib/api";

export default function SignupPage() {
  // basic fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // config fields
  const [enableMultichat, setEnableMultichat] = useState(true);
  const [enableChatHistory, setEnableChatHistory] = useState(true);
  const [enableRag, setEnableRag] = useState(true);
  const [enableTool, setEnableTool] = useState(true);

  const router = useRouter();

  const handleSignup = async () => {
    const payload = {
      email,
      password,
      config: {
        enable_multichat: enableMultichat,
        enable_chat_history: enableChatHistory,
        enable_rag: enableRag,
        enable_tool: enableTool,
      },
    };

    await signup(payload);
    router.push("/login");
  };

  return (
    <div className="container">
      <h2>Signup</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <h3>Configuration</h3>

      <label>
        <input
          type="checkbox"
          checked={enableMultichat}
          onChange={() => setEnableMultichat(!enableMultichat)}
        />
        Enable Multi Chat
      </label>

      <label>
        <input
          type="checkbox"
          checked={enableChatHistory}
          onChange={() => setEnableChatHistory(!enableChatHistory)}
        />
        Enable Chat History
      </label>

      <label>
        <input
          type="checkbox"
          checked={enableRag}
          onChange={() => setEnableRag(!enableRag)}
        />
        Enable RAG
      </label>

      <label>
        <input
          type="checkbox"
          checked={enableTool}
          onChange={() => setEnableTool(!enableTool)}
        />
        Enable Tools
      </label>

      <button onClick={handleSignup}>Create Account</button>
    </div>
  );
}
