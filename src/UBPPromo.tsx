import { AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { Scene1 } from './Scenes/Scene1';
import { Scene2 } from './Scenes/Scene2';
import { Scene3 } from './Scenes/Scene3';
import { Scene4 } from './Scenes/Scene4';
import { Scene5 } from './Scenes/Scene5';
import { Scene6 } from './Scenes/Scene6';
import { Scene7 } from './Scenes/Scene7';
import { Scene8 } from './Scenes/Scene8';
import { Scene9 } from './Scenes/Scene9';
import { Scene10 } from './Scenes/Scene10';
import { Scene11 } from './Scenes/Scene11';
import { Scene12 } from './Scenes/Scene12';
import { Scene13 } from './Scenes/Scene13';
import { Scene14 } from './Scenes/Scene14';
import { Scene15 } from './Scenes/Scene15';
import { Scene16 } from './Scenes/Scene16';
import { Scene20 } from './Scenes/Scene20';
import { Scene21 } from './Scenes/Scene21';

export const UBPPromo: React.FC = () => {
	const frame = useCurrentFrame();
	
	// Total durasi video = frame 1575 + durasi 150 = 1725 frame (57.5 detik di 30fps).
	// Kita buat Audio Fade-Out yang dramatis selama 5 detik terakhir (150 frame).
	// Dari frame 1575 hingga 1725, volume akan perlahan turun dari 0.3 ke 0.
	const audioVolume = interpolate(frame, [1575, 1725], [0.3, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{ backgroundColor: '#ffffff' }}>
			{/* Audio dengan dynamic volume fade-out */}
			<Audio src={staticFile("upbeat_hakim.mp3")} volume={audioVolume} />

			{/* Semua durasi scene telah dikalibrasi ke kelipatan 15 (setara 0.5 detik di 30fps).
				 Ini adalah standar hitungan musik 120 BPM sehingga potongan (cut) akan otomatis terasa pas dengan ketukan (beat) musiknya. */}
			<Sequence from={0} durationInFrames={90}><Scene1 /></Sequence>       {/* 3.0 detik */}
			<Sequence from={90} durationInFrames={75}><Scene2 /></Sequence>      {/* 2.5 detik */}
			<Sequence from={165} durationInFrames={75}><Scene3 /></Sequence>     {/* 2.5 detik */}
			<Sequence from={240} durationInFrames={90}><Scene4 /></Sequence>     {/* 3.0 detik */}
			<Sequence from={330} durationInFrames={60}><Scene5 /></Sequence>     {/* 2.0 detik */}
			<Sequence from={390} durationInFrames={60}><Scene6 /></Sequence>     {/* 2.0 detik */}
			<Sequence from={450} durationInFrames={60}><Scene7 /></Sequence>     {/* 2.0 detik */}
			<Sequence from={510} durationInFrames={90}><Scene8 /></Sequence>     {/* 3.0 detik */}
			<Sequence from={600} durationInFrames={75}><Scene9 /></Sequence>     {/* 2.5 detik */}
			<Sequence from={675} durationInFrames={120}><Scene10 /></Sequence>   {/* 4.0 detik */}
			<Sequence from={795} durationInFrames={90}><Scene11 /></Sequence>    {/* 3.0 detik */}
			<Sequence from={885} durationInFrames={90}><Scene12 /></Sequence>    {/* 3.0 detik */}
			<Sequence from={975} durationInFrames={75}><Scene13 /></Sequence>    {/* 2.5 detik */}
			<Sequence from={1050} durationInFrames={75}><Scene14 /></Sequence>   {/* 2.5 detik */}
			<Sequence from={1125} durationInFrames={90}><Scene15 /></Sequence>   {/* 3.0 detik */}
			<Sequence from={1215} durationInFrames={240}><Scene16 /></Sequence>  {/* 8.0 detik */}
			<Sequence from={1455} durationInFrames={120}><Scene20 /></Sequence>  {/* 4.0 detik */}
			<Sequence from={1575} durationInFrames={150}><Scene21 /></Sequence>  {/* 5.0 detik */}
		</AbsoluteFill>
	);
};
