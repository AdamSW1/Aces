import { useState } from 'react';
import '../../styles/GameInfo.css';

export default function GameInfo({ rules }) {
  const [isDisplayed, setIsDisplayed] = useState(false);

  return (
    <section id="GameInfo">
      <div className="tooltip">
        <div className="icon" onClick={() => { setIsDisplayed(!isDisplayed); }}>i</div>
      </div>
      {isDisplayed && (
        <section id="rules">
          <div id="close-rules" onClick={() => { setIsDisplayed(!isDisplayed); }}>
            X
          </div>
          <div id="rules-text">
            {rules()}
          </div>
        </section>
      )}
    </section>
  );
}