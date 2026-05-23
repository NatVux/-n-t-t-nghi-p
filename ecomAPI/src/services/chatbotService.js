import db from "../models/index";

// 🔥 Hàm tính tồn kho (copy từ code của bạn)
const getStock = async (productDetailSizeId) => {

    let receiptDetail = await db.ReceiptDetail.findAll({
        where: { productDetailSizeId }
    });

    let orderDetail = await db.OrderDetail.findAll({
        where: { productId: productDetailSizeId }
    });

    let quantity = 0;

    // cộng nhập
    for (let j = 0; j < receiptDetail.length; j++) {
        quantity += receiptDetail[j].quantity;
    }

    // trừ xuất
    for (let k = 0; k < orderDetail.length; k++) {

        let order = await db.OrderProduct.findOne({
            where: { id: orderDetail[k].orderId }
        });

        if (order.statusId != 'S7') {
            quantity -= orderDetail[k].quantity;
        }
    }

    return quantity;
};