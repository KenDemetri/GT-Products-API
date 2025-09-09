const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

let post = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Smartphone", price: 500 },
    { id: 3, name: "Tablet", price: 300 }
];

app.get('/post', (req, res) => {
    res.json(post);
});

app.get('/post/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = post.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
});

app.post('/post', (req, res) => {
    const newId = Math.max(...post.map(p => p.id)) + 1;

    const newProduct = {
        id: newId,
        name: req.body.name,
        price: req.body.price
    };

    post.push(newProduct);
    res.status(201).json(newProduct);
});

app.put('/post/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = post.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    post[productIndex].name = req.body.name;
    post[productIndex].price = req.body.price;

    res.status(200).json(post[productIndex]);
});

app.delete('/post/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const productIndex = post.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    post.splice(productIndex, 1);
    res.status(204).send();
});

app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
