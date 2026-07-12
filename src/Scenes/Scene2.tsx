import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene2: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const opacity = spring({ frame, fps, durationInFrames: 20 });
	const y = spring({ frame, fps, config: { damping: 12 }, durationInFrames: 20 });

	return (
		<AbsoluteFill style={{ 
			backgroundColor: 'var(--maroon)',
			justifyContent: 'center',
			alignItems: 'center',
			color: 'var(--white)',
			padding: 100,
			textAlign: 'center'
		}}>
			<h1 style={{ 
				fontSize: 90, 
				opacity,
				transform: `translateY(${(1 - y) * 50}px)`,
				lineHeight: 1.2
			}}>
				Penerbit Perguruan Tinggi <span style={{ color: 'var(--gold)' }}>Terpercaya</span>
			</h1>
		</AbsoluteFill>
	);
};
