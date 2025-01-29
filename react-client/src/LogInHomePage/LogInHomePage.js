import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';
import MoviesByCtg from './MoviesByCtg/MoviesByCtg.js';
import RandomVideo from './RandomVideo/RandomVideo.js';


function LogInHomePage({ currentUser, isAdmin, logout, changeColor }) {
    

    return (


        <div id="LogInHomePage" position='fixed'>
            <HeaderHome id='HeaderHome' currentUser={currentUser} isAdmin={isAdmin} logout={logout} changeColor={changeColor}/>
            <br/><br/><br/>
            <RandomVideo />
            <MoviesByCtg id="test" currentUser={currentUser} />
        </div>

    );
}

export default LogInHomePage;

