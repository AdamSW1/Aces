import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from "../../hooks/useAuth";
import { useNavigate  } from 'react-router-dom';
import '../../styles/login.css';

export default function Login() {

  const { login, username, logout, picture, balance } = useAuth();
  const navigate = useNavigate();

  const handleError = error => {
    console.error(error);
  };

  return (
    <div className='login'>
       {!username && <GoogleLogin
        onSuccess={login}
        onError={handleError} /> }
        {username && 
        <>
          <img src={picture}/>
          <button onClick={logout}>Logout</button>
          <button onClick={() => navigate("/profile")}>Profile</button>
          <p>Balance: {balance}$</p>
        </>
         }
    </div>
  );
}