import '../styles/main.css';
import '../styles/blackjack.css'
import Leaderboard from './Leaderboard';

export default function BlackjackPage() {

  return (
    <main>
    <h1> Blackjack </h1>
    <div id="main-flex">
      <section id="blackjack-section">
        <h2> Dealer Cards </h2>
        <h2> Player Cards </h2>
      </section>
      <section id="blackjack-leaderboard-and-chat">
        <Leaderboard></Leaderboard>
        <section id="chat-section">
            <h2> Chat </h2>
            <div id="chat"> </div>
        </section>
    </section>
    </div>
    </main>
  );
}
