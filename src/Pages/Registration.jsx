import React, { useContext, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Link, useLocation, useNavigate } from 'react-router';
import { FcGoogle } from "react-icons/fc";
import { APIProvider } from '../Components/ContextAPI';
import bg from "../assets/login.avif"
const Registration = () => {

     const { signUpUser, signUpWithGoogle, updateUser,setUser} = useContext(APIProvider);
        const [error, setError] = useState('');
        const navigate = useNavigate();
        const location = useLocation();
        // console.log("this is registration",location);
        const handleSubmitForm = (e) => {
            e.preventDefault();
            const name = e.target.name.value;
            const photo = e.target.Photo.value;
            const email = e.target.email.value;
            const password = e.target.password.value;
            const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/;
            const userDetails = { displayName: name, photoURL: photo };
            // updateUser(userDetails);
            console.log(name,email,password,photo);
            setError('');
            if (passwordRegex.test(password)) {
                //creating new User
                signUpUser(email, password)
                    .then((result) => {
                        const user = result.user;
                        // console.log(user);
                        // updateUser({displayName: name, photoURL: photo})
                        // .then(() => {
                        //        setUser({ ...user, displayName: name, photoURL: photo});
                        //      })
                        //      .catch((error) => {
                        //     //    console.log(error);
                        //        setUser(user);
                        //      });
    
                        //success message
                        toast.success('Registration Done Successfully!!', {
                            position: "top-right",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: false,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                            });
                            navigate(location?.state || '/');
                    })
                    .catch((error) => {
                        const errorCode = error.code;
                        const errorMessage = error.message;
                        toast.error(errorMessage, {
                            position: "top-right",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: false,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                            });
                            navigate('/register');
                    });
            }
            else
            {
                  setError('Password must be at least 6 characters long and contain at least one uppercase letter.')
            }
        }
    const handleGoogleSignIn = () => {
        signUpWithGoogle()
            .then((result) => {
                const user = result.user;
                // console.log(user);
                toast.success('Registration Done Successfully!!', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
                navigate(location?.state || '/');
            })
            .catch((error) => {
                const errorMessage = error.message;
                toast.error(errorMessage, {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
                navigate('/register');
            });
    }
    return (
        <div style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat' }} className="hero min-h-screen py-[100px]">
             <ToastContainer />
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <h1 className="text-5xl font-bold">Register now!</h1>
                        <form onSubmit={handleSubmitForm}>
                            <label className="label text-lg ">Name</label>
                            <input type="text" className="input text-black" name="name" placeholder="Enter Your Full name" />
                            <label className="label text-lg ">Photo URL</label>
                            <input type="text" className="input text-black" name="Photo" placeholder="Enter Your Photo" />
                            <label className="label text-lg ">Email</label>
                            <input type="email" className="input text-black" name="email" placeholder="Enter YourEmail" />
                            <label className="label text-lg ">Password</label>
                            <input type="password" className="input text-black" name="password" placeholder="Password" /><br /><br />
                            <div>Already Logged in? <Link className='btn bg-primary text-white font-semibold p-5' to="/login">Login Now</Link></div>
                            <button className="btn bg-primary hover:bg-amber-500 text-white mt-4">Register</button><br />
                            <button onClick={handleGoogleSignIn} className="btn bg-white hover:bg-amber-500 text-gray-700 mt-4"><FcGoogle></FcGoogle> Sign in with Google </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Registration;