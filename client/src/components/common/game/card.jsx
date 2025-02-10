import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { useEffect, useRef, useState } from 'react';
import './card.css'

export default function GameCard({ text }){
  const ref = useRef(null);
  const [dragging, setDragging] = useState(false); // NEW

  useEffect(() => {
      const el = ref.current;

      return draggable({
          element: el,
          onDragStart: () => setDragging(true), // NEW
          onDrop: () => setDragging(false), // NEW
      });
  }, []);

  return (
      <div className="gameCard" ref={ref}>
        {text}
      </div>
  );
}