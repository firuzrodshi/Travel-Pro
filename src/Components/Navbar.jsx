import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { APIProvider } from './ContextAPI';

const Navbar = () => {
    const { user, signOutUser } = useContext(APIProvider);
    const handleSignOut = () => {
        signOutUser()
            .then(() => {
                // console.log('Sign-out successful.');
            })
            .catch((error) => {
                //    console.log(error);
            });
    }
    const links = <>
        <li><NavLink className="text-white font-lg font-bold bg-amber-300 ml-5">Home</NavLink></li>
        <li><NavLink className="text-white font-lg font-bold bg-amber-300 ml-5">About</NavLink></li>
        <li><NavLink className="text-white font-lg font-bold bg-amber-300 ml-5">Contact</NavLink></li>
    </>
    return (
        <div className="fixed z-10 navbar bg-[#0000008e] top-0">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <Link className="text-3xl text-white font-bold ">Travel Pro</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end gap-5">
                {
                    user ? <button onClick={handleSignOut} className="btn bg-amber-400 text-white font-bold">Log Out</button>
                        : <>
                            <NavLink to="/login" className="btn bg-amber-400 text-white font-bold  ml-5">Login</NavLink>
                            <NavLink to="/register" className="btn bg-amber-400 text-white font-bold">Register</NavLink>
                        </>
                }
            </div>
        </div>
    );
};

export default Navbar;