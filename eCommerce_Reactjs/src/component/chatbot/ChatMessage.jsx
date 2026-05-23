function ChatMessage({ msg }) {
  return (
    <div className={`message ${msg.sender}`}>
      {msg.text}
    </div>
  );
}

export default ChatMessage;