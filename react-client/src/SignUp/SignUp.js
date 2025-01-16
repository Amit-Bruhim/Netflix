import './SignUp.css';


function SignUp() {
    return (
        <>
            <div id="headline"> 
                Netflix
            </div>
            <div className="container justify-content-center" id="formSignUp">
                <div className="mb-3 justify-content-center d-flex">
                    <label htmlFor="name" className="form-label ">
                        name:
                    </label>

                    <input
                        type="string"
                        className="form-control SignUpInput"
                        id="name"
                    />
                </div>
                <div className="mb-3 justify-content-center d-flex">
                    <label htmlFor="username" className="form-label ">
                        username:
                    </label>

                    <input
                        type="string"
                        className="form-control SignUpInput"
                        id="username"
                    />
                </div>
                <div className="mb-3 justify-content-center d-flex">
                    <label htmlFor="password" className="form-label ">
                        password:
                    </label>

                    <input
                        type="password"
                        className="form-control SignUpInput"
                        id="password"
                    />
                </div>
                <div className="mb-3 justify-content-center d-flex">
                    <label htmlFor="password verification" className="form-label ">
                        password verification:
                    </label>

                    <input
                        type="password"
                        className="form-control SignUpInput"
                        id="password verification"
                    />
                </div>
                <div className="mb-3 justify-content-center d-flex ">
                    <label htmlFor="formFile" className="form-label">
                        photo:
                    </label>
                    <input className="justify-content-center d-flex form-control SignUpInput" type="file" id="formFile" />
                </div>

                <button type="button" className="btn btn-primary" id="signupbutton">
                    Sign Up
                </button>
            </div>
        </>


    );
}

export default SignUp;