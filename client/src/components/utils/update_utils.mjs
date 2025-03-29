import fetchInfo from "./request_utils";

/**
 * updates a users winnings in a certain game
 * @param {*} winning the amount they have won
 * @param {*} username username of person
 * @param {*} gamename game they won in 
 * @param {*} refreshSession refreshes the session
 * @returns Winning object
 */
async function updateWinning(winning, username, gamename, refreshSession) {
  try {
    const result1 = await fetch(`/api/user/${username}`);
    const result2 = await fetch(`/api/game/${gamename}`);
    const result3 = await fetch(`/api/winnings/${username}/${gamename}`)
    const user = await result1.json();
    if (!user){
      console.error(user.status);
    }
    const game = await result2.json();
    const prevWinning = await result3.json();

    const userId = user.userData[0]._id;
    const gameId = game.gameData[0]._id;
    let newWinning;
    if (prevWinning.winnings[0] === undefined){
      newWinning = winning;
    }else{
      newWinning = prevWinning.winnings[0].winning + winning
    }
    const res = await fetch("/api/winning/update", {
      method: "PUT",
      body: JSON.stringify({ userId: userId, gameId: gameId, winning: newWinning.toFixed(2)}),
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

/**
 * updates a users lootbox 
 * @param {*} casesOpened the amount they have opened
 * @param {*} username username of person
 * @param {*} valueLost valueLost in lootboxes
 * @param {*} valueWon valueWon in lootboxes
 * @param {*} refreshSession refreshes the session
 * @returns lootbox object
 */
async function updateLootbox(casesOpened, username, valueLost, valueWon, refreshSession) {
  try {
    const result1 = await fetch(`/api/user/${username}`);
    const user = await result1.json();
    if (!user){
      console.error(user.status);
    }

    const res = await fetch("/api/lootbox/update", {
      method: "PUT",
      body: JSON.stringify({ userId: user.userData[0]._id, casesOpened: casesOpened, valueLost: Number(valueLost).toFixed(2), valueWon: Number(valueWon).toFixed(2)}),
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

/**
 * Updates a users losses field
 * @param {*} losses new losses
 * @param {*} email current user email
 * @param {*} refreshSession refreshes the session
 * @returns User object
 */
async function updateLosses(losses, email, refreshSession) {
  try{
    const res = await fetch("/api/user/update", {
      method: "PUT",
      body: JSON.stringify({ email, losses:losses.toFixed(2) }),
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


/**
 * Updates a users inventory field
 * @param {*} inventory remove inventory
 * @param {*} email current user email
 * @param {*} refreshSession refreshes the session
 * @returns User object
 */
async function updateInventory(preInventory, email, refreshSession) {
  try{
    const inventory = preInventory.map((item) => {
      return item.itemData[0]._id;
    })
    const res = await fetch("/api/user/update", {
      method: "PUT",
      body: JSON.stringify({ email, inventory }),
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

async function addToInventory(email, prize, username, refreshSession){
  try{
    const user = await fetch(`/api/user/${username}`);
    const userObj = await user.json();
    if (!userObj){
      console.error(user.status);
    }
    let inventory = userObj.userData[0].inventory;
    inventory.push(prize);
    const res = await fetch("/api/user/update", {
      method: "PUT",
      body: JSON.stringify({ email, inventory }),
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

export {updateLosses, updateWinning, addToInventory, updateInventory, updateLootbox}