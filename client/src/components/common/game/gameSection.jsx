import { useEffect, useRef, useState } from 'react';
import { dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import './gameSection.css'

function getColor(isDraggedOver) {
	if (isDraggedOver) {
		return 'skyblue';
	}
}

export default function GameSection({ children, location }) {
	const ref = useRef(null);
	const [isDraggedOver, setIsDraggedOver] = useState(false);

	useEffect(() => {
		const el = ref.current;

		return dropTargetForElements({
			element: el,
			getData: () => ({ location }),
			onDragEnter: () => setIsDraggedOver(true),
			onDragLeave: () => setIsDraggedOver(false),
			onDrop: () => setIsDraggedOver(false),
		});
	}, [location]);


	return (
	<div key={location + "section"} >
		<h2>{location}</h2>
		<div 
			
			id={location}
			className="game-section" 
			style={{ backgroundColor: getColor(isDraggedOver) }} ref={ref}>
				{children}
			</div>
	</div>
	);
}
