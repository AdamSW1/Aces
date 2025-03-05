async function updateScore(score, username, gamename, refreshSession) {
  try {
    const result1 = await fetch(`/api/user/${username}`);
    const result2 = await fetch(`/api/game/${gamename}`);
    const result3 = await fetch(`/api/scores/${username}/${gamename}`)
    const user = await result1.json();
    if (!user){
      console.error(user.status);
    }
    const game = await result2.json();
    const prevScore = await result3.json();

    const userId = user.userData[0]._id;
    const gameId = game.gameData[0]._id;
    let newScore;
    console.log(prevScore.scores[0].score);
    if (prevScore.scores[0].score === null){
      newScore = score;
    }else{
      newScore = prevScore.scores[0].score + score
    }

    const res = await fetch("/api/score/update", {
      method: "PUT",
      body: JSON.stringify({ userId: userId, gameId: gameId, score: newScore }),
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
    if (!user){
      console.error(user.status);
    }
    const userObj = await user.json();
    const email = userObj.userData[0].email;
    const res = await fetch("/api/user/update", {
      method: "PUT",
      body: JSON.stringify({ email, losses }),
      headers: { "Content-Type": "application/json" },
    });
    if (!res){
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