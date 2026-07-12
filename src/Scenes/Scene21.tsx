import { AbsoluteFill, Img, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { Phone, Mail, MapPin, Quote, Clock } from 'lucide-react';

const InstagramIcon = ({ size, color, strokeWidth }: { size: number, color: string, strokeWidth: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const YoutubeIcon = ({ size, color, strokeWidth }: { size: number, color: string, strokeWidth: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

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
							<InstagramIcon size={32} color="#E1306C" strokeWidth={2} />
						</div>
						<b style={{ fontSize: 26, color: 'var(--text-dark)', fontWeight: 700 }}>@press.ubakrie</b>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
						<div style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)', padding: 12, borderRadius: 15 }}>
							<YoutubeIcon size={32} color="#FF0000" strokeWidth={2} />
						</div>
						<b style={{ fontSize: 26, color: 'var(--text-dark)', fontWeight: 700 }}>Universitas Bakrie Press</b>
					</div>
				</div>

				{/* Address Box */}
				<div style={{ 
					flex: 1.3,
					backgroundColor: 'var(--maroon)',
					padding: '45px 50px',
					borderRadius: 30,
					boxShadow: '0 40px 80px rgba(124, 10, 2, 0.25)',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					transform: `translateY(${(1 - card2) * 100}px)`,
					opacity: card2,
					willChange: 'transform, opacity'
				}}>
					{/* Header Row: Title & Icon */}
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 }}>
						<h2 style={{ fontSize: 42, fontWeight: 800, margin: 0, color: 'var(--white)' }}>Alamat Kami</h2>
						<div style={{ 
							backgroundColor: 'rgba(255,255,255,0.1)', 
							padding: 18, 
							borderRadius: 22,
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center'
						}}>
							<MapPin size={45} color="var(--gold)" strokeWidth={1.5} />
						</div>
					</div>
					
					{/* Content Row: Hours, Divider & Address */}
					<div style={{ color: 'var(--white)', display: 'flex', flexDirection: 'column' }}>
						<div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 15 }}>
							<Clock size={24} color="var(--gold)" strokeWidth={2} />
							<span style={{ fontSize: 22, fontWeight: 600, letterSpacing: 0.5, opacity: 0.95 }}>Senin - Jumat (08:00 - 17:00)</span>
						</div>
						<div style={{ width: 60, height: 5, backgroundColor: 'var(--gold)', borderRadius: 3, marginBottom: 15 }} />
						<span style={{ fontSize: 26, lineHeight: 1.6, fontWeight: 300, opacity: 0.9 }}>
							Komplek Rasuna Epicentrum<br/>
							Jl. HR. Rasuna Said, Setiabudi,<br/>
							Kuningan, Jakarta 12920
						</span>
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
