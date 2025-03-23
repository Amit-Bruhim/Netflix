// use the schema for category
const categories = require('../models/categories');
const category = require('../models/categories');
const movie = require('../models/movies');

// function that create new category.
// if the args were invalid (for example, existing category) throw exception.
const Create_Category = async (data) => {
    // try to create new category
    try {
        // if the category already exist, throw exception
        const existing_category = await category.findOne({ name: data.name });

        if (existing_category)
            throw new Error("category already exists")

        // create the new category
        const new_category = new category(data);
        return await new_category.save();
    }

    // handle exceptions
    catch (error) {
        throw new Error("invalid args");
    }
};

// function that returns the required category
const Get_Category_By_Id = async (id) => {
    // if the category exist, return it.
    // else, throw exception.
    const existing_category = await category.findById(id);
    if (!existing_category)
        throw new Error("category not found")
    console.log(existing_category);
    return existing_category;

};

// function that returns all the existing categories
const Get_Categories = async () => {
    // returns all the existing categories
    return await category.find({});
};

// function that update category
const Update_Category = async (id, data) => {
    // find the category (if it doesn't exist, throw exception)
    const existing_category = await category.findById(id);
    if (!existing_category)
        throw new Error("category not found")
    const Existing_category = await category.findOne({ name: data.name });
    if ((Existing_category)&&(id!=Existing_category.id))
        throw new Error("category already exists")

    // update the required fields
    if (data.name)
        existing_category.name = data.name;
    // if (data.promoted)
        existing_category.promoted = data.promoted;
    if (data.movies)
        existing_category.movies = [new Set([...data.movies, ...existing_category.movies])];

    // save the category and return.
    await existing_category.save();
    return;
};

// function that delete category
const Delete_Category = async (id) => {
    // delete the category from all movies
    await movie.updateMany({ categories: id }, { $pull: { categories: id } });

    // find and then delete the categories
    const existing_category = await Get_Category_By_Id(id);
    await existing_category.deleteOne();
    return
};

// function that checks if a category is exist by name.
const Exist = async (name) => {
    // if the category exist, return true.
    const existing_category = await category.findOne({ name })
    if (existing_category)
        return true
    // else, return true.
    return false
};

// function that checks if the data is valid to category.
const Validate_Category = async (data) => {
    // check that all the fields are valid.
    try {
        // validate name.
        if (!data.name || typeof data.name !== 'string') {
            throw new Error("unvalid name")
        }
        // validate promoted.
        if (data.promoted && typeof data.promoted !== 'boolean') {
            throw new Error("unvalid promoted")
        }
        // validate movies.
        if (data.movies && (!Array.isArray(data.movies) || !data.movies.every(id => mongoose.Types.ObjectId.isValid(id)))) {
            throw new Error("unvalid movies")
        }

        // if all the fields are valid, return true.
        return true
    }

    // else, return false.
    catch (error) {
        return false
    }
};

// export the functions
module.exports = {
    Validate_Category,
    Exist,
    Create_Category,
    Get_Category_By_Id,
    Get_Categories,
    Update_Category,
    Delete_Category
}