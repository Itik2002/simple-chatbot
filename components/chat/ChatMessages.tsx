import MessageBubble from "./MessageBubble";

export default function ChatMessages({ messages }: any) {
  return (
    <div className="chat-messages">
      {messages.map((msg: any, i: number) => (
        <MessageBubble key={i} message={msg} />
      ))}
    </div>
  );
}

