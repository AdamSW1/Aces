import { Link } from "react-router-dom";
import { LogOut } from 'lucide-react';

/**
 * @component component that renders a button that, when clicked, navigates to Home
 * 
 * @param {Object} props - The props passed to the component
 * @param {string} props.route - The route to navigate to when the button is clicked
 * @returns {React.JSX.Element} The rendered back button
 */
export default function BackButton({route}) {
  return (
    <>
      <Link to={route} >
        <LogOut/>
      </Link>
    </>
  );
}