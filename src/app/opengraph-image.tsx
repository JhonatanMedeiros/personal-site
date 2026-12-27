import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const alt = 'Jhonatan de Medeiros — Senior Software Engineer @ Mercado Livre';
export const size = {
	width: 1200,
	height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
	const profileBuffer = await readFile(path.join(process.cwd(), 'public/profile.jpg'));
	const profileSrc = `data:image/jpeg;base64,${profileBuffer.toString('base64')}`;

	return new ImageResponse(
		(
			<div
				style={{
					height: '100%',
					width: '100%',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					backgroundColor: '#09090b',
					backgroundImage:
						'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(96, 165, 250, 0.16), transparent 70%)',
					color: '#fafafa',
					padding: '64px 72px',
					fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
				}}
			>
				{/* Top bar */}
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
					}}
				>
					<div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
						<div
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								width: '44px',
								height: '44px',
								borderRadius: '10px',
								border: '1px solid rgba(250,250,250,0.18)',
								backgroundColor: '#111114',
								fontSize: '18px',
								fontWeight: 700,
								letterSpacing: '-0.02em',
							}}
						>
							JM
						</div>
						<span style={{ fontSize: '20px', color: '#a1a1aa' }}>
							jhonatanmedeiros.dev
						</span>
					</div>

					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '10px',
							borderRadius: '9999px',
							border: '1px solid rgba(250,250,250,0.12)',
							backgroundColor: '#111114',
							padding: '10px 20px',
							fontSize: '18px',
							color: '#d4d4d8',
						}}
					>
						<span
							style={{
								width: '10px',
								height: '10px',
								borderRadius: '9999px',
								backgroundColor: '#10b981',
							}}
						/>
						<span>Florianópolis, BR</span>
					</div>
				</div>

				{/* Main row */}
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						gap: '56px',
					}}
				>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
							flex: 1,
						}}
					>
						<div
							style={{
								fontSize: '22px',
								color: '#60a5fa',
								fontWeight: 600,
								marginBottom: '16px',
							}}
						>
							Senior Software Engineer @ Mercado Livre
						</div>
						<div
							style={{
								fontSize: '64px',
								fontWeight: 700,
								letterSpacing: '-0.035em',
								lineHeight: 1.05,
								marginBottom: '22px',
							}}
						>
							Jhonatan Medeiros
						</div>
						<div
							style={{
								fontSize: '24px',
								color: '#a1a1aa',
								lineHeight: 1.45,
							}}
						>
							Microfrontends · Design Systems · React · TypeScript · Angular · AI Tooling
						</div>
					</div>

					<div
						style={{
							display: 'flex',
							padding: '10px',
							borderRadius: '26px',
							border: '1px solid rgba(250,250,250,0.14)',
							backgroundColor: '#111114',
						}}
					>
						<img
							src={profileSrc}
							alt="Jhonatan Medeiros"
							width={260}
							height={260}
							style={{
								borderRadius: '18px',
								objectFit: 'cover',
							}}
						/>
					</div>
				</div>

				{/* Bottom hairline */}
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						borderTop: '1px solid rgba(250,250,250,0.1)',
						paddingTop: '22px',
						fontSize: '17px',
						color: '#71717a',
					}}
				>
					<span>9+ years · Web & Front-end Architecture</span>
					<span>EN / PT</span>
				</div>
			</div>
		),
		{ ...size }
	);
}
