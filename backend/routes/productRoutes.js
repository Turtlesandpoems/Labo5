const express = require('express'); 
const router = express.Router();
const db = require('../config/db'); 


router.get('/getProducts', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM produits"); 
        res.status(200).json(rows); 
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la récupération des produits", details: err.message });
    }
}); 



// 2. GET SINGLE PRODUCT -> http://localhost:3000/api/getProduct/5
router.get('/getProduct/:id', async (req, res) => {
    const { id } = req.params; 
    try {
        const [rows] = await db.query("SELECT * FROM produits WHERE id = ?", [id]); 
        if (rows.length > 0) {
            res.status(200).json({ message: "produit(s) trouvé(s)", data: rows[0] }); 
        } else {
            res.status(200).json({ message: "Aucun produit trouvé", data: {} });
        }
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la recherche du produit" }); 
    }
}); 


// Longueurs maximales des colonnes de la table produits
const LONGUEUR_MAX = { description: 50, image: 30, details: 200 };

// Construit un message clair quand MySQL refuse un texte trop long (ER_DATA_TOO_LONG)
function messageTropLong(err) {
    const colonne = (err.sqlMessage.match(/column '(\w+)'/) || [])[1];
    return `Le champ « ${colonne} » est trop long (maximum ${LONGUEUR_MAX[colonne]} caractères)`;
}

// 3. CREATE PRODUCT -> http://localhost:3000/api/createProduct
router.post('/createProduct', async (req, res) => {
    const { description, image, prix, details } = req.body; 
    try {
        const querySql = "INSERT INTO produits (description, image, prix, details) VALUES (?, ?, ?, ?)";
        await db.query(querySql, [description, image, prix, details]);
        res.status(201).send("Produit ajouté");
    } catch (err) {
        console.error(err);
        if (err.code === "ER_DATA_TOO_LONG") {
            return res.status(400).json({ error: messageTropLong(err) });
        }
        res.status(500).json({ error: "Erreur lors de l'ajout du produit" });
    }
}); 


// 4. UPDATE PRODUCT -> http://localhost:3000/api/updateProduct/5 
router.put('/updateProduct/:id', async (req, res) => {
    const { id } = req.params; 
    const { description, image, prix, details } = req.body; 
    try {
        const querySql = "UPDATE produits SET description = ?, image = ?, prix = ?, details = ? WHERE id =?";
        await db.query(querySql, [description, image, prix, details, id]);
        res.status(200).send("Produit modifié"); 
    } catch (err) {
        console.error(err);
        if (err.code === "ER_DATA_TOO_LONG") {
            return res.status(400).json({ error: messageTropLong(err) });
        }
        res.status(500).json({ error: "Erreur lors de la modification du produit" });
    }
}); 


// 5. DELETE PRODUCT -> http://localhost:3000/api/deleteProduct/5 
router.delete('/deleteProduct/:id', async (req, res) => {
    const { id } = req.params; 
    try {
        await db.query("DELETE FROM produits WHERE id = ?", [id]); 
        res.status(200).send("Produit supprimé"); 
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la suppression du produit" }); 
    }
});

module.exports = router;
