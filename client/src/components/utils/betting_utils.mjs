import fetchInfo from "./request_utils";
import { useAuth } from "../../hooks/useAuth"; 

// Can be used to add or remove balance from a user. A negative bet will add.
export async function updateBalance(email, balance, losses, bet, refreshSession) {
  const newBalance = balance - bet;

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
    refreshSession();
  }
}
