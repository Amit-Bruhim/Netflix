import { Link } from 'react-router-dom';

function CheckAdmin({isAdmin}){
    if(isAdmin){
        return (
            <>
                <li><Link className="dropdown-item" to='/admin'>Admin Page</Link></li>  
                <li><hr className="dropdown-divider" /></li>
            </>
        );
    }
    return;

}

export default CheckAdmin