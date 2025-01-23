import CtgList from './CtgList';
import { useRef } from 'react';
import { Link,  useNavigate } from 'react-router-dom';

function HeaderHome() {

    const navigate = useNavigate();
    const searchBox = useRef(null);

    const search = (event) => {
        if (event.key === 'Enter')
            navigate(`/search/${searchBox.current.value}`);
    }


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

                        <div className="d-flex" role="secondary-navigation">
                            <input ref={searchBox} onKeyUp={search} className="form-control me-2" type="search" placeholder="Search" aria-label="Search"></input>
                        </div>

                    </div> 
            </div>
        </nav>
    );
}

export default HeaderHome
