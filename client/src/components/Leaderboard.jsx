import { useState, useEffect, Suspense, lazy } from "react";
import fetchInfo from "./utils/request_utils";

const LeaderboardContent = lazy(() => import("./LeaderboardContent"));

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

  if (isToggled) {
    return (
      <>
        <Suspense fallback={<p id="loading"> Loading Leaderboard... </p>}>
          <LeaderboardContent
            secondColumn={props.secondColumn}
            isMainPage={isMainPage}
            fetchedData={fetchedData}
          ></LeaderboardContent>
        </Suspense>
        <button
          id="toggle-leaderboard"
          type="button"
          onClick={() => setIsToggled(false)}
        >
          Toggle Leaderboard
        </button>
      </>
    );
  } else {
    return (
      <button
        id="toggle-leaderboard"
        type="button"
        onClick={() => setIsToggled(true)}
      >
        Toggle Leaderboard
      </button>
    );
  }
}
