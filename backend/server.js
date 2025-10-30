const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());

// Serve images from backend/public/images folder (use __dirname so it works
// regardless of the process current working directory)
app.use(
    "/images",
    express.static(path.join(__dirname, "public", "images"))
);

// Mock data
let products = [
    { id: 1, name: "Wireless Headphones", price: 699, image: "http://localhost:5000/images/handsfree.jpg", description: "Noise-cancelling wireless headphones" },
    { id: 2, name: "Smart Phone", price: 42000, image: "http://localhost:5000/images/oppo.jpg", description: "Best performance with excellent camera" },
    { id: 3, name: "Laptop Stand", price: 450, image: "http://localhost:5000/images/stand.jpg", description: "Ergonomic aluminum laptop stand" },
    { id: 4, name: "Microphone", price: 4399, image: "http://localhost:5000/images/mic.jpeg", description: "Microphone for streaming and recording" },
    { id: 5, name: "Mechanical Keyboard", price: 700, image: "http://localhost:5000/images/keyboard.jpg", description: "RGB backlit mechanical gaming keyboard" },
    { id: 6, name: "Wireless Mouse", price: 346, image: "http://localhost:5000/images/mouse.jpg", description: "Wireless mouse with precision tracking" },
    { id: 7, name: "iPhone", price: 1200000, image: "http://localhost:5000/images/iohone.jpg", description: "Latest model with advanced features" },
    { id: 8, name: "Portable Charger", price: 899, image: "http://localhost:5000/images/powerbank.jpg", description: "20000mAh fast charging power bank" }
];

let cart = [];

// GET /api/products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// GET /api/cart
app.get("/api/cart", (req, res) => {
    res.json(cart);
});

// POST /api/cart
app.post("/api/cart", (req, res) => {
    const { productId } = req.body;
    const product = products.find(p => p.id === productId);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const existing = cart.find(i => i.productId === productId);
    if (existing) existing.qty += 1;
    else cart.push({ id: Date.now(), productId, name: product.name, price: product.price, qty: 1, image: product.image });

    res.json(cart);
});

// DELETE /api/cart/:id
app.delete("/api/cart/:id", (req, res) => {
    const id = parseInt(req.params.id);
    cart = cart.filter(item => item.productId !== id);
    res.json(cart);
});

// POST /api/checkout
app.post("/api/checkout", (req, res) => {
    const { name, email } = req.body;
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const receipt = {
        name,
        email,
        items: cart,
        total,
        timestamp: new Date().toISOString()
    };
    cart = []; // clear cart
    res.json(receipt);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
