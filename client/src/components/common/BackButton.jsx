import { Link } from "react-router-dom";

export default function BackButton() {
  return (
    <>
      <Link to={"/"} >
        <button>
          Back Home
        </button>
      </Link>
    </>
  );
}