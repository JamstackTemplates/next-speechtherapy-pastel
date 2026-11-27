import type { ReactNode } from 'react';

type Pose = 'singing' | 'perched' | 'hopping';
type BirdProps = { pose?: Pose; className?: string };

function BirdDrawing({ pose = 'perched' }: { pose?: Pose }) {
  return <>
    <path className="art-offset" fill="var(--apricot)" d="M10 57 35 51Q44 38 53 38L57 25Q59 11 73 11 88 10 91 27L105 33 91 40Q88 69 66 73 44 77 29 63L12 68Z" />
    <path fill="var(--apricot)" d="M10 57 35 51Q44 38 53 38L57 25Q59 11 73 11 88 10 91 27L105 33 91 40Q88 69 66 73 44 77 29 63L12 68Z" />
    <path fill="var(--butter)" d={pose === 'hopping' ? 'M62 58Q39 51 42 25 60 32 70 46 72 54 62 58Z' : 'M71 44Q52 38 37 55 54 72 70 57 75 51 71 44Z'} />
    <path fill="var(--butter)" d={pose === 'singing' ? 'm91 27 17 2-10 6 8 6-15-1Z' : 'm91 27 14 6-14 7Z'} />
    <path fill="none" d={pose === 'hopping' ? 'm57 72-9 9m20-9 4 9m-33 4-6 4' : 'M57 73l-3 12m17-13 2 13m-26 0h13m7 0h13'} />
    <path fill="none" d="m50 55 4 2m3-5 4 2m1-6 4 2M67 12q4-9 12-9" />
    <circle cx="80" cy="26" r="2.6" className="art-ink" />
    <path className="art-coral" d="M76 36q5-3 9 0" />
  </>;
}

export function Lark({ pose, className = '' }: BirdProps) {
  return <svg viewBox="0 0 112 92" className={`art ${className}`} aria-hidden="true"><BirdDrawing pose={pose} /></svg>;
}

const stavePaths = [
  'M2 20Q145 1 285 19T575 21 918 12',
  'M2 33Q145 14 285 32T575 34 918 25',
  'M2 46Q145 27 285 45T575 47 918 38',
  'M2 59Q145 40 285 58T575 60 918 51',
  'M2 72Q145 53 285 71T575 73 918 64',
];

