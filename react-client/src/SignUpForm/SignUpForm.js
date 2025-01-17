import './SignUpForm.css';
import Input from '../Input/Input';
import SignUpButton from '../SignUpButton/SignUpButton';
import { useState } from 'react';


function SignUpForm() {

    const [formData, setFormData] = useState({
        name: '',
        username: '',
        password: '',
        verification: '',
        photo: null,
    });

    const HandleInput = (e) => {
        const { name, value, file } = e.target;
        if (file) {
            setFormData((data) => ({
                ...data,
                name: file,
            }));
        }
        else{
            setFormData((data) => ({
                ...data,
                name: value,
            }));
        }
    }

    return (
        <>
            <div className="container justify-content-center" id="formSignUp">
                <Input onChange={HandleInput} value={formData.name} label="name" type="String" id="name"></Input>
                <Input onChange={HandleInput} value={formData.username} label="username" type="String" id="username"></Input>
                <Input onChange={HandleInput} value={formData.password} label="password" type="password" id="password"></Input>
                <Input onChange={HandleInput} value={formData.verification} label="password verification" type="password" id="password verification"></Input>
                <Input onChange={HandleInput} label="photo" type="file" id="formFile"></Input>
                <SignUpButton />
            </div>
        </>
    );
}

export default SignUpForm;