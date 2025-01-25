import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';
import MoviesByCtg from './MoviesByCtg/MoviesByCtg.js';
import MoviesList from './MoviesByCtg/MoviesList.js';
import { Link } from 'react-router-dom';


function LogInHomePage({ currentUser, isAdmin, logout }) {
    

    return (


        <div id="LogInHomePage" position='fixed'>
            <HeaderHome id='HeaderHome' currentUser={currentUser} isAdmin={isAdmin} logout={logout}/>
            <br/><br/><br/>
            <MoviesByCtg id="test" />

            <div className="CtgMovHeader">
                <h4 className="category-title">Watch Again</h4><br/>
            </div>
            <div className="CtgMovHeader">
                <h4 className="category-title">Recommended</h4><br/>
            </div>
        </div>

    );
}

export default LogInHomePage;

