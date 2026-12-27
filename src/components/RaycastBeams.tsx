export function RaycastBeams() {
	return (
		<div
			aria-hidden="true"
			className="no-print pointer-events-none absolute inset-x-0 -top-28 -z-10 h-[560px] overflow-hidden select-none"
		>
			{/* Diagonal crimson/coral light streaks inspired by Raycast */}
			<div className="relative mx-auto h-full max-w-6xl">
				<div
					className="absolute left-[14%] top-[-80px] h-[520px] w-[140px] -rotate-[34deg] rounded-full opacity-25 blur-3xl dark:opacity-35"
					style={{
						background:
							'linear-gradient(180deg, rgba(255,99,99,0.9) 0%, rgba(255,99,99,0.35) 55%, transparent 100%)',
					}}
				/>
				<div
					className="absolute left-[38%] top-[-110px] h-[580px] w-[190px] -rotate-[34deg] rounded-full opacity-20 blur-[68px] dark:opacity-40"
					style={{
						background:
							'linear-gradient(180deg, rgba(255,77,94,0.95) 0%, rgba(255,122,92,0.45) 52%, transparent 100%)',
					}}
				/>
				<div
					className="absolute right-[18%] top-[-60px] h-[460px] w-[120px] -rotate-[34deg] rounded-full opacity-15 blur-3xl dark:opacity-28"
					style={{
						background:
							'linear-gradient(180deg, rgba(255,99,99,0.8) 0%, rgba(99,102,241,0.35) 60%, transparent 100%)',
					}}
				/>

				{/* Crisp hairline diagonal accents */}
				<svg
					viewBox="0 0 1200 560"
					fill="none"
					className="absolute inset-0 h-full w-full opacity-35 dark:opacity-45"
					preserveAspectRatio="xMidYMin slice"
				>
					<defs>
						<linearGradient id="ray-line-1" x1="0" y1="0" x2="1" y2="1">
							<stop offset="0%" stopColor="#ff6363" stopOpacity="0" />
							<stop offset="45%" stopColor="#ff6363" stopOpacity="0.65" />
							<stop offset="100%" stopColor="#ff6363" stopOpacity="0" />
						</linearGradient>
						<linearGradient id="ray-line-2" x1="0" y1="0" x2="1" y2="1">
							<stop offset="0%" stopColor="#ff8a65" stopOpacity="0" />
							<stop offset="50%" stopColor="#ff6363" stopOpacity="0.4" />
							<stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
						</linearGradient>
					</defs>
					<line x1="210" y1="-20" x2="620" y2="540" stroke="url(#ray-line-1)" strokeWidth="1" />
					<line x1="420" y1="-40" x2="840" y2="540" stroke="url(#ray-line-1)" strokeWidth="1.2" />
					<line x1="650" y1="-20" x2="1060" y2="540" stroke="url(#ray-line-2)" strokeWidth="1" />
				</svg>

				{/* Subtle fade mask into page background */}
				<div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/80 to-transparent" />
			</div>
		</div>
	);
}
