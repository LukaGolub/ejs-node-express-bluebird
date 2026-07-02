const express = require('express');
const session = require('express-session');
const path = require('path');
const data = require('./data/data');

const app = express();


app.use(session({
    secret: 'tajna-lozinka',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 30 * 60 * 1000 }
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/public', express.static(path.join(__dirname, 'public')));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


const homeRoutes = require('./routes/home.routes');
const cartRoutes = require('./routes/cart.routes');

app.use('/home', homeRoutes);
app.use('/cart', cartRoutes);


app.get('/home', (req, res) => {
    res.render('home', { categories: data.categories });
});

app.get('/cart', (req, res) => {
    res.render('cart');
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server pokrenut na http://localhost:${PORT}/home`);
});
