import { Navigate } from "react-router-dom";
import { useAuth } from "./../hooks/useAuth";

export default function ProtectedRoute({ authed, to, children }) {
  const { username, age } = useAuth() ?? {};


  if (username && !authed || !username && authed) {
    return <Navigate to={to} />;
  } 
  if (!age) {
    return <Navigate to='/setup' />;
  }
  
  return children;
};