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
					backgroundColor: '#07080a',
					backgroundImage:
						'radial-gradient(ellipse 75% 55% at 32% -8%, rgba(255, 99, 99, 0.28), transparent 68%)',
					color: '#f4f5f7',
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
								border: '1px solid rgba(255, 99, 99, 0.35)',
								backgroundColor: 'rgba(255, 99, 99, 0.14)',
								color: '#ff6363',
								fontSize: '18px',
								fontWeight: 700,
								letterSpacing: '-0.02em',
							}}
						>
							JM
						</div>
						<span style={{ fontSize: '20px', color: '#9c9ea8' }}>
							jhonatanmedeiros.dev
						</span>
					</div>

					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '10px',
							borderRadius: '9999px',
							border: '1px solid rgba(255,255,255,0.12)',
							backgroundColor: '#111216',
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
								backgroundColor: '#ff6363',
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
								color: '#ff6363',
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
								color: '#9c9ea8',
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
							border: '1px solid rgba(255,255,255,0.14)',
							backgroundColor: '#111216',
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
						borderTop: '1px solid rgba(255,255,255,0.1)',
						paddingTop: '22px',
						fontSize: '17px',
						color: '#6d707c',
					}}
				>
					<span>9+ years · Web & Front-end Architecture</span>
					<span>CMD+K · EN / PT</span>
				</div>
			</div>
		),
		{ ...size }
	);
}
