// Leaderboard to be used on the main menu and game screens. Will take a prop with data
export default function Leaderboard(props) {
  return (
    <table>
      <thead>
        <tr id="table-headers">
          <td> Username </td>
          <td> {props.secondColumn} </td>
        </tr>
      </thead>
      <tbody>
        {props.leaderboardData.userData.map((data) => (
          <tr key={data._id} className={`leaderboard-entry`}>
            <td> {data.name} </td>
            <td> {data.losses}$ </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
