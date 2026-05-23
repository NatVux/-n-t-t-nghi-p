import db from "../models/index";

const handleChat = async (req, res) => {
const text = req.body.message.toLowerCase();
console.log("REQ:", req.body);
  try {

    // 👉 TRA ĐƠN HÀNG
    if (text.includes("đơn hàng")) {
      const orderId = text.match(/\d+/)?.[0];

      if (!orderId) {
        return res.json({ reply: "Bạn nhập mã đơn hàng nhé!" });
      }

      const order = await db.OrderProduct.findOne({
        where: { id: orderId }
      });

      if (!order) {
        return res.json({ reply: "Không tìm thấy đơn hàng 😢" });
      }

      return res.json({
        reply: `Đơn #${orderId} đang ở trạng thái: ${order.status}`
      });
    }

    // 👉 TÌM SẢN PHẨM
    if (text.includes("áo") || text.includes("giày")) {
      const products = await db.Product.findAll({
        where: {
          name: {
            [db.Sequelize.Op.like]: `%${text}%`
          }
        },
        limit: 3
      });

      if (products.length === 0) {
        return res.json({ reply: "Không tìm thấy sản phẩm 😢" });
      }

      let reply = "Tôi tìm thấy:\n";
      products.forEach(p => {
        reply += `- ${p.name}\n`;
      });

      return res.json({ reply });
    }

    // 👉 DEFAULT
    return res.json({ reply: "Tôi chưa hiểu 😅" });

  } catch (error) {
    return res.status(500).json({ reply: "Lỗi server 😢" });
  }
};

module.exports = {
  handleChat
};