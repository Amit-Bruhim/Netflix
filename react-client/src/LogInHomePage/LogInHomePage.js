import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';
import MoviesByCtg from './MoviesByCtg/MoviesByCtg.js';


function LogInHomePage({ currentUser, isAdmin, logout }) {
    

    return (


        <div id="LogInHomePage" position='fixed'>
            <HeaderHome id='HeaderHome' currentUser={currentUser} isAdmin={isAdmin} logout={logout}/>
            <MoviesByCtg />
            <div className="CtgMovHeader">
                <h4>Watch Again</h4><br/>
            </div>
            <div className="CtgMovHeader">
                <h4>Recommended</h4><br/>
            </div>
        </div>

    );
}

export default LogInHomePage;
