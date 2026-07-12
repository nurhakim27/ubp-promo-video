import { AbsoluteFill, Img, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { Phone, Mail, MapPin, Quote, Instagram, Youtube } from 'lucide-react';

export const Scene21: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const logoY = spring({ frame, fps, config: { damping: 20 } });
	const visionOpacity = spring({ frame: frame - 15, fps, durationInFrames: 30 });
	
	const card1 = spring({ frame: frame - 30, fps, config: { damping: 16 } });
	const card2 = spring({ frame: frame - 40, fps, config: { damping: 16 } });

	return (
		<AbsoluteFill style={{ 
			background: 'radial-gradient(circle at center, #ffffff, #f7f7f7)',
			color: 'var(--text-dark)',
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'space-between',
			padding: '80px 100px',
			overflow: 'hidden'
		}}>
			{/* Decorative glowing orb */}
			<div style={{
				position: 'absolute',
				bottom: -200,
				left: '50%',
				transform: 'translateX(-50%)',
				width: 1000,
				height: 500,
				background: 'radial-gradient(ellipse, rgba(255, 107, 0, 0.1) 0%, rgba(255,255,255,0) 70%)',
				borderRadius: '50%'
			}} />

			<div style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				transform: `translateY(${(1 - logoY) * -50}px)`,
				opacity: logoY,
				willChange: 'transform, opacity'
			}}>
				<Img 
					src={staticFile('images/logo.png')} 
					style={{ width: 300, marginBottom: 50 }} 
				/>

				<div style={{ position: 'relative', maxWidth: 1200 }}>
					<div style={{
						position: 'absolute',
						top: -40,
						left: -60,
						opacity: 0.05,
						color: 'var(--maroon)'
					}}>
						<Quote size={120} />
					</div>
					<h1 style={{ 
						fontSize: 55, 
						textAlign: 'center',
						fontStyle: 'italic',
						fontWeight: 500,
						color: 'var(--maroon)',
						opacity: visionOpacity,
						lineHeight: 1.4,
						textShadow: '0 10px 30px rgba(124, 10, 2, 0.1)'
					}}>
						Menjadi penerbit unggul, terpercaya dan berkontribusi dalam upaya mencerdaskan kehidupan bangsa.
					</h1>
				</div>
			</div>

			{/* Bento Box Contact Layout */}
			<div style={{ 
				display: 'flex', 
				gap: 30,
				width: '100%',
				maxWidth: 1400,
				marginTop: 60,
				zIndex: 10
			}}>
				{/* Contact Box (Phone, Email, Socials) */}
				<div style={{ 
					flex: 1,
					display: 'flex', 
					flexDirection: 'column', 
					justifyContent: 'center',
					gap: 20,
					backgroundColor: 'var(--white)',
					padding: '35px 40px',
					borderRadius: 30,
					boxShadow: '0 30px 60px rgba(0,0,0,0.06)',
					border: '1px solid rgba(0,0,0,0.05)',
					transform: `translateY(${(1 - card1) * 100}px)`,
					opacity: card1,
					willChange: 'transform, opacity'
				}}>
					<div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
						<div style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)', padding: 12, borderRadius: 15 }}>
							<Phone size={32} color="var(--orange)" strokeWidth={2} /> 
						</div>
						<b style={{ fontSize: 26, color: 'var(--text-dark)', fontWeight: 700 }}>0812-9271-5494</b>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
						<div style={{ backgroundColor: 'rgba(124, 10, 2, 0.1)', padding: 12, borderRadius: 15 }}>
							<Mail size={32} color="var(--maroon)" strokeWidth={2} />
						</div>
						<b style={{ fontSize: 26, color: 'var(--text-dark)', fontWeight: 700 }}>ubakriepress@bakrie.ac.id</b>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
						<div style={{ backgroundColor: 'rgba(225, 48, 108, 0.1)', padding: 12, borderRadius: 15 }}>
							<Instagram size={32} color="#E1306C" strokeWidth={2} />
						</div>
						<b style={{ fontSize: 26, color: 'var(--text-dark)', fontWeight: 700 }}>@press.ubakrie</b>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
						<div style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)', padding: 12, borderRadius: 15 }}>
							<Youtube size={32} color="#FF0000" strokeWidth={2} />
						</div>
						<b style={{ fontSize: 26, color: 'var(--text-dark)', fontWeight: 700 }}>Universitas Bakrie Press</b>
					</div>
				</div>

				{/* Address Box */}
				<div style={{ 
					flex: 1.3,
					backgroundColor: 'var(--maroon)',
					padding: '40px 50px',
					borderRadius: 30,
					boxShadow: '0 40px 80px rgba(124, 10, 2, 0.25)',
					display: 'flex',
					alignItems: 'center',
					gap: 40,
					transform: `translateY(${(1 - card2) * 100}px)`,
					opacity: card2,
					willChange: 'transform, opacity'
				}}>
					<div style={{ 
						backgroundColor: 'rgba(255,255,255,0.1)', 
						padding: 30, 
						borderRadius: 25,
						minWidth: 90,
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center'
					}}>
						<MapPin size={55} color="var(--gold)" strokeWidth={1.5} />
					</div>
					<div style={{ fontSize: 28, color: 'var(--white)', lineHeight: 1.5, fontWeight: 300 }}>
						<b style={{ color: 'var(--gold)', display: 'block', fontSize: 32, marginBottom: 8, fontWeight: 700 }}>Kantor Pusat</b>
						Komplek Rasuna Epicentrum Jl. HR. Rasuna Said, Setiabudi, Kuningan, Jakarta 12920
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
