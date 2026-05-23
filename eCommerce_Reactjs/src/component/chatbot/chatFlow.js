const chatFlow = {
  start: {
    message: "Xin chào 👋 Bạn cần gì?",
    options: [
      { text: "🍔 Xem menu", next: "menu" },
      { text: "📦 Tra đơn hàng", next: "order" },
      { text: "📞 Liên hệ", next: "contact" }
    ]
  },

  menu: {
    message: "Bạn muốn ăn gì?",
    options: [
      { text: "🍕 Pizza", next: "pizza" },
      { text: "🥤 Trà sữa", next: "milk_tea" }
    ]
  },

  pizza: {
    message: "Pizza đang giảm giá 20% 🔥",
    options: [{ text: "⬅️ Quay lại", next: "start" }]
  },

  milk_tea: {
    message: "Trà sữa matcha rất ngon 😋",
    options: [{ text: "⬅️ Quay lại", next: "start" }]
  },

  order: {
    message: "Vui lòng nhập mã đơn hàng...",
    options: [{ text: "⬅️ Quay lại", next: "start" }]
  },

  contact: {
    message: "Liên hệ: 0123 456 789",
    options: [{ text: "⬅️ Quay lại", next: "start" }]
  }
};

export default chatFlow;