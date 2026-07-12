import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene14: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const bgScale = spring({ frame, fps, durationInFrames: 60 });
	const textY = spring({ frame: frame - 10, fps, config: { damping: 14 } });
	const glowOpacity = spring({ frame: frame - 20, fps, durationInFrames: 30 });

	return (
		<AbsoluteFill style={{ 
			backgroundColor: 'var(--dark-maroon)',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden'
		}}>
			<div style={{
				position: 'absolute',
				width: 800,
				height: 800,
				borderRadius: '50%',
				background: 'radial-gradient(circle, rgba(255, 107, 0, 0.15) 0%, rgba(0,0,0,0) 70%)',
				transform: `scale(${bgScale})`,
				opacity: glowOpacity
			}} />

			<div style={{
				zIndex: 10,
				textAlign: 'center',
				transform: `translateY(${(1 - textY) * 50}px)`,
				opacity: textY
			}}>
				<h2 style={{ 
					fontSize: 65, 
					color: 'var(--gray)',
					margin: '0 0 20px 0',
					fontWeight: 400
				}}>
					Komitmen nyata untuk kemajuan
				</h2>
				<h1 style={{ 
					fontSize: 160, 
					color: 'var(--gold)',
					margin: 0,
					lineHeight: 1,
					textShadow: '0 10px 40px rgba(255, 215, 0, 0.3)',
					textTransform: 'uppercase',
					letterSpacing: 10
				}}>
					Literasi
				</h1>
			</div>
		</AbsoluteFill>
	);
};
