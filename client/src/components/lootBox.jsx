import { Link } from "react-router-dom";

export default function LootBox ({ id, image}) {
  return (
    <div>
      <Link to={`/lootbox/${id}`}>
        <img
          src={image}
          alt="Loot Box"
        />
      </Link>
    </div>
  );
};

