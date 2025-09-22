const express = require('express');
const mongoose = require('mongoose');
const recipeRouter = require('./router/recipeRouter.js');
const upload = require('./upload.js');
const multer = require('multer');
const cors = require('cors');

const app = express()
const port = 3000

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(recipeRouter);
app.use(multer);

app.listen( port, (err)=> {
    if (err) {
        console.log(err);
    }
    else {
        console.log("Vous étes connectés au serveur sur le port : " + port);
    }
})

mongoose.connect("mongodb://localhost:27017/recipeList")