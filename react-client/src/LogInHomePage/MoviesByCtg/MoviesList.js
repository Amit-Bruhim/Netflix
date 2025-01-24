// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';


// function MoviesList({ ctgName }) {

//     // State to hold categories fetched from the API
//     const [MovByCtgArr, setMovByCtg] = useState([]);

//     // Fetch categories from the API when the component mounts
//     useEffect(() => {
//         const fetchMoviesByCategory = async () => {
//             try {
//                 const response = await fetch(`http://localhost:5000/api/movies/query/${ctgName}`);
//                 if (!response.ok) {
//                     throw new Error('Failed to fetch movies by category');
//                 }
//                 const data = await response.json();
//                 // Assuming the API returns an array of objects with a "name" field
//                 setCtgArr(data);
//             } catch (error) {
//                 console.error('Error fetching movies by category:', error);
//             }
//         };

//         fetchMoviesByCategory();
//     }, []); // Empty dependency array ensures this runs only once


//     // create a list item tag with for each category
//     const MovieItem = ({ name }) => {
//         return ( <li><Link className="dropdown-item" to={`/search/${name}`}>{name}</Link></li> );
//     };

//     // loop over all the categories and create an object with all their li tags
//     const ctgList = ctgArr.map((ctg, key) => {
//         return <CtgItem {...ctg} key={key} />
//     });


//     return (
//         <ul className="dropdown-menu">   
//             {ctgList}                    
//         </ul>
//     )

// }

// export default MoviesList