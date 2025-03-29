import { Navigate } from "react-router-dom";
import { useAuth } from "./../hooks/useAuth";

/**
 * A protected route component that conditionally renders its children 
 * or redirects the user based on authentication and age status
 *
 * If the user is not authenticated or doesn't meet age requirements, 
 * they will be redirected to the appropriate route
 *
 * @component
 * @param {Object} props - The props for the component
 * @param {boolean} props.authed - Boolean indicating if the user is authenticated
 * @param {string} props.to - The route to navigate to when the user doesn't pass the conditions
 * @param {React.ReactNode} props.children - The child components to render if conditions are met
 * @returns {React.JSX.Element} The rendered ProtectedRoute component
 */
export default function ProtectedRoute({ authed, to, children }) {
  const { username, age } = useAuth() ?? {};

  if (username && !authed || !username && authed) {
    return <Navigate to={to}/>;
  } 
  if (!age) {
    return <Navigate to='/setup' />;
  }
  
  return children;
};