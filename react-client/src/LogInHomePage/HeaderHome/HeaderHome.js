import CtgList from './CtgList';
import CheckAdmin from './CheckAdmin';
import { useState, useRef, useEffect } from 'react';
import { Link,  useNavigate } from 'react-router-dom';
import { SunIcon } from '../../Icons/SunIcon';
import { MoonIcon } from '../../Icons/MoonIcon';


function HeaderHome({currentUser, isAdmin, logout, changeColor}) {

    const [curUserPhoto, setCurUserPhoto] = useState([]);

    const navigate = useNavigate();
    const searchBox = useRef(null);

    const search = (event) => {
        if (event.key === 'Enter')
            navigate(`/search/${searchBox.current.value}`);
    };


    useEffect(() => {
        const getUser = async () => {
            const token = localStorage.getItem("token")
            let response;
            try{
                response = await fetch(`http://localhost:5000/api/users/${currentUser}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": token
                    }
                });
            }
            catch {
                console.log("failed")
            }
            const userdetails = await response.json();
            setCurUserPhoto(userdetails.photo);
        }
        getUser();
    }, []);



    return (
        <nav className="navbar navbar-expand-lg header-home navbar-current">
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
                            
                            <button onClick={changeColor} id='darkmode-toggle'>
                                {localStorage.getItem('theme') == 'light' ? <SunIcon /> : <MoonIcon />}
                            </button>

                            <div className="nav-item dropdown" style={{ width: 30, height: 30, marginTop: '8px', marginLeft: '5px' }}>
                                <div id='userButton' className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    <img src={`http://localhost:5000/pictures/${curUserPhoto}`} alt="UserLogo" className="navbar-userlogo" />
                                </div>
                                <ul className="dropdown-menu dropdown-menu-end" style={{marginTop: '15px'}}>   
                                    <CheckAdmin isAdmin={isAdmin} />
                                    <li><button className="dropdown-item" style={{margin: '0'}} onClick={() => logout(navigate)}>Log Out</button></li>
                                </ul>
                            </div>

                        </div>

                    </div> 
            </div>
        </nav>
    );
}

export default HeaderHome