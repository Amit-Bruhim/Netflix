// use the functions exported by the service
const category_service = require('../services/categories');

// return the categories with status 200
const Get_Categories = async (req, res) => {
    res.status(200).json(await category_service.Get_Categories());
};

// if the POST is legal, return the new category's id.
// else, return 400.
const Create_Category = async (req, res) => {
    // extract the data from the body request
    const data = req.body;

    // if the data isn't valid, return 400.
    if (!category_service.Validate_Category(data))
        return res.sendStatus(400);

    // if the category already exist, return 400.
    if (await category_service.Exist(data.name))
        return res.status(404).json({message : "Category name already exists"});

    // create the category
    try{
    const category = await category_service.Create_Category(data);
    return res.status(201).json(category._id);
    }
    catch (error) {
        return res.sendStatus(400);
    }
};

// if the category exists, return it.
// else, return 404.
const Get_Category = async (req, res) => {
    // try to find the category
    try {
        const category = await category_service.Get_Category_By_Id(req.params.id);
        return res.status(200).json(category);
    }

    // if the category doesn't exist, return 404.
    catch (error) {
        return res.sendStatus(404);
    }
};

// if the category exist and the data is valid, update it.
// else, return the right error.
const Update_Category = async (req, res) => {
    // extract the data from the body request
    const data = req.body;

    // if the data isn't valid, return 400.
    if (!category_service.Validate_Category(data))
        return res.sendStatus(400);

    // if the category doesn't exist, return 404.
    if (!await category_service.Get_Category_By_Id(req.params.id))
        return res.sendStatus(404);
    
    // update the category
    try{
    await category_service.Update_Category(req.params.id, data);
    return res.sendStatus(204)
   } 
    catch (error) {
        if (error.message === "category already exists") {
            return res.status(404).json({message : "category already exists"});
        }
        
        if (error.message === "category not found") {
            return res.status(400).json({message : "category not found"});
        }
  }
};

// if the category exist, delete it.
// else, return 404.
const Delete_Category = async (req, res) => {
    // if the category exist, delete it.
    try {
        await category_service.Get_Category_By_Id(req.params.id)
        // delete the category
        await category_service.Delete_Category(req.params.id);
        return res.sendStatus(204)
    // if the category doesn't exist, return 404.
    }
    catch (error) { res.sendStatus(404) };

};
// export the functions
module.exports = {
    Create_Category,
    Get_Categories,
    Get_Category,
    Update_Category,
    Delete_Category
};