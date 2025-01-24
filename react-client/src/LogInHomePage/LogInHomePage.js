import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';


function LogInHomePage({ currentUser, isAdmin }) {
    

    return (


        <div id="LogInHomePage" position='fixed'>
            <HeaderHome id='HeaderHome' currentUser={currentUser} isAdmin={isAdmin} />
            <div className="CtgMovHeader">
                <h4>Drama</h4><br/>
            </div>
            <div className="CtgMovHeader">
                <h4>Thriller</h4><br/>
            </div>
            <div className="CtgMovHeader">
                <h4>Comedy</h4><br/>
            </div>
            <div className="CtgMovHeader">
                <h4>Action</h4><br/>
            </div>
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
