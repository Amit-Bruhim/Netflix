import CtgList from './CtgList';
import { useRef } from 'react';
import { Link,  useNavigate } from 'react-router-dom';

function HeaderHome() {

    const navigate = useNavigate();
    const searchBox = useRef(null);

    const search = (event) => {
        if (event.key === 'Enter')
            navigate(`/search/${searchBox.current.value}`);
    };

    const logOut = () => {
        navigate('/');
    };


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
                                <div className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Categories
                                </div>
                                <CtgList />
                            </li>
                        </ul>

                        <div className="d-flex" role="secondary-navigation">
                            <input ref={searchBox} onKeyUp={search} className="form-control me-2" type="search" placeholder="Search" aria-label="Search"></input>
                            <li className="nav-item dropdown">
                                <div className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    {/* <img src="/netflix_logo.png" alt="Logo" className="navbar-logo" /> */}
                                </div>
                                <ul className="dropdown-menu">   
                                    <li><Link className="dropdown-item" to='#'>Admin Page</Link></li>  
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><Link className="dropdown-item" to='#'>Log Out</Link></li> 
                                </ul>
                            </li>

                        </div>

                    </div> 
            </div>
        </nav>
    );
}

export default HeaderHome
