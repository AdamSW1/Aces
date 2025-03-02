export default async function updateScore(newScore, game, username) {
  try {
    const user = await fetch(`/api/user/${username}`);
    const game = await fetch(`/api/game/${username}`);
    if (!result.ok){
      console.error(result.status);
    }
    const user = await result.json();

    return obj;
  }catch(error){
    console.error('Error Fetching Data:', error);
    return null;
  }
}