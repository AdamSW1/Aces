import { Link } from "react-router-dom";
import { LogOut } from 'lucide-react';

export default function BackButton() {
  return (
    <>
      <Link to={"/"} >
        <LogOut/>
      </Link>
    </>
  );
}