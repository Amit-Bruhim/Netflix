import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';
import { useNavigate } from 'react-router-dom';


function LogInHomePage() {
    const navigate = useNavigate();

    return (

        <div id="LogInHomePage">
            <HeaderHome />
        </div>

    );
}

export default LogInHomePage;
