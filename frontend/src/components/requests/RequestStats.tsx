import Icon from "@/components/ui/Icon";
import type { RequestListItem } from "@/types/request.types";

export default function RequestStats({ requests, pending }: { requests: RequestListItem[]; pending: boolean }) {
  const stats = [
    { label: "Total requests", count: requests.length, icon: "requests", color: "bg-brand-soft text-brand" },
    { label: "Quotes received", count: requests.reduce((sum, item) => sum + item.quoteCount, 0), icon: "quotes", color: "bg-mint text-teal" },
    { label: "Awaiting quotes", count: requests.filter((item) => !item.quoteCount).length, icon: "clock", color: "bg-amber-100 text-amber-800" },
  ] as const;

  return (
    <dl className="surface-card grid grid-cols-3 divide-x divide-line py-5 sm:py-7">
      {stats.map(({ label, count, icon, color }) => (
        <div key={label} className="flex flex-col items-center justify-center gap-2 px-1 text-center md:flex-row md:gap-4 md:text-left">
          <dt className="flex flex-col items-center gap-2 text-xs font-medium text-muted md:flex-row md:text-sm">
            <span className={`grid size-10 place-items-center rounded-2xl sm:size-12 ${color}`}><Icon name={icon} size={23} /></span>
            <span className="max-w-20">{label}</span>
          </dt>
          <dd className="mt-auto text-2xl font-bold tracking-tight tabular-nums md:mt-0 lg:text-3xl">{pending ? "—" : count}</dd>
        </div>
      ))}
    </dl>
  );
}
