import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';
import { useAuth } from "../../hooks/useAuth";
export default function Login() {

  const { login, username, logout } = useAuth();

  const handleError = error => {
    console.error(error);
  }

  return (
    <div className='login'>
       {!username && <GoogleLogin
        onSuccess={login}
        onError={handleError} /> }
        {username && <button onClick={logout}>Logout</button> }
    </div>
  )
}