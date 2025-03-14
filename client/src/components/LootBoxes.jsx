import "../styles/lootboxes.css";
import { Link } from "react-router-dom";
import fetchInfo from "./utils/request_utils";
import { useEffect, useState } from "react";
import GameInfo from "./common/GameInfo";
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

  const lootBoxRules = (
    <div>
      <strong>Objective:</strong> Press the start button to activate the slots machine, and hope you hit the <strong>Jackpot!</strong>
      <br /><br />
      <strong>Prizing Chart</strong>
      <ul>
        <li>
          Small win: If any 2 of the same icon are touching sides, you win .25x your bet!
        </li>
        <li>
          Medium Win: If any 3 of the same icon are in a row, you win .6x your bet!
        </li>
        <li>
          Big Win: If any 6 of the same icon are on the board, you win <strong>5x</strong> your bet!!
        </li>
        <li>
          Crazy Monkey Win 🐵: if there are 6 monkey icons on the board, you win <strong>10x</strong> your bet!!!
        </li>
      </ul>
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
      <Link to={"/openloot"}>
        <img id="lootbox-image" src="./assets/lootbox.svg"/>
      </Link>
    </div>
  );
}
