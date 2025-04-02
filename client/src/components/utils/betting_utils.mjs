import fetchInfo from "./request_utils";
/**
 * Can be used to add or remove balance from a user. A negative bet will add.
 * @param {String} email the users email
 * @param {Number} balance the users current balance
 * @param {Number} bet how much the user bet
 * @param {function} refreshSession refreshes the data in the session when called
 */
export async function updateBalance(email, balance, bet, refreshSession) {
  const newBalance = balance - bet;
  
  if (newBalance < 0) {
    throw Error("Balance can't be negative");
  }

  const updated = await fetchInfo(`/api/user/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, balance: newBalance.toFixed(2)}),
  });

  if (updated){
    await refreshSession();
  }
}

/**
 * Adds balance without affecting losses
 * @param {String} email the users email
 * @param {Number} balance the users current balance
 * @param {Number} amount the amount of balance to add
 * @param {function} refreshSession refreshes the data in the session when called
 */
export async function addBalance(email, balance, amount, refreshSession){
  const newBalance = balance + amount;

  const updated = await fetchInfo(`/api/user/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, balance: newBalance.toFixed(2)}),
  });

  if (updated){
    refreshSession();
  }
}
