import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene11: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const opacity = spring({ frame, fps, durationInFrames: 20 });
	const scale = spring({ frame, fps, config: { damping: 12 }, durationInFrames: 30 });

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
				fontSize: 90, 
				opacity,
				transform: `scale(${0.9 + (scale * 0.1)})`,
				lineHeight: 1.2
			}}>
				Bergabunglah dengan<br/>
				<span style={{ color: 'var(--dark-maroon)' }}>Ekosistem Penerbitan</span><br/>
				Berkualitas Tinggi.
			</h1>
		</AbsoluteFill>
	);
};
