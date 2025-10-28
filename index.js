const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello");
});

const products = [
  { id: 1, name: "Mobile", price: 12000 },
  { id: 2, name: "Laptop", price: 120000 },
  { id: 3, name: "Watch", price: 2000 },
  { id: 4, name: "Air Buds", price: 5000 },
  { id: 5, name: "Neckband", price: 1500 },
  { id: 6, name: "Tab", price: 50000 },
];

app.get("/products", (req, res) => {
  res.send(products);
});

app.post("/products", (req, res) => {
  console.log("Post method called");
  const newProduct = req.body;
  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.send(newProduct);
});

app.listen(port, () => {
  console.log(`app listening from port: ${port}`);
});
