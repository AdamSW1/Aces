import { useState } from 'react';
import '../../styles/GameInfo.css';

/**
 * @name GameInfo
 * @description A component for displaying rules or information for a hame
 * @param {Object} props - Component props
 * @param {ReactNode|string} props.rules - Either an html element or text containing any information to be shown on click
 * @returns {React.JSX.Element} a section with a clickable icon and a popup of the rules when the icon is clicked
 */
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
            {rules}
          </div>
        </section>
      )}
    </section>
  );
}