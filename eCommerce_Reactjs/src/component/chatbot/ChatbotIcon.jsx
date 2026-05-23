import "../../css/chatbot.css";
function ChatbotIcon({ onClick }) {
  return (
    <div className="chatbot-icon" onClick={onClick}>
      💬
    </div>
  );
}

export default ChatbotIcon;