const products = [
    { name: "Áo thun", price: 150000, category: "thời trang" },
    { name: "Tai nghe", price: 450000, category: "điện tử" },
    { name: "Quần jean", price: 350000, category: "thời trang" },
    { name: "Chuột không dây", price: 250000, category: "điện tử" }
];

const getNames = products => products.map(product => product.name);

const getByCategory = (products, category) => products.filter(product => product.category === category);

const getTotalPrice = products => products.reduce((total, product) => total + product.price, 0);

const applyDiscount = (products, percent) => products.map(product => ({
    name: product.name,
    price: product.price - product.price * percent / 100,
    category: product.category
}));

console.log(getNames(products));
console.log(getByCategory(products, "thời trang"));
console.log(getByCategory(products, "điện tử"));
console.log(getTotalPrice(products));
console.log(applyDiscount(products, 10));
