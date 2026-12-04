const express = require('express');
const userRoutes = require('./routes/user');

const app = express();
const PORT = 5000;

// Middleware to read JSON data sent in the request body
app.use(express.json());

// EJS template engine
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.send('Bienvenue sur le serveur Express !');
});

// Mount the users router with the /api prefix
app.use('/api', userRoutes);

// Shop: open from 8h to 18h, closed otherwise
app.get('/shop', (req, res) => {
    const hour = new Date().getHours();

    if (hour >= 8 && hour < 18) {
        res.render('open');
    } else {
        res.render('close');
    }
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
