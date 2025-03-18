import { Link } from "react-router-dom";
import "../../styles/lootboxes.css";

/**
 * displays an individual lootbox on screen
 * @param {Number} id number of the lootbox
 * @param {String} image of the lootbox
 * @param {Number} price of the lootbox
 * @param {String} name of the lootbox
 * @param {String} type of the lootbox
 * @returns 
 */
export default function LootBox ({ id, image, price, name, type}) {
  return (
    <div className="indivBox">
      <Link to={`/lootbox/${id}/${type}`}>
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

