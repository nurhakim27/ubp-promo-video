import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { BookCopy, Layers } from 'lucide-react';

export const Scene9: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const bgScale = spring({ frame, fps, durationInFrames: 60 });
	const titleY = spring({ frame: frame - 5, fps, config: { damping: 14 } });
	const textOpacity = spring({ frame: frame - 15, fps, durationInFrames: 20 });
	const badgeScale = spring({ frame: frame - 25, fps, config: { damping: 12 } });

	// Generate some abstract cards for the background to represent "Hundreds of Works"
	const cards = Array.from({ length: 12 }).map((_, i) => {
		const anim = spring({ frame: frame - (i * 2), fps, config: { damping: 15 } });
		return { anim, index: i };
	});

	return (
		<AbsoluteFill style={{ 
			// Brand Color Background: Rich Maroon Gradient
			background: 'radial-gradient(circle at center, #7a0a02 0%, #3a0000 100%)',
			justifyContent: 'center',
			alignItems: 'center',
			color: 'var(--white)',
			overflow: 'hidden'
		}}>
			{/* Aesthetic Orange Glow */}
			<div style={{
				position: 'absolute',
				top: '50%',
				left: '50%',
				width: 800,
				height: 800,
				background: 'radial-gradient(circle, rgba(255, 107, 0, 0.15) 0%, rgba(0,0,0,0) 70%)',
				transform: `translate(-50%, -50%) scale(${bgScale})`,
				borderRadius: '50%'
			}} />

			{/* Floating Background Cards (representing the hundreds of books) */}
			<div style={{
				position: 'absolute',
				width: '120%',
				height: '120%',
				display: 'flex',
				flexWrap: 'wrap',
				justifyContent: 'center',
				alignItems: 'center',
				gap: 40,
				opacity: 0.15, // Subtle background texture
				transform: 'rotate(-10deg) scale(1.2)'
			}}>
				{cards.map((c) => (
					<div key={c.index} style={{
						width: 150,
						height: 220,
						backgroundColor: 'var(--gold)', // Changed to gold to match brand
						borderRadius: 15,
						transform: `translateY(${(1 - c.anim) * 100}px) scale(${c.anim})`,
						opacity: c.anim
					}} />
				))}
			</div>

			{/* Massive Outline Text Watermark */}
			<h1 style={{
				position: 'absolute',
				fontSize: 280,
				fontWeight: 900,
				color: 'transparent',
				WebkitTextStroke: '2px rgba(255, 255, 255, 0.08)',
				margin: 0,
				top: '50%',
				left: '50%',
				transform: 'translate(-50%, -50%)',
				letterSpacing: 20,
				zIndex: 5,
				whiteSpace: 'nowrap'
			}}>
				RATUSAN
			</h1>

			{/* Main Foreground Content */}
			<div style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				zIndex: 10
			}}>
				<h3 style={{
					fontSize: 35,
					color: 'var(--gold)',
					letterSpacing: 15,
					textTransform: 'uppercase',
					margin: '0 0 20px 0',
					opacity: textOpacity,
					transform: `translateY(${(1 - textOpacity) * 20}px)`,
					fontWeight: 600
				}}>
					Lebih Dari
				</h3>

				<div style={{
					display: 'flex',
					flexDirection: 'row',
					alignItems: 'center',
					gap: 30,
					transform: `translateY(${(1 - titleY) * 50}px)`,
					willChange: 'transform'
				}}>
					<h1 style={{ 
						fontSize: 120, 
						color: 'var(--white)',
						margin: 0,
						fontWeight: 800,
						textShadow: '0 20px 40px rgba(0,0,0,0.5)'
					}}>
						Ratusan
					</h1>
					
					{/* Glowing Badge for "Karya Terbit" */}
					<div style={{
						backgroundColor: 'var(--orange)',
						backdropFilter: 'blur(20px)',
						border: '2px solid rgba(255, 255, 255, 0.3)',
						padding: '20px 40px',
						borderRadius: 100,
						display: 'flex',
						alignItems: 'center',
						gap: 20,
						transform: `scale(${badgeScale})`,
						boxShadow: '0 20px 50px rgba(255, 107, 0, 0.4)'
					}}>
						<Layers size={50} color="var(--white)" />
						<h1 style={{ 
							fontSize: 70, 
							color: 'var(--white)',
							margin: 0,
							fontWeight: 800,
							letterSpacing: -1
						}}>
							Karya Terbit
						</h1>
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
