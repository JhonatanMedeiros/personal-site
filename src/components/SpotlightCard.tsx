'use client';

import { useCallback, useRef, useState, type ReactNode } from 'react';

interface SpotlightCardProps {
	children: ReactNode;
	className?: string;
	as?: 'div' | 'article';
}

export function SpotlightCard({
	children,
	className = '',
	as = 'div',
}: SpotlightCardProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const [coords, setCoords] = useState({ x: 0, y: 0 });
	const [isHovering, setIsHovering] = useState(false);

	const handleMouseMove = useCallback((event: React.MouseEvent<HTMLElement>) => {
		const rect = containerRef.current?.getBoundingClientRect();
		if (!rect) return;
		setCoords({
			x: event.clientX - rect.left,
			y: event.clientY - rect.top,
		});
	}, []);

	const Component = as;

	return (
		<Component
			ref={containerRef}
			onMouseMove={handleMouseMove}
			onMouseEnter={() => setIsHovering(true)}
			onMouseLeave={() => setIsHovering(false)}
			className={`ray-glass group/spot relative overflow-hidden rounded-2xl border border-border transition-colors duration-200 hover:border-border-strong ${className}`}
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
				style={{
					opacity: isHovering ? 1 : 0,
					background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, var(--spotlight), transparent 70%)`,
				}}
			/>
			<div className="relative z-10 h-full">{children}</div>
		</Component>
	);
}
