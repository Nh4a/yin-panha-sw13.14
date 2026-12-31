// const payments = [
//   { method: "Cash", amount: 20 },
//   { method: "KHQR", amount: 50 },
//   { method: "Cash", amount: 30 },
//   { method: "ABA", amount: 40 },
//   { method: "KHQR", amount: 10 },
//   { method: "ABA", amount: 15 },
// ];

const { captureRejectionSymbol } = require("form-data");

// const totalAmounts = payments.reduce((acc, curr) => {
//   const currentValue = curr.amount;
//   const prev = acc[curr.method] ?? 0;
//   acc = {
//     ...acc,
//     [curr.method]: prev + currentValue,
//   };
//   return acc;
// }, {});

// console.table(totalAmounts);

// const products = [
//   { name: "Coffee", category: "Drink", price: 2.5, stock: 10 },
//   { name: "Tea", category: "Drink", price: 1.5, stock: 0 },
//   { name: "Burger", category: "Food", price: 5, stock: 5 },
//   { name: "Pizza", category: "Food", price: 8, stock: 3 },
//   { name: "Milk", category: "Drink", price: 3, stock: 7 },
// ];

// const productInfo = products.reduce(
//   (acc, curr) => ({
//     totalProducts: (acc.totalProducts ?? 0) + 1,
//     totalStock: (acc.totalStock ?? 0) + curr.stock,
//     totalInventoryValue:
//       (acc.totalInventoryValue ?? 0) + curr.price * curr.stock,
//     outOfStock:
//       curr.stock === 0 ? (acc.outOfStock ?? 0) + 1 : (acc.outOfStock ?? 0),
//   }),
//   {
//     totalProducts: 0,
//     totalStock: 0,
//     totalInventoryValue: 0,
//     outOfStock: 0,
//   },
// );

// console.table(productInfo);


