import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { Award, CheckCircle2 } from 'lucide-react';

export const Scene15: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const cardScale = spring({ frame: frame - 5, fps, config: { damping: 15 } });
	const iconScale = spring({ frame: frame - 15, fps, config: { damping: 14 } });

	// Smooth, ambient floating for background orbs (modern fluid background)
	const floatX = Math.sin(frame / 40) * 60;
	const floatY = Math.cos(frame / 50) * 60;

	return (
		<AbsoluteFill style={{ 
			backgroundColor: '#f4f4f4',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden'
		}}>
			{/* Modern Fluid / Ambient Background Orbs */}
			<div style={{
				position: 'absolute',
				top: '5%',
				left: '15%',
				width: 700,
				height: 700,
				background: 'var(--orange)',
				opacity: 0.12,
				filter: 'blur(120px)',
				borderRadius: '50%',
				transform: `translate(${floatX}px, ${floatY}px)`
			}} />
			
			<div style={{
				position: 'absolute',
				bottom: '5%',
				right: '15%',
				width: 800,
				height: 800,
				background: 'var(--maroon)',
				opacity: 0.08,
				filter: 'blur(150px)',
				borderRadius: '50%',
				transform: `translate(${-floatX}px, ${-floatY}px)`
			}} />

			{/* Modern Premium Glassmorphism Card */}
			<div style={{
				backgroundColor: 'rgba(255, 255, 255, 0.95)',
				backdropFilter: 'blur(40px)',
				padding: '80px 140px',
				borderRadius: 50,
				boxShadow: '0 40px 80px rgba(0,0,0,0.08), inset 0 0 0 2px rgba(255,255,255,1)',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				transform: `scale(${cardScale}) translateY(${(1 - cardScale) * 50}px)`,
				opacity: cardScale,
				zIndex: 10,
				willChange: 'transform, opacity'
			}}>
				
				{/* Sleek Squircle Icon Container */}
				<div style={{
					backgroundColor: 'var(--maroon)',
					width: 160,
					height: 160,
					borderRadius: 45,
					marginBottom: 40,
					boxShadow: '0 25px 50px rgba(124, 10, 2, 0.25)',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					transform: `scale(${iconScale})`,
					willChange: 'transform'
				}}>
					<Award size={85} color="var(--white)" strokeWidth={1.5} />
				</div>

				{/* Subtitle - Fixed Visibility Bug */}
				<div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 20 }}>
					<CheckCircle2 size={36} color="var(--orange)" strokeWidth={3} />
					<h2 style={{ 
						fontSize: 36, 
						color: '#555555', // Ganti var(--gray) yang terlalu pudar menjadi abu-abu gelap
						letterSpacing: 10,
						textTransform: 'uppercase',
						margin: 0,
						fontWeight: 800
					}}>
						Anggota Resmi
					</h2>
				</div>
				
				{/* Main Title */}
				<h1 style={{ 
					fontSize: 110, 
					color: 'var(--text-dark)',
					margin: 0,
					lineHeight: 1.1,
					fontWeight: 800,
					letterSpacing: -2
				}}>
					IKAPI <span style={{ color: 'var(--orange)', fontWeight: 300 }}>&</span> APPTI
				</h1>
			</div>
		</AbsoluteFill>
	);
};
