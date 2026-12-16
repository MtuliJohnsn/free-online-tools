import type { ReactNode } from 'react';
export function ToolNotice({children, error=false}:{children:ReactNode;error?:boolean}) {
  return <p role={error?'alert':undefined} className={(error?'bg-red-50 text-red-800 border-red-200':'bg-slate-50 text-slate-600 border-slate-200')+' rounded-xl border p-4 text-sm leading-6'}>{children}</p>;
}
export function ResultCard({label,value,detail}:{label:string;value:ReactNode;detail?:ReactNode}) {
  return <div className="rounded-xl border border-slate-200 bg-slate-50 p-5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p><div className="mt-2 break-words text-2xl font-bold tabular-nums text-navy-900">{value}</div>{detail&&<p className="mt-2 text-sm text-slate-600">{detail}</p>}</div>;
}
