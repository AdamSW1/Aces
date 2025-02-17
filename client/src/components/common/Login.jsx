import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';
import { useAuth } from "../../hooks/useAuth";
export default function Login() {

  const { login, username } = useAuth();

  const handleError = error => {
    alert("Error logging in");
  }

  const handleLogout = async () => {
    await fetch("/api/logout");
  }

  const protectedRoute = async () => {
    const response = await fetch("/api/protected");
    if (response.status === 200) {
      alert("You are authorized to see this!");
    } else if (response.status === 401)  {
      alert("You are not authorized to see this!");
    } else {
      alert("Something went wrong!");
    }
  }

  return (
    <div className='login'>
       {!username && <GoogleLogin
        onSuccess={login}
        onError={handleError} /> }
    </div>
  )
}