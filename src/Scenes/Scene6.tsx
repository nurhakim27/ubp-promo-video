import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { BookOpen } from 'lucide-react';

export const Scene6: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const slideX = spring({ frame, fps, config: { damping: 14 } });
	const textOpacity = spring({ frame: frame - 10, fps, durationInFrames: 20 });
	const lineScale = spring({ frame: frame - 15, fps, config: { damping: 12 } });

	return (
		<AbsoluteFill style={{ 
			backgroundColor: 'var(--white)',
			flexDirection: 'row',
			overflow: 'hidden'
		}}>
			{/* Left side (Orange panel) */}
			<div style={{
				flex: 1,
				backgroundColor: 'var(--orange)',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				transform: `translateX(${(1 - slideX) * -100}%)`
			}}>
				<BookOpen size={180} color="white" strokeWidth={1.2} />
			</div>

			{/* Right side (Text panel) */}
			<div style={{
				flex: 1.5,
				display: 'flex',
				flexDirection: 'row',
				alignItems: 'center',
				paddingLeft: 80,
				transform: `translateX(${(1 - slideX) * 100}%)`
			}}>
				<div style={{
					width: 8,
					height: 150,
					backgroundColor: 'var(--gold)',
					marginRight: 40,
					borderRadius: 4,
					transform: `scaleY(${lineScale})`,
					transformOrigin: 'center'
				}} />
				
				<h1 style={{ 
					fontSize: 100, 
					color: 'var(--text-dark)',
					margin: 0,
					opacity: textOpacity
				}}>
					... <span style={{ color: 'var(--orange)' }}>Referensi</span> ...
				</h1>
			</div>
		</AbsoluteFill>
	);
};
