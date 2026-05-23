import { useState, useEffect, useRef } from "react";
import "../../css/chatbot.css";

function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { text: "Xin chào! Bạn cần gì?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const endRef = useRef(null);

  // 👉 Auto scroll xuống cuối
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔥 HANDLE SEND CHUẨN
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };

    // 👉 hiển thị tin nhắn user
    setMessages((prev) => [...prev, userMessage]);

    try {
      // 👉 gọi backend
      const res = await fetch("http://localhost:3001/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();

      const botMessage = {
        text: data.reply || "Không có phản hồi 😢",
        sender: "bot"
      };

      // 👉 hiển thị tin nhắn bot
      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { text: "Không kết nối được server 😢", sender: "bot" }
      ]);
    }

    setInput("");
  };

  return (
    <div className="chat-window">
      
      {/* HEADER */}
      <div className="chat-header">
        <span>Qiong Chatbot</span>
        <button onClick={onClose}>✖</button>
      </div>

      {/* BODY */}
      <div className="chat-body">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={endRef}></div>
      </div>

      {/* INPUT */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Nhập tin nhắn..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Gửi</button>
      </div>

    </div>
  );
}

export default ChatWindow;