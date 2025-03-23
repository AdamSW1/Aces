import { useEffect, useState } from "react";
import fetchInfo from "./utils/request_utils";

// Leaderboard to be used on the main menu and game screens. Will take a prop with data
export default function Leaderboard(props) {
  const [fetchedData, setFetchedData] = useState([]);
  const [isMainPage, setIsMainPage] = useState();
  const [isToggled, setIsToggled] = useState(false);

  useEffect(() => {
    if (props.gameName) {
      (async () => {
        // If the game is the home page, fetch the biggest losers.
        if (props.gameName === "home") {
          setIsMainPage(true);
          const biggestLosers = await fetchInfo("/api/leaderboard");
          if (biggestLosers != null) {
            setFetchedData(biggestLosers);
          }
        } else {
          setIsMainPage(false);
          const biggestWinners = await fetchInfo(
            `/api/leaderboard/${props.gameName}`
          );
          if (biggestWinners != null) {
            setFetchedData(biggestWinners);
          }
        }
      })();
    }
  }, [props.gameName]);

  /**
   * Takes an index and checks if the provided leaderboard entry is on the podium.
   * @param {number} index - The location in the array
   * @returns - a class name or empty string if not on the podium
   */
  function getPodiumClassName(index) {
    if (index > 2) {
      return "";
    }

    if (index === 0) {
      return "gold";
    } else if (index === 1) {
      return "silver";
    } else if (index === 2) {
      return "bronze";
    }
  }

  if (isToggled) {
    return (
      <>
        <table>
          <thead>
            <tr id="table-headers">
              <td> Username </td>
              <td> {props.secondColumn} </td>
            </tr>
          </thead>
          <tbody>
            {fetchedData.leaderboardData?.map((data, index) => {
              return (
                <tr
                  key={isMainPage ? data._id : data.winnings._id}
                  className={`leaderboard-entry ${getPodiumClassName(index)}`}
                >
                  <td>{isMainPage ? data.name : data.username}</td>
                  <td>
                    {isMainPage
                      ? new Intl.NumberFormat().format(data.losses)
                      : new Intl.NumberFormat().format(data.winnings.winning)}
                    $
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <button id="toggle-leaderboard" onClick={() => setIsToggled(false)}> Toggle Leaderboard </button>
      </>
    );
  } else {
    return <button id="toggle-leaderboard" onClick={() => setIsToggled(true)}> Toggle Leaderboard </button>;
  }
}
