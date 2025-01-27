import React, { useState, useEffect } from "react";

import CategoryForm from "./CategoryForm/CategoryForm";





function CategoryPanel({categories, setCategories}){
    
        const [categoryAction, setCategoryAction] = useState(""); // For category actions
         const [selectedCategory, setSelectedCategory] = useState(""); // For changing/deleting categories
return(
    
    <div className="categories-panel">
    <h2>Manage Categories</h2>
    <div className="action-buttons">
        <button onClick={() => setCategoryAction("add")}>Add Category</button>
        <button onClick={() => setCategoryAction("change")}>Change Category</button>
        <button onClick={() => setCategoryAction("delete")}>Delete Category</button>
    </div>

    {/* Add Category */}
    {categoryAction === "add" && (
        <CategoryForm
            onSubmit={async (newCategory) => {
                try {
                    const token = localStorage.getItem("token")
                    const response = await fetch(
                        "http://localhost:5000/api/categories",
                        {
                            method: "POST",
                            headers: { "Content-Type": "application/json" , "Authorization": token},
                            body: JSON.stringify(newCategory),
                        }
                    );
                    if (response.ok) {
                        const addedCategoryId = await response.json();
                        newCategory["_id"]=addedCategoryId;
                        setCategories([...categories, newCategory]);
                        alert("Category added successfully!");
                    } else {
                        alert("Failed to add category");
                    }
                } catch (error) {
                    console.error("Error adding category:", error);
                    alert("Error adding category");
                }
            }}
        />
    )}

    {/* Change Category */}
    {categoryAction === "change" && (
        <>
            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
            >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                        {cat.name}
                    </option>
                ))}
            </select>
            {selectedCategory && (
                <CategoryForm
                    initialData={categories.find((cat) => cat._id === selectedCategory)}
                    onSubmit={async (updatedCategory) => {
                        try {
                            const token = localStorage.getItem("token")
                            const response = await fetch(
                                `http://localhost:5000/api/categories/${selectedCategory}`,
                                {
                                    method: "PATCH",
                                    headers: { "Content-Type": "application/json" , "Authorization": token },
                                    body: JSON.stringify(updatedCategory),
                                }
                            );
                            if (response.ok) {
                                setCategories(
                                    categories.map((cat) =>
                                        cat._id === selectedCategory
                                            ? { ...cat, ...updatedCategory }
                                            : cat
                                    )
                                );
                                alert("Category updated successfully!");
                                setSelectedCategory("");
                                setCategoryAction("");
                            } else {
                                alert("Failed to update category");
                            }
                        } catch (error) {
                            console.error("Error updating category:", error);
                        }
                    }}
                />
            )}
        </>
    )}

    {/* Delete Category */}
    {categoryAction === "delete" && (
        <>
            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
            >
                <option value="">Select a category to delete</option>
                {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                        {cat.name}
                    </option>
                ))}
            </select>
            {selectedCategory && (
                <button
                    onClick={async () => {
                        try {
                            const token = localStorage.getItem("token")
                            const response = await fetch(
                                `http://localhost:5000/api/categories/${selectedCategory}`,
                                { method: "DELETE" ,
                                    headers: { "Content-Type": "application/json" , "Authorization": token }
                                }
                            );
                            if (response.ok) {
                                setCategories(
                                    categories.filter((cat) => cat._id !== selectedCategory)
                                );
                                setSelectedCategory("");
                                alert("Category deleted successfully!");
                            } else {
                                alert("Failed to delete category");
                            }
                        } catch (error) {
                            console.error("Error deleting category:", error);
                        }
                    }}
                >
                    Confirm Delete
                </button>
            )}
        </>
    )}
</div>
)
}
export default CategoryPanel;