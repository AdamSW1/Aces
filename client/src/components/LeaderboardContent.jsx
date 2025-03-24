/**
 * Displays a leaderboard using information about the biggest winners/losers.
 * @param {any} props information needed to display the leaderboard content
 * @returns a table with information on users with the most won/lost
 */
export default function LeaderboardContent(props) {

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
          {props.fetchedData.leaderboardData?.map((data, index) => {
            return (
              <tr
                key={props.isMainPage ? data._id : data.winnings._id}
                className={`leaderboard-entry ${getPodiumClassName(index)}`}
              >
                <td>{props.isMainPage ? data.name : data.username}</td>
                <td>
                  {props.isMainPage
                    ? new Intl.NumberFormat().format(data.losses)
                    : new Intl.NumberFormat().format(data.winnings.winning)}
                  $
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
