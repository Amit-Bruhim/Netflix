import MoviesList from './MoviesList.js';
import React, { useState, useEffect } from 'react';


function MoviesByCtg() {

    // State to hold categories fetched from the API
    const [ctgArr, setCtgArr] = useState([]);

    // Fetch categories from the API when the component mounts
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await fetch('http://localhost:5000/api/categories',
                    {
                        headers: { "Content-Type": "application/json", "Authorization": token }
                    });
                if (!response.ok) {
                    throw new Error('Failed to fetch categories');
                }
                const data = await response.json();
                // Assuming the API returns an array of objects with a "name" field
                setCtgArr(data);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };

        fetchCategories();
    }, []); // Empty dependency array ensures this runs only once

    // create a list item tag with for each category
    const CtgItem = ({ name }) => {

        return ( <div className="CtgMovHeader">
                    <h4 className="category-title">{name}</h4>
                    <MoviesList ctgName={name} /><br/><br/><br/>
                </div> );

    };

    // loop over all the categories and create an object with all their li tags
    const ctgList = ctgArr.map((ctg, key) => {
        return <CtgItem {...ctg} key={key} />
    });

    return (
        <div id="MoviesByCtg">
            {ctgList}
        </div>

    );
}


export default MoviesByCtg