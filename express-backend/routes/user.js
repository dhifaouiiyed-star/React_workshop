const express = require('express');

const router = express.Router();

// GET /api/users
router.get('/users', (req, res) => {
    res.send('Liste des utilisateurs');
});

// POST /api/users
router.post('/users', (req, res) => {
    const { name, email, age } = req.body;

    res.json({
        message: 'Utilisateur reçu avec succès',
        user: { name, email, age },
    });
});

module.exports = router;
