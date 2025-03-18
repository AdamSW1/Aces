import { Link } from "react-router-dom";
import "../styles/lootboxes.css";

export default function LootBox ({ handleClick, id, image, price, name, type}) {
  return (
    <div className="indivBox">
      <Link to={`/lootbox/${id}/${type}`}>
        <img
          src={image}
          alt="Loot Box"
          className="lootBoxImage"
          onClick={handleClick}
        />
      </Link>
      <h3>{name}</h3>
      <p>${price}</p>
    </div>
  );
};

