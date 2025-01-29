import React, { useState, useEffect } from "react";

function CategoryForm({ initialData, onSubmit }) {
    const [name, setName] = useState("");
    const [promoted, setPromoted] = useState(false);

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || "");
            setPromoted(initialData.promoted || false);
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ name, promoted });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>Category Name:</label>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <label>Is this category promoted?</label>
            <div>
                <label>
                    <input
                        type="radio"
                        name="promoted"
                        checked={promoted === true}
                        onChange={() => setPromoted(true)}
                    />
                    Promoted
                </label>
                <label>
                    <input
                        type="radio"
                        name="promoted"
                        checked={promoted === false}
                        onChange={() => setPromoted(false)}
                    />
                    Not Promoted
                </label>
            </div>

            <button type="submit">
                {initialData ? "Update Category" : "Add Category"}
            </button>
        </form>
    );
}

export default CategoryForm;
