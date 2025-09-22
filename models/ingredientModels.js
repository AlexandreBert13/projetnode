const mongoose = require('mongoose');

const ingredientSchema = mongoose.Schema({
    nom: {
        type: String,
        required: [true, "Le nom est requis"],
        match: /^[A-Za-z0-9\s]+$/
    },
    quantité: {
        type: String,
        required: [true, "Au moins une quantité est requise"],
        match: /^[A-Za-z0-9\s]+$/
    },
    type: {
        type: String,
        enum: ["legumes", "fruits", "feculents", "Viandes", "Condiments", "Autres"],
        required: [true, "Au moins une catégorie est requise"],
    }
})

const ingredientModel = mongoose.model("ingredient", ingredientSchema)
module.exports = ingredientModel;