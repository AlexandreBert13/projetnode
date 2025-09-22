const mongoose = require('mongoose');

const recipeSchema = mongoose.Schema({
    titre: {
        type: String,
        required: [true, "Le titre est requis"],
        match: /^[A-Za-z0-9\s]+$/
    },
    ingredient: {
        // type: mongoose.Schema.Types.ObjectId,
        type: Array,
        ref: 'ingredient',
        required: [true, "Au moins un ingrédient est requis"],
    },
    instruction: {
        type: String,
        required: [true, "Une instruction est nécessaire"],
    },
    tempscuisson: {
        type: Number,
        required: [true, "Le temps de cuisson est requis"],
        match: /^\d+$/
    },
    difficulté: {
        type: String,
        enum: ["Facile", "Moyen", "Difficile"],
        required: [true, "une difficulté est requise"],
        match: /^[A-Za-z0-9\s]+$/
    },
    categorie: {
        type: String,
        enum: ["Entrée", "Plat", "Dessert", "En cas", "Autres"],
        required: [true, "Une catégorie est requise"],
        match: /^[A-Za-z0-9\s]+$/
    },
    image: {
        type: String,
        required: [false],
        match: /^(https?:\/\/)?([\w\-]+(\.[\w\-]+)+)(\/[\w\-./?%&=]*)?$/
    }
})

// multer packet gestion image
const recipeModel = mongoose.model("recipe", recipeSchema)
module.exports = recipeModel;