import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene13: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	// Staggered text animation for elegance
	const textY = spring({ frame, fps, config: { damping: 15 } });
	const textOpacity = spring({ frame, fps, durationInFrames: 20 });
	
	const lineScale = spring({ frame: frame - 10, fps, config: { damping: 15 } });

	// Slow continuous sliding for background watermark
	const slideX = -(frame * 2);

	return (
		<AbsoluteFill style={{ 
			// Premium Dark Mode Background (Updated to match Scene 9)
			background: 'radial-gradient(circle at center, #7a0a02 0%, #3a0000 100%)',
			justifyContent: 'center',
			alignItems: 'center',
			color: 'var(--white)',
			overflow: 'hidden'
		}}>
			{/* Aesthetic Ambient Background Glow */}
			<div style={{
				position: 'absolute',
				top: -200,
				left: -200,
				width: 800,
				height: 800,
				background: 'radial-gradient(circle, rgba(255, 107, 0, 0.08) 0%, rgba(0,0,0,0) 70%)',
				borderRadius: '50%'
			}} />

			{/* Massive Typography Watermark Background (Extremely modern aesthetic) */}
			<div style={{
				position: 'absolute',
				top: '50%',
				left: '50%',
				transform: 'translate(-50%, -50%) rotate(-5deg)',
				width: '300%',
				display: 'flex',
				flexDirection: 'column',
				gap: 40,
				opacity: 0.04, // Barely visible watermark
				zIndex: 0
			}}>
				<h1 style={{ fontSize: 250, margin: 0, whiteSpace: 'nowrap', transform: `translateX(${slideX}px)`, color: 'var(--orange)', fontWeight: 900 }}>
					KARYA INOVASI KARYA INOVASI KARYA INOVASI KARYA INOVASI
				</h1>
				<h1 style={{ fontSize: 250, margin: 0, whiteSpace: 'nowrap', transform: `translateX(${slideX * -1.5 - 1000}px)`, color: 'var(--gold)', fontWeight: 900 }}>
					LITERASI BANGSA LITERASI BANGSA LITERASI BANGSA LITERASI BANGSA
				</h1>
			</div>

			{/* Main Foreground Text */}
			<div style={{ 
				display: 'flex', 
				flexDirection: 'column', 
				alignItems: 'center',
				zIndex: 10,
				backgroundColor: 'rgba(0, 0, 0, 0.3)',
				backdropFilter: 'blur(20px)', // Subtle glassmorphism behind the text
				padding: '60px 100px',
				borderRadius: 40,
				border: '1px solid rgba(255, 215, 0, 0.1)',
				boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
			}}>
				<h1 style={{ 
					fontSize: 90, 
					margin: 0,
					transform: `translateY(${(1 - textY) * 50}px)`,
					opacity: textOpacity,
					fontWeight: 800,
					textAlign: 'center',
					lineHeight: 1.2,
					willChange: 'transform, opacity'
				}}>
					Lebih dari sekadar <br/>
					<span style={{ color: 'var(--orange)', fontSize: 120 }}>Penerbit.</span>
				</h1>
				
				{/* Elegant accent line */}
				<div style={{
					width: 150,
					height: 6,
					background: 'var(--gold)',
					marginTop: 40,
					borderRadius: 3,
					transform: `scaleX(${lineScale})`,
					opacity: lineScale,
					willChange: 'transform, opacity'
				}} />
			</div>
		</AbsoluteFill>
	);
};
