import {Composition} from 'remotion';
import { UBPPromo } from './UBPPromo';
import './index.css';

export const RemotionRoot: React.FC = () => {
	// Total duration: 1725 frames (approx 57.5 seconds)
	return (
		<>
			<Composition
				id="UBPPromo"
				component={UBPPromo}
				durationInFrames={1725} 
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
