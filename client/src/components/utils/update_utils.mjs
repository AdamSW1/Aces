async function updateScore(score, username, gamename, refreshSession) {
  try {
    const result1 = await fetch(`/api/user/${username}`);
    const result2 = await fetch(`/api/game/${gamename}`);
    if (!user.ok){
      console.error(user.status);
    }
    const user = await result1.json();
    const game = await result2.json();

    const userId = user._id;
    const gameId = game._id;

    const res = await fetch("/api/score/update", {
      method: "PUT",
      body: JSON.stringify({ userId, gameId, score }),
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok){
      console.error(res.status);
    }
    refreshSession();
    const obj = await res.json();
    return obj;
  }catch(error){
    console.error('Error Fetching Data:', error);
    return null;
  }
}

async function updateLosses(losses, username, refreshSession) {
  try{
    const user = await fetch(`/api/user/${username}`);
    if (!user.ok){
      console.error(user.status);
    }
    const email = user.email;
    const res = await fetch("/api/user/update", {
      method: "PUT",
      body: JSON.stringify({ email, losses }),
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok){
      console.error(res.status);
    }
    refreshSession();
    const obj = await res.json();
    return obj
  }catch(error){
    console.error('Error Fetching Data:', error);
    return null;
  }
}

export {updateLosses, updateScore}