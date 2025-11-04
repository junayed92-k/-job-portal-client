import Lottie from 'lottie-react';
import React, { use } from 'react';

import registerLottie from '../../src/assets/loties/register.json'
import { AuthContext } from '../contexts/AuthContext';
import SocialLogin from '../Shared/SocialLogin';

const Register = () => {

    const {createUser} = use(AuthContext);

    const handleRegister = e =>{
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log({email, password})
        

        // create user 
        createUser(email, password)
        .then(result => {
          console.log(result.user)
        })
        .catch(error => {
          console.log(error)
        })


    }

    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse gap-12">
    <div className="text-center lg:text-left">
        <Lottie style={{width:'350px'}} animationData={registerLottie} loop={true}></Lottie>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
         <h1 className="text-4xl font-bold mb-6">Register now!</h1>
         <form onSubmit={handleRegister}>
             <fieldset className="fieldset">
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
        </fieldset>
         </form>
          <SocialLogin></SocialLogin>
      </div>
     
    </div>
  </div>
</div>
    );
};

export default Register;