import { Link } from "react-router-dom";
import { LogOut } from 'lucide-react';

export default function BackButton({route}) {
  return (
    <>
      <Link to={route} >
        <LogOut/>
      </Link>
    </>
  );
}