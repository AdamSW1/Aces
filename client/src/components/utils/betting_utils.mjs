import fetchInfo from "./request_utils";

// Can be used to add or remove balance from a user. A negative bet will add.
export async function updateBalance(email, balance, losses, bet, refreshSession) {
  console.log(`Balance: ${balance} and Bet: ${bet}`);
  const newBalance = balance - bet;
  console.log(newBalance)
  if (newBalance < 0) {
    throw Error("Balance can't be negative");
  }

  const newLosses = losses + parseInt(bet);

  const updated = await fetchInfo(`/api/user/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, balance: newBalance, losses: newLosses}),
  });

  if (updated){
    await refreshSession();
  }
}

// Adds balance without affecting losses
export async function addBalance(email, balance, amount, refreshSession){
  const newBalance = balance + amount;

  const updated = await fetchInfo(`/api/user/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, balance: newBalance}),
  });

  if (updated){
    refreshSession();
  }
}
