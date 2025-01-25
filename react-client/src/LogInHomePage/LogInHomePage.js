import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';
import MoviesByCtg from './MoviesByCtg/MoviesByCtg.js';
import MoviesList from './MoviesByCtg/MoviesList.js';
import { Link } from 'react-router-dom';


function LogInHomePage({ currentUser, isAdmin, logout }) {
    

    return (


        <div id="LogInHomePage" position='fixed'>
            <HeaderHome id='HeaderHome' currentUser={currentUser} isAdmin={isAdmin} logout={logout}/>
            <MoviesByCtg id="test" />
            {/* <MoviesList id="test2" ctgName={"Drama"} /> */}

            {/* <div>
                    <Link className="dropdown-item" to={`/movie/67912bef3a043199c96abf83`}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <img src="h.jpg" alt="Inception" style={{width: '245px', height: '138px', objectFit: 'cover', marginRight: '10px'}} />
                        </div>
                    </Link>
            </div> */}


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
