import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { Feather } from 'lucide-react';

export const Scene7: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const bgOpacity = spring({ frame, fps, durationInFrames: 20 });
	const iconScale = spring({ frame: frame - 5, fps, config: { damping: 12 } });
	const textY = spring({ frame: frame - 15, fps, config: { damping: 14 } });

	// Decorative floating circles
	const circle1 = spring({ frame, fps, config: { damping: 10 } });
	const circle2 = spring({ frame: frame - 5, fps, config: { damping: 10 } });

	return (
		<AbsoluteFill style={{ 
			backgroundColor: 'var(--dark-maroon)',
			justifyContent: 'center',
			alignItems: 'center',
			color: 'var(--white)',
			overflow: 'hidden',
			opacity: bgOpacity
		}}>
			{/* Decorative elements */}
			<div style={{
				position: 'absolute',
				width: 400,
				height: 400,
				borderRadius: '50%',
				border: '2px solid rgba(255, 215, 0, 0.2)', // Gold with low opacity
				transform: `scale(${circle1 * 1.5})`,
				top: -100,
				left: -100
			}} />
			<div style={{
				position: 'absolute',
				width: 600,
				height: 600,
				borderRadius: '50%',
				border: '1px solid rgba(255, 107, 0, 0.3)', // Orange with low opacity
				transform: `scale(${circle2 * 1.5})`,
				bottom: -200,
				right: -200
			}} />

			<div style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				zIndex: 10
			}}>
				<div style={{ 
					transform: `scale(${iconScale})`, 
					color: 'var(--gold)', 
					marginBottom: 30,
					filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))'
				}}>
					<Feather size={160} strokeWidth={1} />
				</div>
				<h1 style={{ 
					fontSize: 100, 
					margin: 0,
					transform: `translateY(${(1 - textY) * 50}px)`,
					opacity: textY,
					textShadow: '0 10px 30px rgba(0,0,0,0.5)'
				}}>
					...dan <span style={{ color: 'var(--orange)', fontStyle: 'italic' }}>Fiksi.</span>
				</h1>
			</div>
		</AbsoluteFill>
	);
};
