import "../styles/lootboxes.css";
import { Link } from "react-router-dom";
import fetchInfo from "./utils/request_utils";
import { useEffect, useState } from "react";
import BackButton from "./common/BackButton";

export default function LootBoxes() {
  const [watches, setWatches] = useState([]);
  const [shoes, setShoes] = useState([]);
  useEffect(() => {
      (async () => {
        const data = await fetchInfo("/api/items/");
        if(data != null) {
          setWatches(data.items.filter((item)=>{
            if (item.type === 'watches'){
              return item;
            }
          }));
          setShoes(data.items.filter((item)=>{
            if (item.type === 'nike shoes'){
              return item;
            }
          }));
        }
      })();
    }, []);
  return (
    <div>
      <BackButton route="/"/>
      <h1>LootBoxes!</h1>
      <Link to={"/openloot"}>
        <img id="lootbox-image" src="./assets/lootbox.svg"/>
      </Link>
    </div>
  );
}
