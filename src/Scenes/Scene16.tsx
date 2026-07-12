import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { Search, Tag, ShieldCheck } from 'lucide-react';

export const Scene16: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	// Smooth slide up without bounce (damping 20 or no scale to prevent jitter)
	const titleY = spring({ frame, fps, config: { damping: 20 } });
	const titleOpacity = spring({ frame, fps, durationInFrames: 20 });
	
	// Staggered card animations, using damping 20 to prevent jittering/overshoot
	const card1 = spring({ frame: frame - 15, fps, config: { damping: 20 } });
	const card2 = spring({ frame: frame - 25, fps, config: { damping: 20 } });
	const card3 = spring({ frame: frame - 35, fps, config: { damping: 20 } });

	const features = [
		{ title: "Proses", highlight: "Transparan", icon: <Search size={60} color="var(--orange)" strokeWidth={2} />, anim: card1 },
		{ title: "Biaya", highlight: "Terjangkau", icon: <Tag size={60} color="var(--orange)" strokeWidth={2} />, anim: card2 },
		{ title: "Mutu", highlight: "Terjaga", icon: <ShieldCheck size={60} color="var(--orange)" strokeWidth={2} />, anim: card3 }
	];

	return (
		<AbsoluteFill style={{ 
			background: 'radial-gradient(circle at top, #ffffff, #f4f4f4)',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden',
			padding: '0 50px'
		}}>
			<h1 style={{ 
				fontSize: 80, 
				color: 'var(--text-dark)',
				opacity: titleOpacity,
				transform: `translateY(${(1 - titleY) * 50}px)`,
				marginBottom: 60,
				textAlign: 'center',
				willChange: 'transform, opacity'
			}}>
				Mengapa <span style={{ color: 'var(--maroon)' }}>Memilih Kami?</span>
			</h1>

			<div style={{ display: 'flex', flexDirection: 'row', gap: 40, width: '100%', justifyContent: 'center' }}>
				{features.map((f, i) => (
					<div key={i} style={{
						backgroundColor: 'rgba(255, 255, 255, 0.7)',
						backdropFilter: 'blur(20px)',
						padding: '50px 40px',
						borderRadius: 30,
						boxShadow: '0 30px 60px rgba(0,0,0,0.05)',
						border: '1px solid rgba(255,255,255,1)',
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						width: 380,
						// Removed scale to completely prevent text rendering jitter
						transform: `translateY(${(1 - f.anim) * 100}px)`,
						opacity: f.anim,
						willChange: 'transform, opacity'
					}}>
						<div style={{ 
							backgroundColor: 'var(--white)',
							padding: 30,
							borderRadius: 25,
							boxShadow: '0 15px 30px rgba(255, 107, 0, 0.1)',
							marginBottom: 30
						}}>
							{f.icon}
						</div>
						
						{/* Made the number much clearer and thicker */}
						<h2 style={{ 
							fontSize: 40, 
							color: 'var(--maroon)', 
							margin: '0 0 15px 0',
							opacity: 0.6,
							fontWeight: 800
						}}>
							0{i + 1}
						</h2>
						
						<h1 style={{ 
							fontSize: 45, 
							color: 'var(--text-dark)',
							margin: 0,
							textAlign: 'center',
							lineHeight: 1.2
						}}>
							{f.title}<br/>
							<span style={{ color: 'var(--orange)' }}>{f.highlight}</span>
						</h1>
					</div>
				))}
			</div>
		</AbsoluteFill>
	);
};
