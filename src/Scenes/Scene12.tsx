import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { Star, Quote } from 'lucide-react';

export const Scene12: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const cardY = spring({ frame, fps, config: { damping: 14 } });
	const textOpacity = spring({ frame: frame - 15, fps, durationInFrames: 20 });
	
	const starSprings = [
		spring({ frame: frame - 10, fps, config: { damping: 12 } }),
		spring({ frame: frame - 15, fps, config: { damping: 12 } }),
		spring({ frame: frame - 20, fps, config: { damping: 12 } }),
		spring({ frame: frame - 25, fps, config: { damping: 12 } }),
		spring({ frame: frame - 30, fps, config: { damping: 12 } })
	];

	return (
		<AbsoluteFill style={{ 
			background: 'radial-gradient(circle at center, #ffffff, #f0f0f0)',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden'
		}}>
			<div style={{
				position: 'absolute',
				top: -50,
				left: -50,
				opacity: 0.03,
				transform: `scale(${1 + cardY * 0.1})`
			}}>
				<Quote size={800} color="var(--orange)" />
			</div>

			<div style={{
				backgroundColor: 'rgba(255, 255, 255, 0.9)',
				padding: '60px 100px',
				borderRadius: 30,
				boxShadow: '0 40px 80px rgba(0,0,0,0.1)',
				border: '1px solid rgba(255, 215, 0, 0.5)',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				transform: `translateY(${(1 - cardY) * 100}px)`,
				backdropFilter: 'blur(20px)'
			}}>
				<div style={{ display: 'flex', gap: 20, marginBottom: 40 }}>
					{starSprings.map((s, i) => (
						<div key={i} style={{ 
							transform: `scale(${s})`, 
							filter: 'drop-shadow(0 10px 15px rgba(255, 215, 0, 0.4))'
						}}>
							<Star size={100} fill="var(--gold)" color="var(--gold)" strokeWidth={1} />
						</div>
					))}
				</div>
				
				<h1 style={{ 
					fontSize: 60, 
					opacity: textOpacity,
					margin: 0,
					color: 'var(--text-dark)',
					textAlign: 'center'
				}}>
					Bintang 5 dari<br/>
					<span style={{ color: 'var(--maroon)', fontSize: 75 }}>Penulis & Akademisi</span><br/>
					terpercaya.
				</h1>
			</div>
		</AbsoluteFill>
	);
};
