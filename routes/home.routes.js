const express = require('express');
const router = express.Router();
const data = require('../data/data');


router.get('/getCategories', (req, res) => {
    const categories = data.categories.map((cat, index) => ({
        name: cat.name,
        image: cat.image,
        index: index
    }));
    res.json(categories);
});


router.get('/getProducts/:id', (req, res) => {
    const index = parseInt(req.params.id);
    if (index >= 0 && index < data.categories.length) {
        res.json(data.categories[index].products);
    } else {
        res.status(404).json({ error: "Category not found" });
    }
});

module.exports = router;
