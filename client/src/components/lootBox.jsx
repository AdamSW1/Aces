import { Link } from "react-router-dom";
import "../styles/lootboxes.css";

export default function LootBox ({ id, image, price, name}) {
  return (
    <div className="indivBox">
      <Link to={`/lootbox/${id}`}>
        <img
          src={image}
          alt="Loot Box"
          className="lootBoxImage"
        />
      </Link>
      <h3>{name}</h3>
      <p>${price}</p>
    </div>
  );
};

