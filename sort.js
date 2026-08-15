//lowest to highest

const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 800 },
    { name: "Keyboard", price: 1200 },
    { name: "Headset", price: 2000 }
];

products.sort((a, b) => a.price - b.price);

console.log(products);