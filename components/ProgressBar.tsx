"use client";


type Props = { value: number };
export default function ProgressBar({ value }: Props) {
return (
<div className="h-3 w-full overflow-hidden rounded-lg border border-neutral-700 bg-neutral-800">
<div className="h-full bg-blue-500 transition-all" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
</div>
);
}