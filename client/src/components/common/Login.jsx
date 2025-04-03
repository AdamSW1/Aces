import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import "../../styles/login.css";
import { useTranslation } from "react-i18next";
/**
 * @component
 * Component that handles login in to google
 * If signed in, shows navigation button to profile and log out button
 * @returns {React.JSX.Element} - React comopnent of Login
 */
export default function Login() {
  const { t } = useTranslation();
  const { login, username, logout, picture, balance } = useAuth();
  const navigate = useNavigate();
  const formattedBalance = balance.toLocaleString();

  /**
   * Prints the error to the console so the dev can know what happened
   * @param {String} error - Error that happened
   */
  const handleError = (error) => {
    console.error(error);
  };

  return (
    <div className="login">
      {!username && (
        <GoogleLogin onSuccess={login} onError={handleError}>
          {t("login.loginButton")}
        </GoogleLogin>
      )}
      {username && (
        <>
          <img src={picture} alt="Profile" />
          <button onClick={logout}>{t("login.logoutButton")}</button>
          <button onClick={() => navigate("/profile")}>
            {t("login.profileButton")}
          </button>
          <p>{t("login.balance", { formattedBalance })}</p>
        </>
      )}
    </div>
  );
}
