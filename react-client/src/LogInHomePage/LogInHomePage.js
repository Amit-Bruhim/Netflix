import './LogInHomePage.css';
import HeaderHome from './HeaderHome/HeaderHome.js';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


function LogInHomePage({ setCurrentUser, currentUser, isAdmin }) {
    const navigate = useNavigate();

    useEffect(() => {
        const checkToken = async () => {
            const token = localStorage.getItem("token");
            if (token) {
                try {
                    const response = await fetch("http://localhost:5000/api/tokens", {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": `Bearer ${token}`,
                        },
                    });

                    if (!response.ok) {
                        alert("Token authorization failed");
                    } else {
                        const data = await response.json();
                        const username = data.username;

                        const req_format_token = `Bearer ${token.replace(/^"|"$/g, '')}`;

                        const curUserResponse = await fetch(`http://localhost:5000/api/users/username/${username}`, {
                            method: "GET",
                            headers: {
                                "Content-Type": "application/json",
                                "Authorization": req_format_token
                            },
                        });
                        setCurrentUser(await curUserResponse.json())

                    }

                } catch (error) {

                }
            }
        };

        checkToken();

    }, []);

    

    return (


        <div id="LogInHomePage" position='fixed'>
            <HeaderHome id='HeaderHome' currentUser={currentUser} isAdmin = {isAdmin}/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
            <>hello world</><br/>
        </div>

    );
}

export default LogInHomePage;
