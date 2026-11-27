import type { ReactNode } from 'react';
import { assessments } from '../content/assessments';
import { Lark, Satchel } from './illustrations';

export function ReportTimings() {
  return <ul className="mt-4 grid gap-2">
    {assessments.filter(item => item.reportDays > 0 || item.id === 'discovery-call').map(item =>
      <li key={item.id} className="flex flex-wrap justify-between gap-x-4 border-b border-line pb-2">
        <span>{item.name}</span>
        <strong>{item.reportDays ? `${item.reportDays} working days` : 'No report'}</strong>
      </li>,
    )}
  </ul>;
}

export function PackingList({ children }: { children: ReactNode }) {
  return <section className="letter p-5 sm:p-7">
    <Satchel />
    {children}
  </section>;
}

export function Faq({ question, children }: { question: string; children: ReactNode }) {
  return <details className="faq">
    <summary className="relative flex min-h-12 items-center gap-2 py-3 pr-10 pl-3 font-bold marker:content-none">
      <Lark className="w-7 shrink-0" />{question}
      <span aria-hidden="true" className="faq-chevron absolute right-5 size-2 rotate-45 border-r-2 border-b-2" />
    </summary>
    <p className="px-5 pb-5 text-muted">{children}</p>
  </details>;
}
