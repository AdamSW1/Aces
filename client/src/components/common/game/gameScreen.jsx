import GameCard from "./card";
import GameSection from "./gameSection";

export default function GameScreen(){
  return(
    <>
      <GameSection>
        <GameCard text="Hello"/>
      </GameSection>
      <GameSection>
        <GameCard text="hi" />
      </GameSection>
    </>
  );
}