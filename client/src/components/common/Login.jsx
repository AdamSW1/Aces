import { GoogleLogin } from '@react-oauth/google';

export default function Login() {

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
    // we will come back to this, since our server will be replying with our info

  }
  const handleError = error => {
    alert("Error logging in");
  }


  return (
    <div className='login'>
        <GoogleLogin
          onSuccess={handleLogin}
          onError={handleError}        
        />
    </div>
  )
}