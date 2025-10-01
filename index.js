const express = require('express');
const app = express()
const port = 3000;
const products = require('./data/products');

app.use(express.json());

app.post('/products', (req, res) => {
    res.header("Access-Control-Allow-Origin", '*');
    res.header("Access-Control-Allow-Headers", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "content-type");
    next();
})

app.get('/products', (req, res) => {
    res.status(200).json({
        message: 'API is working',
        timestamp: new Date().toISOString(),
        status: "success",
    })
})

app.get('/products', (req, res) => {
    res.status(200).json({
        message: 'Products',
        timestamp: new Date().toISOString(),
        status: "success",
        products: products
    })
})

app.get('/products/:id', (req, res) => {
    const { id } = req.params;
    const product = products.find((product) => product.id === id);
    if (!product) {
        return res.status(404).json({
            message: 'Product not found',
            timestamp: new Date().toISOString(),
            status: "error",
        });
    }

    res.json({
        message: 'Product found',
        timestamp: new Date().toISOString(),
        product: product,
        status: "success",
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
