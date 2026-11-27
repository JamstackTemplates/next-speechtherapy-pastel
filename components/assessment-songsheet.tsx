'use client';

import { useEffect, useState } from 'react';
import { ages } from '../content/ages';
import { assessments } from '../content/assessments';

type Props = {
  ageLabel: string;
  allAges: string;
  assessmentLabel: string;
  durationLabel: string;
  feeLabel: string;
  reportLabel: string;
};

export function AssessmentSongsheet({ ageLabel, allAges, assessmentLabel, durationLabel, feeLabel, reportLabel }: Props) {
  const [selected, setSelected] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const shown = selected ? assessments.filter(item => item.ageGroupIds.includes(selected)) : assessments;

  return <>
    {ready && <div className="mt-5 mb-4 flex flex-wrap items-center gap-2" role="group" aria-label={ageLabel}>
      {[{ id: '', label: allAges }, ...ages].map(age =>
        <button key={age.id} type="button" aria-pressed={selected === age.id}
          className="pill min-h-11 border border-[var(--rule)] hover:bg-lilac aria-pressed:bg-lilac aria-pressed:font-bold"
          onClick={() => setSelected(age.id)}>{age.label}</button>,
      )}
      <span className="sr-only" role="status">{shown.length} assessment options shown</span>
    </div>}
    <div className="songsheet mt-4 overflow-x-auto">
      <table className="assessment-table w-full text-left tabular-nums">
        <caption className="sr-only">Assessment types, ages, duration, fees and report turnaround</caption>
        <thead><tr>
          <th scope="col">{assessmentLabel}</th><th scope="col">{ageLabel}</th><th scope="col">{durationLabel}</th>
          <th scope="col">{feeLabel}</th><th scope="col">{reportLabel}</th>
        </tr></thead>
        <tbody>{shown.map(item => <tr key={item.id}>
          <th scope="row" className="text-left font-bold">
            {item.name}<span className="mt-1 block text-sm font-normal text-muted">{item.includes.join(' · ')}</span>
          </th>
          <td>{item.id === 'discovery-call' ? allAges : ages.filter(age => item.ageGroupIds.includes(age.id)).map(age => age.label).join(', ')}</td>
          <td>{item.durationMinutes} min</td>
          <td>{item.feeUsd ? `$${item.feeUsd}` : 'Free'}</td>
          <td>{item.reportDays || '—'}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </>;
}
