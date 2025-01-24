import CtgList from './CtgList';
import CheckAdmin from './CheckAdmin';
import { useRef, useEffect } from 'react';
import { Link,  useNavigate } from 'react-router-dom';


function HeaderHome({currentUser, isAdmin}) {

    const navigate = useNavigate();
    const searchBox = useRef(null);

    const search = (event) => {
        if (event.key === 'Enter')
            navigate(`/search/${searchBox.current.value}`);
    };


    // useEffect(() => {
    //     const getUser = async () => {
    //         const token = localStorage.getItem("token")
    //         let response;
    //         try{
    //             response = await fetch(`http://localhost:5000/api/users/${currentUser}`, {
    //                 method: "GET",
    //                 headers: {
    //                     "Content-Type": "application/json",
    //                     "Authorization": token
    //                 }
    //             });
    //         }
    //         catch {
    //             console.log("failed")
    //         }
    //         console.log(response.json())
    //         const userdetails = await response.json();
    //         return userdetails;
    //     }
    //     getUser();
    // }, []);


    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary header-home">
        {/* nav className="navbar navbar-expand-lg bg-body-tertiary">
         <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#141414' }}> */}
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
                            <div className="nav-item dropdown" style={{ width: 30, height: 30, marginTop: '8px', marginLeft: '5px' }}>
                                <div id='userButton' className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    <img src={`http://localhost:5000/pictures/avatar1.png`} alt="UserLogo" className="navbar-userlogo" />
                                    {/* <img src={`http://localhost:5000/pictures/${userphoto}`} alt="Logo" className="navbar-logo" />  */}
                                </div>
                                <ul className="dropdown-menu dropdown-menu-end" style={{marginTop: '15px'}}>   
                                    <CheckAdmin isAdmin={isAdmin} />
                                    <li><Link className="dropdown-item" to='/'>Log Out</Link></li> 
                                </ul>
                            </div>

                        </div>

                    </div> 
            </div>
        </nav>
    );
}

export default HeaderHome