export function StaveLines({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 920 85" preserveAspectRatio="none" className={`stave-lines ${className}`} aria-hidden="true">
    {stavePaths.map(path => <path key={path} d={path} />)}
  </svg>;
}

function Spot({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <svg viewBox="0 0 120 92" className={`art ${className}`} aria-hidden="true">{children}</svg>;
}

export function CardArt({ id, className }: { id: string; className?: string }) {
  const drawings: Record<string, ReactNode> = {
    'first-words': <>
      <path className="art-offset" fill="var(--butter)" d="M21 31q17 27 45 21 21-5 30-29l7 5q-2 36-31 48-33 10-55-36Z" />
      <path fill="var(--butter)" d="M21 31q17 27 45 21 21-5 30-29l7 5q-2 36-31 48-33 10-55-36Z" />
      <path fill="none" d="M25 39q21 30 49 14m-1 16q12-6 19-20M96 23l2-6 7 3-2 8M18 39l-4-2 3-7 4 1" />
      <path className="art-coral" d="M45 33v-9m17 5 6-8m-34 8-7-6" />
    </>,
    preschool: <>
      <path className="art-offset" fill="var(--apricot)" d="M60 48Q39 12 21 22 2 35 38 56q-21 7-12 19 13 15 34-13 22 27 35 12 8-11-13-18 36-21 17-34-18-10-39 26Z" />
      <path fill="var(--apricot)" d="M60 48Q39 12 21 22 2 35 38 56q-21 7-12 19 13 15 34-13 22 27 35 12 8-11-13-18 36-21 17-34-18-10-39 26Z" />
      <path fill="none" d="M59 68V44m0 2q-2-16-12-19m13 19q3-15 13-19" />
      <circle cx="35" cy="36" r="5" fill="var(--butter)" /><circle cx="85" cy="36" r="5" fill="var(--butter)" />
      <path className="art-coral" d="m15 66-5 5m91-14 8 5m-43-44 4-6" />
    </>,
    'school-age': <>
      <path className="art-offset" fill="var(--mint)" d="M13 61q18 6 28-13 9-14 28-10l7-13q5-12 18-11 14 2 15 16-1 10-18 12l-5 19-8 19H66l3-11H55l-5 11H38l4-16q-15 10-29-3Z" />
      <path fill="var(--mint)" d="M13 61q18 6 28-13 9-14 28-10l7-13q5-12 18-11 14 2 15 16-1 10-18 12l-5 19-8 19H66l3-11H55l-5 11H38l4-16q-15 10-29-3Z" />
      <path fill="var(--butter)" d="m40 49 1-13 10 4 5-10 9 9" />
      <path fill="none" d="m77 47 8 5 7-4m6-12 8-1m-54 19 4-2m4 8 4-2" />
      <circle cx="96" cy="25" r="2.1" className="art-ink" />
      <path className="art-coral" d="M25 33h9m-4-4v8" />
    </>,
    teens: <>
      <path className="art-offset" fill="var(--lilac)" d="M15 46q8 5 22 3l50-9q11-2 18-10 7 14-12 21L40 63q-18 4-25-17Z" />
      <path fill="var(--lilac)" d="M15 46q8 5 22 3l50-9q11-2 18-10 7 14-12 21L40 63q-18 4-25-17Z" />
      <circle cx="38" cy="68" r="8" fill="var(--paper)" /><circle cx="83" cy="59" r="8" fill="var(--paper)" />
      <path fill="none" d="m45 54 32-6m-57 28 9 1m24-46 24-6m-13 9 12-3" />
      <path className="art-coral" d="m34 28 2-7m-9 7-4-5m68 54 11-2" />
    </>,
    adults: <>
      <path className="art-offset" fill="var(--lilac)" d="M59 40h39q12 1 12 15v6q0 12-13 13h-5l7 11-21-11H61q-14-1-14-13v-7q0-13 12-14Z" />
      <path fill="var(--lilac)" d="M59 40h39q12 1 12 15v6q0 12-13 13h-5l7 11-21-11H61q-14-1-14-13v-7q0-13 12-14Z" />
      <path fill="var(--mint)" d="M23 15h44q13 0 13 14v7q0 14-14 14H43L25 62l4-12h-7Q9 50 9 36v-7q0-14 14-14Z" />
      <path fill="none" d="M25 29h38m-38 9h25m11 24h35" />
      <path className="art-coral" d="M95 22l6-6m-4 13 8-1" />
    </>,
  };
  return <Spot className={className}>{drawings[id] ?? drawings.adults}</Spot>;
}

export function ConcernArt({ id }: { id: string }) {
  const drawings: Record<string, ReactNode> = {
    'speech-sounds': <>
      <circle className="art-offset" cx="59" cy="46" r="24" fill="var(--butter)" />
      <circle cx="59" cy="46" r="24" fill="var(--butter)" />
      <path fill="none" d="M50 51q8 9 17 0m-16-9h1m14 0h1M60 12v8m25 0-6 7m16 19h-8m-3 27-6-6m-19 6v8m-23-8 6-7m-17-20h8m1-25 7 6" />
      <text className="art-word" x="16" y="25" fontSize="18">s</text><text className="art-word" x="94" y="28" fontSize="18">s</text>
    </>,
    language: <>
      <path className="art-offset" fill="var(--lilac)" d="m60 7 26 30-27 29-26-29Z" />
      <path fill="var(--lilac)" d="m60 7 26 30-27 29-26-29Z" />
      <path fill="none" d="M59 66q-17 4-9 14t-16 7m37-13-8 6" />
      <text className="art-word" x="51" y="47" fontSize="30">?</text>
    </>,
    stuttering: <>
      <circle className="art-offset" cx="73" cy="43" r="24" fill="var(--apricot)" />
      <circle cx="73" cy="43" r="24" fill="var(--apricot)" />
      <path fill="none" d="M51 35q21-5 40 20M62 22q17 13 15 43M17 51l22-6m-12 14 15-3m16 20q17 7 34-2" />
      <path className="art-coral" d="m94 17 7-7m0 15 10-3" />
    </>,
    voice: <>
      <path className="art-offset" fill="var(--lilac)" d="M43 15v20q0 12 13 16v27h8V51q13-4 13-16V15h-8v21q-1 8-9 8t-9-8V15Z" />
      <path fill="var(--lilac)" d="M43 15v20q0 12 13 16v27h8V51q13-4 13-16V15h-8v21q-1 8-9 8t-9-8V15Z" />
      <path fill="none" d="M34 18q-8 10-1 20m-9-23q-11 15-2 28m64-25q8 10 1 20m9-23q11 15 2 28" />
    </>,
    'social-communication': <>
      <path className="art-offset" fill="var(--apricot)" d="m35 76-15-19q-7-10 0-11l9 6-6-22q-1-7 5-6l8 18-3-25q1-7 7-3l6 24 2-20q4-7 8 0l-2 29 7-7q8-2 7 5l-10 18-2 12Z" />
      <path fill="var(--apricot)" d="m35 76-15-19q-7-10 0-11l9 6-6-22q-1-7 5-6l8 18-3-25q1-7 7-3l6 24 2-20q4-7 8 0l-2 29 7-7q8-2 7 5l-10 18-2 12Z" />
      <path fill="var(--mint)" d="m84 78-9-14-4-15q1-6 6-2l7 8-1-23q3-7 7-2l2 16 3-20q5-5 8 2l-1 20 6-11q6-3 7 3l-4 19-10 19Z" />
      <path className="art-coral" d="m13 37-6-8m56 0 7-9m1 14 8-6" />
    </>,
    'early-literacy': <>
      <path className="art-offset" fill="var(--apricot)" d="m14 50 32-8 6 34-32 7Zm33-6 32-4 4 34-33 4Zm33 0 29 6-7 33-30-6Z" />
      <path fill="var(--apricot)" d="m14 50 32-8 6 34-32 7Z" />
      <path fill="var(--mint)" d="m47 44 32-4 4 34-33 4Z" />
      <path fill="var(--lilac)" d="m82 44 27 6-7 33-26-6Z" />
      <text className="art-word" x="25" y="71" fontSize="22">c</text><text className="art-word" x="57" y="67" fontSize="22">a</text><text className="art-word" x="88" y="72" fontSize="22">t</text>
      <path className="art-coral" d="m60 29-1-10m-10 12-6-7m26 6 6-9" />
    </>,
  };
  return <Spot>{drawings[id]}</Spot>;
}

export function Feather({ className }: { className?: string }) {
  return <Spot className={className}>
    <path className="art-offset" fill="var(--paper)" d="M28 72Q21 13 96 10q2 37-30 53l-16-1 4 6Z" />
    <path fill="var(--paper)" d="M28 72Q21 13 96 10q2 37-30 53l-16-1 4 6Z" />
    <path fill="none" d="M19 81q31-35 67-60M39 60l-1-17m12 7 1-19m11 11 3-16m-17 29 18-1m-7-10 18-2m-5-9 14-3" />
  </Spot>;
}

export function Branch() {
  return <svg viewBox="0 0 1080 105" preserveAspectRatio="none" className="art branch" aria-hidden="true">
    <path fill="var(--apricot)" d="M4 65q134-26 259-16 182 14 310 0 221-24 502-13l-13 13q-273-10-489 15-133 15-314 0Q130 56 7 79Z" />
    <path fill="none" d="M19 71q115-24 260-11m312-1q142-20 259-19M145 53q-30-25-66-24m754 7q41-26 70-23m67 22q38-12 66-3" />
    <path fill="var(--mint)" d="M118 33Q74 47 54 16q41-10 64 17Zm18 10q4-31-23-38-5 25 23 38Zm744-25q37 5 53-15-29-6-53 15Zm-8 3q-9-20-38-18 7 20 38 18Z" />
  </svg>;
}

export function FlightPath() {
  return <div className="flight-divider" aria-hidden="true"><svg viewBox="0 0 720 56" preserveAspectRatio="none"><path d="M4 42q57 7 158-11t181 0q62 20 96-5 18-18-13-21-32-1-26 18 10 25 96 13T716 19" /></svg><Lark pose="hopping" /></div>;
}

export function Vignette({ kind, className = '' }: { kind: 'ages' | 'assessments' | 'referrals' | 'contact' | 'missing'; className?: string }) {
  const drawings: Record<typeof kind, ReactNode> = {
    ages: <>
      <path className="scene-wire" d="M10 122q143 6 337-6m-329 13q155 6 323-6" />
      <path fill="var(--butter)" d="M19 115q-10-12 3-29 10-9 18 5 8 15 1 24-10 7-22 0Z" />
      <path fill="none" d="m20 100 7-4 4 5 6-5" />
      <g transform="translate(53 79) scale(.46)"><BirdDrawing /></g>
      <g transform="translate(106 65) scale(.62)"><BirdDrawing pose="hopping" /></g>
      <g transform="translate(172 53) scale(.77)"><BirdDrawing /></g>
      <g transform="translate(246 31) scale(1.02)"><BirdDrawing pose="singing" /></g>
      <path className="art-coral" d="m320 29 8-9m1 15 11-3M56 58v11m-5-6h10" />
    </>,
    assessments: <>
      <path className="scene-wire" d="M26 57q132-12 306 0M26 70q132-12 306 0M26 83q132-12 306 0M26 96q132-12 306 0M26 109q132-12 306 0" />
      <g transform="translate(43 31) scale(.77)"><BirdDrawing /></g>
      <path className="art-offset" fill="var(--lilac)" d="m221 95 49 44-11 12-49-46Z" />
      <path fill="var(--lilac)" d="m221 95 49 44-11 12-49-46Z" />
      <circle cx="191" cy="72" r="49" fill="var(--mint)" />
      <circle cx="191" cy="72" r="39" fill="var(--paper)" />
      <path className="scene-wire" d="M158 60h66m-70 12h73m-69 12h66" />
      <ellipse cx="183" cy="86" rx="11" ry="7" transform="rotate(-23 183 86)" fill="var(--accent)" />
      <path fill="none" d="M193 82V51q15 3 18 14" />
      <path className="art-coral" d="m270 49 9-8m1 16 12-3m-9 13 9 2" />
    </>,
    referrals: <>
      <path className="scene-flight" d="M4 139q46 10 91-13 22-14 4-20-23-2-19 12 8 23 62 5l25-9" />
      <path className="art-offset" fill="var(--lilac)" d="m86 59 232-29-78 107-42-45-40 25 8-33Z" />
      <path fill="var(--butter)" d="m171 56 26-39 57 38-26 42Z" />
      <path fill="none" d="m190 45 38 24m-31-34 38 24" />
      <path fill="var(--paper)" d="m86 59 232-29-78 107-42-45-40 25 8-33Z" />
      <path fill="var(--lilac)" d="m166 84 152-54-120 62-40 25Z" />
      <path fill="var(--mint)" d="m198 92 120-62-78 107Z" />
      <g transform="translate(237 75) rotate(14) scale(.62)">
        <path fill="var(--paper)" d="M8 61Q4 13 75 4q-4 40-44 51Z" /><path fill="none" d="M0 71 63 16M21 51l1-17m13 4 17-3" />
      </g>
      <path className="art-coral" d="m291 16 20-5m3 58 18-8m-15 20 11-3" />
    </>,
    contact: <>
      <path className="art-offset" fill="var(--lilac)" d="M86 21h175q40 0 40 37v32q0 35-35 36H142l-41 21 8-21H86q-35 0-35-33V55q0-34 35-34Z" />
      <path fill="var(--lilac)" d="M86 21h175q40 0 40 37v32q0 35-35 36H142l-41 21 8-21H86q-35 0-35-33V55q0-34 35-34Z" />
      <g transform="translate(99 29) scale(1.08)"><BirdDrawing /></g>
      <path fill="var(--paper)" d="m211 69 50-8 5 36-50 8Z" />
      <path fill="none" d="m211 69 28 17 22-25m-45 44 16-23m34 15-22-14" />
      <path className="art-coral" d="m306 28 12-11m-6 22 17-5M35 76l-13-3m14 13-10 4" />
    </>,
    missing: <>
      <path className="scene-wire" d="M9 76q170-14 337 0M9 89q170-14 337 0M9 102q170-14 337 0M9 115q170-14 337 0M9 128q170-14 337 0" />
      <g transform="translate(41 36) scale(.86)"><BirdDrawing /></g>
      <path className="scene-flight" d="M183 108q15-15 31-1t-13 15q-23 1-18-14Zm34-13q20-44 62-38t66-47" />
      <path className="art-coral" d="m185 76-5-8m16 4 3-12m8 17 8-7" />
    </>,
  };
  return <svg className={`art vignette ${className}`} viewBox="0 0 355 158" aria-hidden="true">{drawings[kind]}</svg>;
}

const iconPaths = {
  phone: 'M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-3 2C10 21 3 14 3 6q0-3 2-3Z',
  mail: 'M3 5h18v14H3Zm0 1 9 7 9-7',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2',
  pin: 'M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Zm0-15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  telehealth: 'M4 4h16v13H4Zm0 13-2 3h20l-2-3M8 8h8v4h-4l-2 2v-2H8Z',
  clinic: 'M5 21V3h14v18M3 21h18M8 7q3-3 5 0l2 1-2 2H9Zm7 8h1',
  'school-visit': 'M3 8h18v12H3Zm5 0V5h8v3M3 11l9 4 9-4m-9 3v3',
  note: 'M7 13l4 4 8-11m-8 11q0-3-3-3t-3 3 3 2 3-2Z',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2',
  menu: 'M4 6h16M4 12h16M4 18h16',
};

export function Icon({ kind, className = '' }: { kind: keyof typeof iconPaths; className?: string }) {
  return <svg viewBox="0 0 24 24" className={`art icon ${className}`} aria-hidden="true">
    <path d={iconPaths[kind]} fill="none" />
  </svg>;
}

export function Satchel() {
  return <Spot className="mr-3 mb-3 w-26 float-right">
    <path className="art-offset" fill="var(--apricot)" d="M17 38h86v43H17Z" />
    <path fill="var(--apricot)" d="M17 38h86v43H17Z" />
    <path fill="var(--mint)" d="m29 46-5-29 23-4 4 33Zm47-3 12-32 10 4-12 31Z" />
    <path fill="var(--paper)" d="m48 45 2-35 28 3-4 33Z" />
    <path fill="none" d="m56 21 14 1m-15 6 14 1m-15 6 14 1" />
    <path fill="var(--lilac)" d="M17 40h86v11q-10 13-43 13T17 51Z" />
    <path fill="var(--butter)" d="M54 56h12v13H54Z" />
    <path className="art-coral" d="m10 26-6-7m7 17-8-3m102-6 8-7" />
  </Spot>;
}
