import MoviesList from './MoviesList.js';
import React, { useState, useEffect } from 'react';


function MoviesByCtg({ currentUser }) {

    // State to hold categories fetched from the API
    const [ctgArr, setCtgArr] = useState([]);

    // Fetch categories from the API when the component mounts
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await fetch('http://localhost:5000/api/movies',
                    {
                        headers: { "Content-Type": "application/json", "Authorization": token, user: currentUser }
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
    const CtgItem = ({ cat_name, movies }) => {

        return (
            <>
                {/* checks if there are no unwatched movies in the promoted category */}
                {Object.keys(movies).length === 0 ? (
                    <></> // Renders nothing if `movie` is an empty object
                ) : (
                    // there are unwatched movies in the categories
                    <div className="CtgMovHeader">
                        <h4 className="category-title">{cat_name}</h4>
                        <MoviesList moviesArr={movies} />
                    </div>)}
            </>)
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
