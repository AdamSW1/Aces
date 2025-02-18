import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { useEffect, useRef, useState } from "react";
import "./card.css";

export default function GameCard({ location, text, visible = true }) {
  const ref = useRef(null);
  // eslint-disable-next-line no-unused-vars
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = ref.current;
    //This card is not visible it is NOT draggable.
    // if (!visible) return;
    // makes the card draggable
    return draggable({
      element: el,
      getInitialData: () => ({ location, text, visible }),
      onDragStart: () => setDragging(true),
      onDrop: () => setDragging(false),
    });
  }, [text, location, visible]);

  // Choose to display the card or its back
  const cardImage = visible
    ? `/assets/card/${text}.svg`
    : "/assets/card/Redback.svg";

  return <img src={cardImage} key={cardImage} className="gameCard" ref={ref} />;
}
