import './LogInForm.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LogInForm({setCurrentUser}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const Submit = async (e) => {

        e.preventDefault();

        const userData = {
            username: username,
            password: password,
        };

        try {
            const response = await fetch("http://localhost:5000/api/tokens", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userData),
            });

            if (response.ok) {
                const token = await response.text(); 
                const req_format_token = `Bearer ${token.replace(/^"|"$/g, '')}`;
                localStorage.setItem("token", req_format_token)

                const curUserResponse = await fetch(`http://localhost:5000/api/users/username/${userData.username}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": req_format_token
                    },
                });
                setCurrentUser(await curUserResponse.json())

                navigate('/LogInHomePage')
            } else {
                const error = await response.json();
                alert(`Error: ${error.message}`);
            }
        } catch (error) {
            alert("There was an error with the request.");
        }
    }

    const navigate = useNavigate();
    const signupClicked = () => {
        navigate('/signup');
      };


    return (
        <>
            <div id="formContainer2">
                <form id="LogInForm" onSubmit={Submit}>

                    <label htmlFor="Username">Username:</label>
                    <input type="text" id="Username" name="Username" value={username}
                        onChange={(e) => setUsername(e.target.value)} />

                    <label htmlFor="Password">Password:</label>
                    <input type="Password" id="Password" name="Password" value={password}
                        onChange={(e) => setPassword(e.target.value)} />

                    <br />
                    <input id="submit" type="submit" value="Log In" />
                    <br />
                    <label>Don't have an account yet?</label>
                    <button onClick={signupClicked} id="SignUpbtn" type="button" className="btn btn-success">Sign Up</button>


                </form>
            </div >
        </>
    );
}

export default LogInForm;