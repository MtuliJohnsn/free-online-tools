import type { ReactNode } from 'react';
export function ToolNotice({children, error=false}:{children:ReactNode;error?:boolean}) {
  return <p role={error?'alert':undefined} className={(error?'bg-red-50 text-red-800 border-red-200':'bg-slate-50 text-slate-600 border-slate-200')+' rounded-2xl border p-4 text-sm leading-6'}>{children}</p>;
}
export function ResultCard({label,value,detail}:{label:string;value:ReactNode;detail?:ReactNode}) {
  return <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-white p-5 shadow-sm"><p className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</p><div className="mt-2 break-words text-2xl font-bold tabular-nums text-navy-900">{value}</div>{detail&&<p className="mt-2 text-sm text-slate-600">{detail}</p>}</div>;
}
