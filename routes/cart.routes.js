const express = require('express');
const router = express.Router();
const data = require('../data/data');


function findProductById(id) {
    for (const category of data.categories) {
        const product = category.products.find(p => p.id === id);
        if (product) return product;
    }
    return null;
}


router.get('/getAll', (req, res) => {

    const cart = req.session.cart || {};
    const cartItems = [];

    for (const id in cart) {
        const product = findProductById(id);
        if (product) {
            cartItems.push({
                id: id,
                name: product.name,
                image: product.image.replace('../public', ''), // ukloni višak
                quantity: cart[id]
            });
        }
    }

    res.json(cartItems);
});


router.post('/add/:id', (req, res) => {
    const id = req.params.id;
    if (!req.session.cart) req.session.cart = {};
    req.session.cart[id] = (req.session.cart[id] || 0) + 1;
    res.json({ success: true });
});


router.post('/remove/:id', (req, res) => {
    const id = req.params.id;
    if (req.session.cart && req.session.cart[id]) {
        req.session.cart[id]--;
        if (req.session.cart[id] <= 0) delete req.session.cart[id];
    }
    res.json({ success: true });
});

module.exports = router;
