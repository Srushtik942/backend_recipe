const {initializeDatabase} = require("./db/db.connect");
const Recipe = require("./model/recipe.model")
const express = require("express");
const cors = require("cors");
initializeDatabase();
const app = express();
app.use(cors());
app.use(express.json());


async function addRecipe(newRecipe) {
    try{
        const newRecipeData = new Recipe(newRecipe);
        const saveRecipe = await newRecipeData.save();
        console.log(saveRecipe);
        return saveRecipe;

    }catch(error){
        throw error;
    }

}

app.post("/recipes",async(req,res)=>{
    try{
        const recipeData = await addRecipe(req.body);
        console.log(recipeData);
        res.status(200).json({message:"Recipe Added successfully!", recipe:recipeData})

    }catch(error){
        res.status(500).json({error:"Failed to add recipe",error:error});
    }
})

// get all recipes

async function getAllRecipe() {
    try{
        const recipeData = await Recipe.find();
        console.log(recipeData);
        return recipeData;

    }catch(error){
        throw error;
    }
}

app.get("/recipes",async(req,res)=>{
    try{
        const recipeData = await getAllRecipe();
        res.status(200).json({message:"Recipe fetched successfully!",recipe:recipeData})

    }catch(error){
        res.status(500).json({error:"Failed to load all the data"});
    }
})

async function getAllRecipeByTitle(newTitle){
    try{
        const fetchRecipeData = await Recipe.findOne({title:newTitle});
        console.log(fetchRecipeData);
        return fetchRecipeData;

    }catch(error){
        throw error
    }

}

app.get("/recipes/title/:title",async(req,res)=>{
    try{
        const recipeDataByTitle = await getAllRecipeByTitle(req.params.title);
        res.status(200).json({message:"Successfully fetched the data",recipe:recipeDataByTitle});

    }catch(error){
        res.status(500).json({error:"Failed to fetch data"});
    }
})


async function getrecipeByAuthor(authorName) {
    try{
        const getData = await Recipe.findOne({author:authorName});
        console.log(getData);
        return getData;

    }catch(error){
        throw error;
    }

}

app.get("/recipes/author/:author",async(req,res)=>{
    try{
        const recipeData = await getrecipeByAuthor(req.params.author);

        if(recipeData){
        res.status(200).json({message:"Recipe Data",recipe:recipeData});
        }

    }catch(error){
        res.status(500).json({error:"Failed to fetch data"});
    }
})

async function getDifficultyData(difficulty){
    try{
        const recipeNewData = await Recipe.findOne({difficulty:difficulty});
        console.log(recipeNewData);
        return recipeNewData;

    }catch(error){
        throw error;
    }
}


app.get("/recipes/difficulty/:difficulty",async(req,res)=>{
    try{
        const recipeDataLevel = await getDifficultyData(req.params.difficulty);
        console.log(recipeDataLevel)
        if(recipeDataLevel.length){
            res.status(200).json({message:"Recipe Data level",recipe:recipeDataLevel});
        }
        res.status(404).json({message:"recipe not found"});

    }catch(error){
        res.status(500).json({error:"Failed to fetch data"});
    }
})


// 10. Create an API to update a recipe's difficulty level with the help of its id. Update the difficulty of "Spaghetti Carbonara" from "Intermediate" to "Easy". Send an error message "Recipe not found" if the recipe is not found. Make sure to handle errors properly.


async function getDifficultyLevelData(recipeId, dataToUpdate) {
    try{
        const recipeNewData = await Recipe.findByIdAndUpdate(recipeId, dataToUpdate, {new: true});
        console.log(recipeNewData);
        return recipeNewData

    }catch(error){
        throw error;
    }
}

app.post("/recipes/difficulty/:recipeId",async(req,res)=>{
    try{
        const recipeDataLevel = await getDifficultyLevelData(req.params.recipeId, req.body);
        res.status(200).json({message:"data fetched successfully!",recipe:recipeDataLevel});

    }catch(error){
        res.status(500).json({error:"Failed to fetch data"});
    }
})


async function updateDataTitle(titleName,dataToUpdate) {
    try{
        const updateData = await Recipe.findOneAndUpdate({title:titleName},dataToUpdate,{new:true});
        console.log(updateData);
        return updateData;

    }catch(error){
        throw error;
    }

}

app.post("/recipes/updatetitle/:titleName",async(req,res)=>{
    try{
        const recipeDataTitle = await updateDataTitle(req.params.titleName, req.body);
         res.status(200).json({essage:"data updated succesfully!",recipe:recipeDataTitle})
    }catch(error){
        res.status(500).json({error:"Failed to fetch data"});
    }
})


async function deleteData(recipeId){
    try{
        const recipeData = await Recipe.findByIdAndDelete(recipeId);
        console.log(recipeData);
        return recipeData;

    }catch(error){
        throw error;
    }
}


app.delete("/recipes/:recipeId",async(req,res)=>{
    try{
        const recipeData = await deleteData(req.params.recipeId);
        res.status(200).json({message:"Data deleted successfully!"});

    }catch(error){
        res.status(500).json({error:"Failed ti fetch data"});
    }
})

const PORT = 5000

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})