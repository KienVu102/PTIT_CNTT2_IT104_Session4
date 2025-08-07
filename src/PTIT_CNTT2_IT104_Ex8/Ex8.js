"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product1 = { id: "P01", name: "Áo sơ mi", price: 250000 };
const product2 = { id: "P02", name: "Quần tây", price: 400000 };
const order = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        { product: product1, quantity: 2 },
        { product: product2, quantity: 1 },
    ],
    note: "Giao sau 18h",
};
/**
 * Calculates the total price of an order using a functional approach.
 * @param order The order object.
 * @returns The total price.
 */
function calculateOrderTotal(order) {
    return order.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
/**
 * Prints the formatted order details to the console.
 * @param order The order object to print.
 */
function printOrder(order) {
    console.log(`Đơn hàng: #${order.orderId}`);
    console.log(`Khách hàng: ${order.customerName}`);
    console.log("Sản phẩm:");
    for (const item of order.items) {
        const itemTotal = item.product.price * item.quantity;
        const line = `- ${item.product.name} x ${item.quantity} → ${itemTotal.toLocaleString()} VND`;
        console.log(line);
    }
    console.log(`Tổng cộng: ${calculateOrderTotal(order).toLocaleString()} VND`);
    if (order.note) {
        console.log(`Ghi chú: ${order.note}`);
    }
}
printOrder(order);
//# sourceMappingURL=Ex8.js.map