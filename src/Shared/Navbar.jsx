import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import button from 'daisyui/components/button';
import Swal from 'sweetalert2';

const Navbar = () => {

 

  const {user, signOutUser} = use(AuthContext);
  
  const handleSignOut = () =>{
    signOutUser()
    .then(() =>{
      Swal.fire({
  position: "center",
  icon: "success",
  title: "Your LogOut Successfully",
  showConfirmButton: false,
  timer: 1500
});
      console.log('signed Out user')
    })
    .catch(error => {
      console.log(error)
    })
  }


   const Links = <>
           <li><NavLink to="/">Home</NavLink></li>
           {/* for applicant links. check roles as well */}
           {
            user && <>
           <li><NavLink to="/myApplications">My Applications</NavLink></li>
            </>
           }
           {/* for recruiter. check role as well */}
           {
            user && <>
           <li><NavLink to="/addJob">Add Job</NavLink></li>
           <li><NavLink to="/myPostedJob">My Posted Job</NavLink></li>
            </>
           }
  </>

    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
          {
            Links
          }
        
      </ul>
    </div>
    <a className="btn btn-ghost text-xl"><span className='text-2xl'></span>JobPortal</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {
        Links
      }
    </ul>
  </div>
  <div className="navbar-end">
     {
      user ? <button onClick={handleSignOut} className='btn'>Sign Out</button> 
      :
      <>
      <NavLink className="btn" to="/register">Register</NavLink>
     <NavLink className="btn" to="/signin">SignIn</NavLink>
      </>
     }
  </div>
</div>
    );
};

export default Navbar;