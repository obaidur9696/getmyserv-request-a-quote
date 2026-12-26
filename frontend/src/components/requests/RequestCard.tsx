import Icon, { type IconName } from "@/components/ui/Icon";
import type { RequestListItem } from "@/types/request.types";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

const styles = new Map<string, [IconName, string]>([
  ["maintenance", ["maintenance", "bg-brand-soft text-brand"]],
  ["cleaning", ["cleaning", "bg-mint text-teal"]],
  ["it services", ["laptop", "bg-sky-100 text-sky-800"]],
  ["plumbing", ["water", "bg-blue-100 text-blue-700"]],
  ["electrical", ["bolt", "bg-amber-100 text-amber-800"]],
  ["moving", ["box", "bg-orange-100 text-orange-800"]],
  ["design", ["design", "bg-pink-100 text-pink-800"]],
]);

export function CategoryIcon({ name }: { name: string }) {
  const [icon, color] = styles.get(name.toLowerCase()) ?? ["requests", "bg-brand-soft text-brand"];
  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-[10px] ${color}`}>
      <Icon name={icon} size={17} />
    </span>
  );
}

export function Category({ name }: { name: string }) {
  const [icon, color] = styles.get(name.toLowerCase()) ?? ["requests", "bg-brand-soft text-brand"];
  return (
    <span className={`inline-flex min-w-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${color}`}>
      <Icon name={icon} size={18} /><span className="wrap-anywhere">{name}</span>
    </span>
  );
}

export default function RequestCard({ request, onOpen }: {
  request: RequestListItem;
  onOpen: (id: number) => void;
}) {
  const { id, title, city, category, createdAt, budget, currency, quoteCount } = request;
  return (
    <article className="surface-card flex min-w-0 flex-col p-5 sm:p-6 motion-safe:transition motion-safe:hover:-translate-y-1 hover:shadow-raised">
      <div className="flex items-center justify-between gap-3">
        <Category name={category} />
        <time dateTime={createdAt} className="shrink-0 text-xs text-muted">{formatDate(createdAt)}</time>
      </div>
      <h3 className="mt-5 text-xl wrap-anywhere">{title}</h3>
      <p className="mt-2 mb-6 flex items-center gap-1.5 text-sm text-muted wrap-anywhere">
        <Icon name="location" size={16} />{city}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <span className="text-xl font-bold tracking-tight tabular-nums">
          <span className="sr-only">Budget </span>{formatCurrency(budget, currency)}
        </span>
        <span className={`flex items-center gap-1.5 text-sm font-medium ${quoteCount ? "text-teal" : "text-muted"}`}>
          <Icon name={quoteCount ? "quotes" : "clock"} size={17} />
          {quoteCount} {quoteCount === 1 ? "quote" : "quotes"}
        </span>
      </div>
      <button className="group mt-5 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-brand hover:text-brand-dark"
        onClick={() => onOpen(id)} aria-haspopup="dialog">
        <span>View details<span className="sr-only"> for {title}</span></span>
        <span className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"><Icon name="arrow" /></span>
      </button>
    </article>
  );
}
