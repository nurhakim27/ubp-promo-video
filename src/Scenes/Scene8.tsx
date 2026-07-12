import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { FileText, Search, CheckCircle2, BookOpen } from 'lucide-react';

export const Scene8: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const bgOpacity = spring({ frame, fps, durationInFrames: 20 });
	const textY = spring({ frame: frame - 5, fps, config: { damping: 14 } });
	const textOpacity = spring({ frame: frame - 5, fps, durationInFrames: 20 });

	// Pipeline animations
	const lineProgress = spring({ frame: frame - 15, fps, config: { damping: 20 }, durationInFrames: 40 });
	const node1 = spring({ frame: frame - 15, fps, config: { damping: 14 } });
	const node2 = spring({ frame: frame - 25, fps, config: { damping: 14 } });
	const node3 = spring({ frame: frame - 35, fps, config: { damping: 14 } });
	const node4 = spring({ frame: frame - 45, fps, config: { damping: 14 } });

	const nodes = [
		{ title: 'Penerimaan Naskah', icon: <FileText size={35} color="var(--white)" />, anim: node1 },
		{ title: 'Proses Review', icon: <Search size={35} color="var(--white)" />, anim: node2 },
		{ title: 'Penyuntingan', icon: <CheckCircle2 size={35} color="var(--white)" />, anim: node3 },
		{ title: 'Penerbitan Buku', icon: <BookOpen size={35} color="var(--white)" />, anim: node4 },
	];

	return (
		<AbsoluteFill style={{ 
			backgroundColor: '#fafafa',
			display: 'flex',
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'center',
			padding: '0 100px',
			overflow: 'hidden',
			opacity: bgOpacity
		}}>
			{/* Soft Ambient Background */}
			<div style={{
				position: 'absolute',
				right: -200,
				top: -100,
				width: 800,
				height: 800,
				background: 'radial-gradient(circle, rgba(124, 10, 2, 0.05) 0%, rgba(255,255,255,0) 70%)',
				borderRadius: '50%'
			}} />
			
			<div style={{
				position: 'absolute',
				left: -200,
				bottom: -200,
				width: 800,
				height: 800,
				background: 'radial-gradient(circle, rgba(255, 107, 0, 0.08) 0%, rgba(255,255,255,0) 70%)',
				borderRadius: '50%'
			}} />

			{/* Left Side: Massive Typography */}
			<div style={{ flex: 1, zIndex: 10, paddingRight: 50 }}>
				<div style={{ 
					width: 80, height: 6, backgroundColor: 'var(--maroon)', marginBottom: 30, borderRadius: 3,
					transform: `scaleX(${textOpacity})`, transformOrigin: 'left'
				}} />
				<h1 style={{ 
					fontSize: 90, 
					color: 'var(--text-dark)',
					margin: 0,
					lineHeight: 1.1,
					opacity: textOpacity,
					transform: `translateY(${(1 - textY) * 50}px)`,
					willChange: 'transform, opacity'
				}}>
					Proses<br/>
					<span style={{ color: 'var(--maroon)' }}>Terstruktur</span> &<br/>
					<span style={{ color: 'var(--orange)' }}>Transparan.</span>
				</h1>
				<p style={{
					fontSize: 26,
					color: 'var(--gray)',
					marginTop: 30,
					opacity: textOpacity,
					lineHeight: 1.6,
					maxWidth: 450
				}}>
					Setiap tahapan penerbitan Anda dapat dilacak dengan jelas dan dijamin kualitasnya.
				</p>
			</div>

			{/* Right Side: Animated Vertical Pipeline */}
			<div style={{ flex: 1, display: 'flex', justifyContent: 'center', zIndex: 10 }}>
				<div style={{ position: 'relative', height: 500, width: '100%', maxWidth: 450 }}>
					
					{/* Vertical Line Background */}
					<div style={{
						position: 'absolute',
						left: 45,
						top: 0,
						width: 4,
						height: '100%',
						backgroundColor: 'rgba(0,0,0,0.05)',
						borderRadius: 2
					}} />
					
					{/* Animated Progress Line */}
					<div style={{
						position: 'absolute',
						left: 45,
						top: 0,
						width: 4,
						height: '100%',
						background: 'linear-gradient(to bottom, var(--maroon), var(--orange))',
						borderRadius: 2,
						transform: `scaleY(${lineProgress})`,
						transformOrigin: 'top'
					}} />

					{/* Pipeline Nodes */}
					<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
						{nodes.map((node, i) => (
							<div key={i} style={{
								display: 'flex',
								alignItems: 'center',
								gap: 30,
								transform: `translateY(${(1 - node.anim) * 50}px)`,
								opacity: node.anim,
								willChange: 'transform, opacity'
							}}>
								{/* Node Icon Container */}
								<div style={{
									width: 90,
									height: 90,
									backgroundColor: i % 2 === 0 ? 'var(--maroon)' : 'var(--orange)',
									borderRadius: 25,
									display: 'flex',
									justifyContent: 'center',
									alignItems: 'center',
									boxShadow: '0 15px 30px rgba(0,0,0,0.15)',
									zIndex: 2,
									border: '4px solid var(--white)'
								}}>
									{node.icon}
								</div>
								
								{/* Node Text Glassmorphism Card */}
								<div style={{
									backgroundColor: 'rgba(255, 255, 255, 0.9)',
									backdropFilter: 'blur(20px)',
									padding: '20px 30px',
									borderRadius: 20,
									boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
									border: '1px solid rgba(0,0,0,0.03)',
									flex: 1
								}}>
									<h2 style={{ fontSize: 28, margin: 0, color: 'var(--text-dark)' }}>{node.title}</h2>
									<h3 style={{ fontSize: 18, margin: '5px 0 0 0', color: 'var(--gray)', fontWeight: 400 }}>Tahap {i + 1}</h3>
								</div>
							</div>
						))}
					</div>

				</div>
			</div>
		</AbsoluteFill>
	);
};
