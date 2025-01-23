// import React, { useState, useEffect } from 'react';


// function MoviesList() {

//     // State to hold categories fetched from the API
//     const [ctgArr, setCtgArr] = useState([]);

//     // Fetch categories from the API when the component mounts
//     useEffect(() => {
//         const fetchCategories = async () => {
//             try {
//                 const response = await fetch('http://localhost:5000/api/categories');
//                 if (!response.ok) {
//                     throw new Error('Failed to fetch categories');
//                 }
//                 const data = await response.json();
//                 // Assuming the API returns an array of objects with a "name" field
//                 setCtgArr(data);
//             } catch (error) {
//                 console.error('Error fetching categories:', error);
//             }
//         };

//         fetchCategories();
//     }, []); // Empty dependency array ensures this runs only once


//     // create a list item tag with for each category
//     const CtgItem = ({ name }) => {
//         return ( <li><a className="dropdown-item" href="#">{name}</a></li> );
//     };

//     // loop over all the categories and create an object with all their li tags
//     const movList = ctgArr.map((ctg, key) => {
//         return <CtgItem {...ctg} key={key} />
//     });


//     return (
//         <ul className="dropdown-menu">   
//             {ctgList}                    
//         </ul>
//     )

// }

// export default MoviesList