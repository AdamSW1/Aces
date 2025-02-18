import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from "../../hooks/useAuth";
export default function Login() {

  const { login, username, logout, picture } = useAuth();

  const handleError = error => {
    console.error(error);
  }

  return (
    <div className='login'>
       {!username && <GoogleLogin
        onSuccess={login}
        onError={handleError} /> }
        {username && 
        <>
        <img src={picture}/>
          <button onClick={logout}>Logout</button>
        </>
         }
    </div>
  )
}