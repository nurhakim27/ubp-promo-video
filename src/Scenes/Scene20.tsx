import { AbsoluteFill, Img, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene20: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const titleY = spring({ frame, fps, config: { damping: 20 } });
	const titleOpacity = spring({ frame, fps, durationInFrames: 20 });
	
	// Staggered animations for cards
	const card1 = spring({ frame: frame - 15, fps, config: { damping: 14 } });
	const card2 = spring({ frame: frame - 25, fps, config: { damping: 14 } });
	const card3 = spring({ frame: frame - 35, fps, config: { damping: 14 } });
	const card4 = spring({ frame: frame - 45, fps, config: { damping: 14 } });

	return (
		<AbsoluteFill style={{ 
			backgroundColor: '#fafafa',
			display: 'flex',
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'space-between',
			padding: '0 100px',
			overflow: 'hidden'
		}}>
			{/* Aesthetic Background Elements */}
			<div style={{ 
				position: 'absolute', top: -150, right: -150, width: 700, height: 700, 
				background: 'radial-gradient(circle, rgba(255, 107, 0, 0.08) 0%, rgba(255,255,255,0) 70%)', 
				borderRadius: '50%' 
			}} />
			<div style={{ 
				position: 'absolute', bottom: -200, left: -100, width: 800, height: 800, 
				background: 'radial-gradient(circle, rgba(124, 10, 2, 0.05) 0%, rgba(255,255,255,0) 70%)', 
				borderRadius: '50%' 
			}} />

			{/* Left Side: Dramatic Typography */}
			<div style={{ flex: 1, paddingRight: 60, zIndex: 10 }}>
				<div style={{ 
					width: 100, height: 8, backgroundColor: 'var(--orange)', marginBottom: 40, borderRadius: 4,
					transform: `scaleX(${titleOpacity})`, transformOrigin: 'left' 
				}} />
				
				<h1 style={{ 
					fontSize: 90, 
					color: 'var(--text-dark)',
					margin: 0,
					lineHeight: 1.1,
					opacity: titleOpacity,
					transform: `translateY(${(1 - titleY) * 50}px)`,
					willChange: 'transform, opacity'
				}}>
					Partner &<br/>
					Channel<br/>
					Distribusi<br/>
					<span style={{ color: 'var(--maroon)' }}>Terpercaya.</span>
				</h1>
				
				<p style={{ 
					fontSize: 28, 
					color: 'var(--gray)', 
					marginTop: 40, 
					opacity: titleOpacity, 
					maxWidth: 450,
					lineHeight: 1.5,
					transform: `translateY(${(1 - titleY) * 50}px)`,
				}}>
					Menjangkau pembaca lebih luas melalui jaringan distribusi digital dan cetak terbaik di Indonesia.
				</p>
			</div>

			{/* Right Side: Asymmetric Glassmorphism Grid */}
			<div style={{ 
				flex: 1.2, 
				display: 'grid', 
				gridTemplateColumns: '1fr 1fr', 
				gridTemplateRows: '1fr 1fr', 
				gap: 30,
				zIndex: 10,
				height: 600
			}}>
				{/* Top Left: Gramedia */}
				<div style={{
					backgroundColor: 'rgba(255, 255, 255, 0.9)',
					backdropFilter: 'blur(20px)',
					padding: 40,
					borderRadius: 40,
					boxShadow: '0 30px 60px rgba(0,0,0,0.06)',
					border: '1px solid rgba(255,255,255,1)',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					transform: `translateY(${(1 - card1) * 100}px)`,
					opacity: card1,
					willChange: 'transform, opacity'
				}}>
					<Img src={staticFile(`images/gramed.png`)} style={{ width: '80%', objectFit: 'contain' }} />
				</div>

				{/* Top Right: Google Play Books (Offset down for asymmetry) */}
				<div style={{
					backgroundColor: 'rgba(255, 255, 255, 0.9)',
					backdropFilter: 'blur(20px)',
					padding: 40,
					borderRadius: 40,
					boxShadow: '0 30px 60px rgba(0,0,0,0.06)',
					border: '1px solid rgba(255,255,255,1)',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					transform: `translateY(${(1 - card2) * 100}px)`,
					opacity: card2,
					marginTop: 50, // Creates the asymmetric look
					marginBottom: -50,
					willChange: 'transform, opacity'
				}}>
					<Img src={staticFile(`images/playbook.png`)} style={{ width: '85%', objectFit: 'contain' }} />
				</div>

				{/* Bottom Left: Deepublish (Offset up) */}
				<div style={{
					backgroundColor: 'rgba(255, 255, 255, 0.9)',
					backdropFilter: 'blur(20px)',
					padding: 40,
					borderRadius: 40,
					boxShadow: '0 30px 60px rgba(0,0,0,0.06)',
					border: '1px solid rgba(255,255,255,1)',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					transform: `translateY(${(1 - card3) * 100}px)`,
					opacity: card3,
					marginTop: -50, // Pushes it up closer to Gramedia
					marginBottom: 50,
					willChange: 'transform, opacity'
				}}>
					<Img src={staticFile(`images/deepublish.png`)} style={{ width: '85%', objectFit: 'contain' }} />
				</div>

				{/* Bottom Right: IPB Press */}
				<div style={{
					backgroundColor: 'rgba(255, 255, 255, 0.9)',
					backdropFilter: 'blur(20px)',
					padding: 40,
					borderRadius: 40,
					boxShadow: '0 30px 60px rgba(0,0,0,0.06)',
					border: '1px solid rgba(255,255,255,1)',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					transform: `translateY(${(1 - card4) * 100}px)`,
					opacity: card4,
					willChange: 'transform, opacity'
				}}>
					<Img src={staticFile(`images/ipbPress.png`)} style={{ width: '60%', objectFit: 'contain' }} />
				</div>
			</div>
		</AbsoluteFill>
	);
};
