import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { useEffect, useRef, useState } from 'react';
import './card.css'


export default function GameCard({ location, text }){
  const ref = useRef(null);
  // eslint-disable-next-line no-unused-vars
  const [dragging, setDragging] = useState(false); 

  useEffect(() => {
      const el = ref.current;
      // makes the card draggable
      return draggable({
          element: el,
          getInitialData: () => ({ location, text }),
          onDragStart: () => setDragging(true), 
          onDrop: () => setDragging(false), 
      });
  }, [text, location]);
  const cardImage = `/assets/card/${text}.svg`
  return (
    <img 
      src={cardImage}
      key={cardImage} 
      className="gameCard" 
      ref={ref}
    />
  );
  

}