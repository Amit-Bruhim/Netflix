import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';
import MoviesByCtg from './MoviesByCtg/MoviesByCtg.js';


function LogInHomePage({ currentUser, isAdmin, logout, changeColor }) {
    

    return (


        <div id="LogInHomePage" position='fixed'>
            <HeaderHome id='HeaderHome' currentUser={currentUser} isAdmin={isAdmin} logout={logout} changeColor={changeColor}/>
            <br/><br/><br/>
            {/* <div className="CtgMovHeader">
                <h4 className="category-title">Keep Watching</h4><br/>
            </div> */}
            <MoviesByCtg id="test" currentUser={currentUser} />
        </div>

    );
}

export default LogInHomePage;

