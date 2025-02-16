import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
export default function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (googleData) => {
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        body: JSON.stringify({ token: googleData.credential }),
        headers: { "Content-Type": "application/json" }
      });
  
      const data = await res.json();
  
      if (data.needsSetup) {
        navigate("/setup", { state: { email: data.email } });
        return;
      }
      setUsername(data.user.name);
      navigate("/");
    } catch {
      alert("Failed to login");
    }
  };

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
       {!username && <GoogleLogin
        onSuccess={handleLogin}
        onError={handleError} /> }
        <h2>Welcome {username ? username : "Anonymous"}</h2>
    </div>
  )
}