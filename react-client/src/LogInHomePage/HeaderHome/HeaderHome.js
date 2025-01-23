import CtgList from './CtgList';
import { Link } from 'react-router-dom';

function HeaderHome() {

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
        {/* <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#141414' }}> */}
            <div className="container-fluid">
                <Link className="navbar-brand" to="/LogInHomePage">
                    <img src="/netflix_logo.png" alt="Logo" className="navbar-logo" />
                </Link>
                <div className="collapse navbar-collapse" id="navbarSupportedContent"> 
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <div className="nav-link active" aria-current="page">Home</div>
                            </li>

                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Categories
                                </a>
                                <CtgList />
                            </li>
                        </ul>

                        {/* <form className="d-flex" role="search">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"></input>
                                <button className="btn btn-outline-success" type="submit">Search</button>
                        </form> */}

                    </div> 
            </div>
        </nav>
    );
}

export default HeaderHome
