import React from 'react'
import {useDispatch} from 'react-redux'
import { logout } from '../actions/auth';
import { limpiar } from '../actions/nominal';


export const Navbar = () => {

    const dispatch = useDispatch();

    const handleLogOut = () =>{
        dispatch(limpiar())
        dispatch(logout());
    }

    return (
        <nav className='green'>
            <div className="nav-wrapper ">
                <span className="brand-logo no-margin center">Calculadora Nominal</span>
                <ul id="nav-mobile" className="right hide-on-med-and-down">
                    <li><button onClick={handleLogOut} className='btn red waves-effect waves-light'>LogOut</button></li>
                </ul>
            </div>
        </nav>
    )
}