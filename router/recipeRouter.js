const recipeRouter = require('express').Router()
const recipeModel = require('../models/recipeModels')

recipeRouter.get('/recipe', async (req, res) => {
    try {
        const recipes = await recipeModel.find()
        res.json(recipes)
    } catch (error) {
        res.json(error.message)
    }
})

// Chercher une recette

recipeRouter.get("/recipe/:id", async (req, res) => {
    try {
        const recipeId = req.params.id; 
        const recipe = await recipeModel.findById(recipeId);

        res.json({
            message: "La recette a été récupérée avec succès",
            data: recipe
        });
    } catch (error) {
        res.send(error.message)
    }
});


// Ajouter une recette
recipeRouter.post("/recipe", async (req, res) => {
    try {
        const data = req.body
        const recipe = new recipeModel({
            titre: data.titre,
            ingredient: data.ingredient,
            instruction: data.instruction,
            tempscuisson: data.tempscuisson,
            difficulté: data.difficulté,
            categorie: data.categorie,
            image: data.image

        })
        await recipe.save()
        res.json({
            message: 'La recette a été ajouté à la base de donnée',
            data: recipe
        })
    } catch (error) {
        res.send(error.message)
    }
})

// Supprimer une recette
recipeRouter.delete("/recipe/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const deletedrecipe = await recipeModel.findByIdAndDelete(id);

        res.json({
            message: "La recette a été supprimé de la base de donnée",
            data: deletedrecipe
        });
    } catch (error) {
        res.send(error.message)
    }
});

// Update une recette
recipeRouter.put("/recipe/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const Updatedrecipe = await recipeModel.findByIdAndUpdate(
             id, req.body,
            { new: true, runValidators: true });
        await Updatedrecipe.save()
        res.json({
            message: "La recette a bien été updated",
            data: Updatedrecipe
        });
    } catch (error) {
        res.send(error.message)
    }
})


module.exports = recipeRouter;