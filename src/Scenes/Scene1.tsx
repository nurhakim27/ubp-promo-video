import { AbsoluteFill, Img, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene1: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Smooth and bouncy entrance for the logo
	const logoScale = spring({ frame: frame - 5, fps, config: { damping: 12 } });
	
	// Slow expanding cinematic glow in the background
	const orbScale = spring({ frame, fps, durationInFrames: 60 });
	
	// Elegant accent line expanding below the logo
	const lineScale = spring({ frame: frame - 20, fps, config: { damping: 15 } });

	// Text reveal animations (staggered cinematic reveal)
	const text1Y = spring({ frame: frame - 30, fps, config: { damping: 15 } });
	const text1Opacity = spring({ frame: frame - 30, fps, durationInFrames: 20 });
	
	const text2Y = spring({ frame: frame - 38, fps, config: { damping: 15 } });
	const text2Opacity = spring({ frame: frame - 38, fps, durationInFrames: 20 });

	// Floating animation for aesthetic particles
	const floatY1 = Math.sin(frame / 15) * 20;
	const floatY2 = Math.sin(frame / 20) * 30;
	const floatY3 = Math.sin((frame + 20) / 18) * 25;

	return (
		<AbsoluteFill style={{ 
			background: 'radial-gradient(circle at center, #ffffff, #f7f7f7)',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden'
		}}>
			{/* Dramatic Background Glow */}
			<div style={{
				position: 'absolute',
				width: 800,
				height: 800,
				background: 'radial-gradient(circle, rgba(255, 107, 0, 0.12) 0%, rgba(255,255,255,0) 70%)',
				borderRadius: '50%',
				transform: `scale(${0.5 + orbScale * 0.5})`,
				opacity: orbScale
			}} />

			{/* Floating Aesthetic Particles */}
			<div style={{
				position: 'absolute',
				width: 25, height: 25, borderRadius: '50%',
				background: 'var(--orange)', opacity: 0.2,
				top: '25%', left: '20%',
				transform: `translateY(${floatY1}px)`
			}}/>
			<div style={{
				position: 'absolute',
				width: 40, height: 40, borderRadius: '50%',
				background: 'var(--maroon)', opacity: 0.1,
				bottom: '20%', right: '15%',
				transform: `translateY(${floatY2}px)`
			}}/>
			<div style={{
				position: 'absolute',
				width: 15, height: 15, borderRadius: '50%',
				background: 'var(--gold)', opacity: 0.3,
				top: '15%', right: '25%',
				transform: `translateY(${floatY3}px)`
			}}/>

			<div style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				zIndex: 10,
				transform: 'translateY(-40px)' // Slight offset to balance the new text block below
			}}>
				<Img 
					src={staticFile('images/logo.png')} 
					style={{ 
						width: 450,
						transform: `scale(${logoScale})`,
						filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.15))',
						willChange: 'transform'
					}} 
				/>
				
				{/* Elegant Golden Accent Line */}
				<div style={{
					width: 300,
					height: 4,
					background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
					marginTop: 40,
					marginBottom: 40,
					transform: `scaleX(${lineScale})`,
					opacity: lineScale,
					willChange: 'transform, opacity'
				}} />

				{/* Cinematic Text Reveal */}
				<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
					<h2 style={{
						fontSize: 32,
						color: '#666',
						letterSpacing: 25, // Extremely wide letter spacing for elegant aesthetic
						textTransform: 'uppercase',
						margin: 0,
						fontWeight: 400,
						opacity: text1Opacity,
						transform: `translateY(${(1 - text1Y) * 30}px)`,
						willChange: 'transform, opacity'
					}}>
						Universitas
					</h2>
					<h1 style={{
						fontSize: 75,
						color: 'var(--text-dark)',
						letterSpacing: 8,
						textTransform: 'uppercase',
						margin: '15px 0 0 0',
						fontWeight: 900,
						opacity: text2Opacity,
						transform: `translateY(${(1 - text2Y) * 40}px)`,
						willChange: 'transform, opacity'
					}}>
						Bakrie <span style={{ color: 'var(--maroon)' }}>Press</span>
					</h1>
				</div>
			</div>
		</AbsoluteFill>
	);
};
