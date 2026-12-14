
import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Sequence,
} from 'remotion';

const BLUE = '#0A47E8';
const GREEN = '#9BE11A';
const NAVY = '#061526';
const WHITE = '#FFFFFF';

const scenes = [
  {start: 0, end: 120, title: 'لما بتخس 10 كيلو دهون...', sub: 'الدهون دي بتروح فين؟', en: 'WHERE DOES BODY FAT GO?'},
  {start: 120, end: 300, title: 'المفاجأة!', sub: 'معظم الدهون بتخرج من جسمك مع التنفس', en: 'MOST OF IT LEAVES THROUGH YOUR LUNGS!'},
  {start: 300, end: 600, title: '8.4 كيلو', sub: 'بتتحول لثاني أكسيد الكربون CO₂', en: '8.4 KG → CO₂'},
  {start: 600, end: 780, title: '1.6 كيلو', sub: 'بتتحول لمياه H₂O', en: '1.6 KG → H₂O'},
  {start: 780, end: 900, title: 'إنت مش بتعرق الدهون!', sub: 'إنت بتتنفس معظمها!', en: 'YOU BREATHE MOST OF IT OUT.'},
];

const Scene: React.FC<{title: string; sub: string; en: string; index: number}> = ({title, sub, en, index}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 105, 120], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scale = interpolate(frame, [0, 25], [0.88, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: index === 0 ? BLUE : NAVY, justifyContent: 'center', alignItems: 'center', padding: 75, opacity}}>
      <div style={{position: 'absolute', top: 75, color: GREEN, fontSize: 44, fontWeight: 900}}>ezznutri.</div>
      <div style={{transform: `scale(${scale})`, textAlign: 'center', width: '100%'}}>
        <div dir="rtl" style={{fontFamily: 'Arial', color: WHITE, fontSize: 76, fontWeight: 900, lineHeight: 1.45}}>{title}</div>
        <div dir="rtl" style={{fontFamily: 'Arial', color: GREEN, fontSize: 48, fontWeight: 700, marginTop: 35, lineHeight: 1.5}}>{sub}</div>
        <div style={{color: WHITE, opacity: 0.7, fontSize: 30, marginTop: 65, fontWeight: 700}}>{en}</div>
      </div>
      <div style={{position: 'absolute', bottom: 100, width: '80%', height: 9, backgroundColor: '#26384B', borderRadius: 20}}>
        <div style={{width: `${((index + 1) / 5) * 100}%`, height: '100%', backgroundColor: GREEN, borderRadius: 20}}/>
      </div>
    </AbsoluteFill>
  );
};

export const EzznutriReel: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: NAVY}}>
      {scenes.map((scene, index) => (
        <Sequence key={index} from={scene.start} durationInFrames={scene.end - scene.start}>
          <Scene title={scene.title} sub={scene.sub} en={scene.en} index={index}/>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
