import fetchInfo from "./request_utils";
import { useAuth } from "../../hooks/useAuth"; 

export async function placeBet(email, balance, losses, bet, refreshSession) {
  const newBalance = balance - bet;
  const newLosses = losses + bet;
  // Should be in the route probably
  // if (newBalance < 0) {
  //   throw Error("Balance can't be negative");
  // }
  const updated = await fetchInfo(`/api/user/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, balance: newBalance, losses: newLosses}),
  });
  if (updated){
    refreshSession();
  }
}
