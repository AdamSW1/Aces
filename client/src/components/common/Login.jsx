import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';

export default function Login() {
  const [username, setUsername] = useState("");

  const handleLogin = async googleData => {
    let data;
    try {
      const res = await fetch("/api/auth", {
          method: "POST",
          body: JSON.stringify({
          token: googleData.credential
        }),
        headers: {
          "Content-Type": "application/json"
        }
      });
      if (!res.ok) {
        throw new Error("Failed to connect- HTTP status " + res.status);
      }
      data = await res.json();
    } catch (e) {
      //should give an appropriate error message
      alert("Failed to login");
      return;
    }
    setUsername(data.user.name);

  }
  const handleError = error => {
    alert("Error logging in");
  }

  const handleLogout = async () => {
    await fetch("/api/logout");
    setUsername("");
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
       <h2>Welcome {username ? username : "Anonymous"}</h2>
       {!username && <GoogleLogin
        onSuccess={handleLogin}
        onError={handleError} /> }
        {username && <button onClick={handleLogout}>Logout</button> } 
        <button onClick={protectedRoute}>Test protected</button>
    </div>
  )
}