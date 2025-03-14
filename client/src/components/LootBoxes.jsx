import "../styles/lootboxes.css";
import fetchInfo from "./utils/request_utils";
import { useEffect, useState } from "react";
import GameInfo from "./common/GameInfo";
import BackButton from "./common/BackButton";
import LootBox from "./lootBox";
import { useAuth } from "./../hooks/useAuth";


export default function LootBoxes() {
  const [watches, setWatches] = useState([]);
  const [shoes, setShoes] = useState([]);

  const { lootBoxesData } = useAuth() ?? {};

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

  const lootBoxRules = (
    <div>
      <h1 className="infoTabLoot">LootBoxes information</h1>
      <br />
      This page offers multiple lootboxes ranging many prices.
      <br /><br />
      Each box contains 20 items varying in value and type. 
      <br /><br />
      The value of the items in a specific box depend on the value of the box itself.
    </div>
  );

  return (
    <div id="lootBoxes">
      <section className="topLoot">
        <div className="back">
          <BackButton route="/"/>
        </div>
        <h1 className="titleLoot">LootBoxes!</h1>
        <div className="infoLoot">
          <GameInfo rules={lootBoxRules }/>
        </div>
      </section>
      <div className="boxes">
        {lootBoxesData.map((box) => (
          <LootBox key={box.id} id={box.id} image={box.image} />
        ))}
      </div>
      
    </div>
  );
}
