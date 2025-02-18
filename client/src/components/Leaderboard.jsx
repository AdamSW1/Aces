// Leaderboard to be used on the main menu and game screens. Will take a prop with data
export default function Leaderboard() {
  return (
    <table>
      <thead>
        <tr id="table-headers">
          <td> Username </td>
          <td> Money Lost </td>
        </tr>
      </thead>
      <tbody>
        <tr className="leaderboard-entry gold">
          <td> idk </td>
          <td> 1234$ </td>
        </tr>
        <tr className="leaderboard-entry silver">
          <td> idk </td>
          <td> 1234$ </td>
        </tr>
        <tr className="leaderboard-entry bronze">
          <td> idk </td>
          <td> 1234$ </td>
        </tr>
        <tr className="leaderboard-entry">
          <td> idk </td>
          <td> 1234$ </td>
        </tr>
        <tr className="leaderboard-entry">
          <td> idk </td>
          <td> 1234$ </td>
        </tr>
        <tr className="leaderboard-entry">
          <td> idk </td>
          <td> 1234$ </td>
        </tr>
      </tbody>
    </table>
  );
}
