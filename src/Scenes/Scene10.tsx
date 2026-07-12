import { AbsoluteFill, Img, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene10: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Floating Zero-Gravity aesthetic data
	// Each book has unique positioning, scale, blur (for depth of field), and drifting speed
	const books = [
		{ file: 'buku1.png', x: -400, y: -100, scale: 0.6, blur: 4, speed: 25, delay: 0 }, // Background Left
		{ file: 'buku2.png', x: -200, y: 50, scale: 0.9, blur: 0, speed: 35, delay: 5 }, // Mid Left
		{ file: 'buku3.png', x: 0, y: -50, scale: 1.1, blur: 0, speed: 45, delay: 10 }, // Center Focus
		{ file: 'buku4.png', x: 250, y: 80, scale: 0.85, blur: 1, speed: 30, delay: 15 }, // Mid Right
		{ file: 'buku5.png', x: 450, y: -80, scale: 0.7, blur: 3, speed: 20, delay: 20 }, // Background Right
		{ file: 'buku6.jpg', x: -450, y: 150, scale: 1.4, blur: 6, speed: 15, delay: 25 } // Foreground Left (Very blurry, large)
	];

	const textOpacity = spring({ frame: frame - 20, fps, durationInFrames: 20 });
	const textY = spring({ frame: frame - 20, fps, config: { damping: 14 } });

	return (
		<AbsoluteFill style={{ 
			// Cinematic dark gradient background for premium contrast
			background: 'radial-gradient(circle at center, #2a0800, #0a0200)',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden'
		}}>
			{/* Dramatic glowing orb in the center */}
			<div style={{
				position: 'absolute',
				width: 800,
				height: 800,
				background: 'radial-gradient(circle, rgba(255, 107, 0, 0.15) 0%, rgba(0,0,0,0) 70%)',
				borderRadius: '50%',
				top: '50%',
				left: '50%',
				transform: 'translate(-50%, -50%)',
				zIndex: 0
			}} />

			{/* Zero Gravity Books Container */}
			<div style={{ 
				position: 'relative', 
				width: '100%', 
				height: '100%',
				zIndex: 10
			}}>
				{books.map((b, i) => {
					// Spring for entrance
					const enterAnim = spring({ frame: frame - b.delay, fps, config: { damping: 14 } });
					
					// Math.sin for zero-gravity floating effect
					const floatY = Math.sin(frame / b.speed) * 30;
					const floatX = Math.cos(frame / (b.speed * 1.2)) * 20;
					const rotate = Math.sin(frame / (b.speed * 1.5)) * 10;

					return (
						<Img 
							key={i}
							src={staticFile(`images/${b.file}`)} 
							style={{ 
								position: 'absolute',
								top: '50%',
								left: '50%',
								height: 500, 
								borderRadius: 15, 
								boxShadow: `0 30px 60px rgba(0,0,0,${0.3 + (b.scale * 0.2)})`,
								border: '1px solid rgba(255,255,255,0.1)',
								// Combine entrance transform with continuous floating transform
								transform: `
									translate(-50%, -50%)
									translate(
										${b.x + (floatX * enterAnim)}px, 
										${b.y + (floatY * enterAnim) + ((1 - enterAnim) * 300)}px
									) 
									scale(${b.scale * enterAnim})
									rotate(${rotate}deg)
								`,
								opacity: enterAnim,
								filter: `blur(${b.blur}px)`,
								zIndex: Math.floor(b.scale * 10), // Larger = closer = higher zIndex
								willChange: 'transform'
							}} 
						/>
					);
				})}
			</div>

			{/* Cinematic Typography replacing the old badge */}
			<div style={{ 
				position: 'absolute',
				bottom: 80,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				zIndex: 20
			}}>
				<h1 style={{ 
					fontSize: 70, 
					color: 'var(--white)',
					margin: 0,
					fontWeight: 800,
					opacity: textOpacity,
					transform: `translateY(${(1 - textY) * 50}px)`,
					textShadow: '0 10px 30px rgba(0,0,0,0.8)',
					letterSpacing: 2
				}}>
					...Dan masih banyak <span style={{ color: 'var(--orange)' }}>lagi!</span>
				</h1>
				<div style={{
					width: 150,
					height: 6,
					background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
					marginTop: 20,
					opacity: textOpacity,
					transform: `scaleX(${textY})`
				}}/>
			</div>
		</AbsoluteFill>
	);
};
