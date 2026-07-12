import { AbsoluteFill, Img, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene4: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const imageScale = spring({ frame: frame - 5, fps, config: { damping: 14 } });
	const opacity = spring({ frame: frame - 15, fps, durationInFrames: 20 });
	const textY = spring({ frame: frame - 15, fps, config: { damping: 12 } });

	return (
		<AbsoluteFill style={{ 
			backgroundColor: 'var(--white)',
			flexDirection: 'row',
			alignItems: 'center',
			padding: '0 100px',
			gap: 80
		}}>
			<div style={{ 
				flex: 1, 
				display: 'flex', 
				justifyContent: 'flex-end',
				transform: `scale(${imageScale})`,
				opacity: imageScale
			}}>
				<Img 
					src={staticFile('images/jembatan_ilmu.png')} 
					style={{ 
						width: '100%',
						maxWidth: 600,
						borderRadius: 30,
						boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
						border: '4px solid var(--gray)',
						objectFit: 'cover'
					}} 
				/>
			</div>
			
			<div style={{ flex: 1.2 }}>
				<h1 style={{ 
					fontSize: 90, 
					opacity,
					transform: `translateY(${(1 - textY) * 50}px)`,
					lineHeight: 1.1,
					margin: 0,
					color: 'var(--text-dark)'
				}}>
					Hadir Sebagai<br/>
					<span style={{ color: 'var(--orange)' }}>Jembatan</span><br/>
					<span style={{ color: 'var(--maroon)' }}>Ilmu Pengetahuan</span>
				</h1>
				<div style={{ 
					width: 150, 
					height: 8, 
					backgroundColor: 'var(--gold)', 
					marginTop: 30,
					borderRadius: 4,
					opacity,
					transform: `scaleX(${textY})`,
					transformOrigin: 'left'
				}} />
			</div>
		</AbsoluteFill>
	);
};
