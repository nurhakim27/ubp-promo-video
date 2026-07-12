import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene3: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const opacity = spring({ frame, fps, durationInFrames: 20 });
	const y = spring({ frame, fps, config: { damping: 12 }, durationInFrames: 20 });

	return (
		<AbsoluteFill style={{ 
			backgroundColor: 'var(--orange)',
			justifyContent: 'center',
			alignItems: 'center',
			color: 'var(--white)',
			padding: 100,
			textAlign: 'center'
		}}>
			<h1 style={{ 
				fontSize: 100, 
				opacity,
				transform: `translateY(${(1 - y) * 50}px)`,
				lineHeight: 1.2,
				fontStyle: 'italic'
			}}>
				Mewujudkan<br/>Karya Cemerlang<br/>Untuk <span style={{ color: 'var(--dark-maroon)' }}>Bangsa.</span>
			</h1>
		</AbsoluteFill>
	);
};
