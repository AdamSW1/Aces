import "../styles/lootboxes.css";
import fetchInfo from "./utils/request_utils";
import { useEffect, useState } from "react";

export default function LootBoxes() {
  const [items, setItems] = useState([]);
  useEffect(() => {
      (async () => {
        const data = await fetchInfo("/api/items/");
        console.log(data);
        // if(data != null) {
        //   setItems(data.items);
        // }
      })();
    }, []);
  return (
    <div>
      <h1>LootBoxes!</h1>
    </div>
  );
}
