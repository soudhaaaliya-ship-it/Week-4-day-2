const cart = [
    { item: "Laptop", price: 50000 },
    { item: "Mouse", price: 800 },
    { item: "Keyboard", price: 1200 },
    { item: "Headset", price: 2000 }
];

const total = cart.reduce((sum, product) => sum + product.price, 0);

console.log(total);

console.log("Total Price:", total);