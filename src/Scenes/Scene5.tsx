import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { GraduationCap } from 'lucide-react';

export const Scene5: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const cardOpacity = spring({ frame, fps, durationInFrames: 20 });
	const cardY = spring({ frame, fps, config: { damping: 14 } });
	const bgIconScale = spring({ frame: frame - 10, fps, config: { damping: 20 }, durationInFrames: 60 });

	return (
		<AbsoluteFill style={{ 
			background: 'radial-gradient(circle at top left, #ffffff, #f0f0f0)',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden'
		}}>
			{/* Giant background watermark icon */}
			<div style={{
				position: 'absolute',
				right: -100,
				bottom: -100,
				transform: `scale(${1 + bgIconScale * 0.5}) rotate(-15deg)`,
				opacity: 0.03,
				color: 'var(--maroon)'
			}}>
				<GraduationCap size={800} strokeWidth={1} />
			</div>

			{/* Glassmorphism Card */}
			<div style={{
				backgroundColor: 'rgba(255, 255, 255, 0.8)',
				backdropFilter: 'blur(20px)',
				padding: '60px 100px',
				borderRadius: 30,
				boxShadow: '0 30px 60px rgba(0,0,0,0.08)',
				border: '1px solid rgba(255,255,255,1)',
				display: 'flex',
				flexDirection: 'row',
				alignItems: 'center',
				gap: 50,
				transform: `translateY(${(1 - cardY) * 100}px)`,
				opacity: cardOpacity
			}}>
				<div style={{ 
					backgroundColor: 'var(--maroon)',
					padding: 30,
					borderRadius: 25,
					boxShadow: '0 15px 30px rgba(124, 10, 2, 0.2)'
				}}>
					<GraduationCap size={100} color="white" strokeWidth={1.5} />
				</div>
				
				<h1 style={{ 
					fontSize: 75, 
					color: 'var(--text-dark)',
					margin: 0,
					lineHeight: 1.2
				}}>
					Menerbitkan Buku<br/>
					<span style={{ color: 'var(--maroon)', fontSize: 90 }}>Akademik</span>
				</h1>
			</div>
		</AbsoluteFill>
	);
};
