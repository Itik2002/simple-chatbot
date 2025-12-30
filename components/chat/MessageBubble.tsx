export default function MessageBubble({ message }: any) {
  return (
    <div className={`message-row ${message.role}`}>
      <div className="message-bubble">
        {message.content}
      </div>
    </div>
  );
}
