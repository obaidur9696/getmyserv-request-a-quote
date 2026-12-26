import Icon from "@/components/ui/Icon";
import type { Quote } from "@/types/request.types";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

const avatarColors = [
  "from-indigo-100 to-violet-100 text-indigo-800",
  "from-teal-100 to-cyan-100 text-teal-800",
  "from-orange-100 to-rose-100 text-orange-800",
];

type Props = { quote: Quote; budget: string; currency: string };

export default function QuoteCard({ quote, budget, currency }: Props) {
  const { providerName, amount, createdAt, message, id } = quote;
  const initials = providerName.trim().split(/\s+/).slice(0, 2)
    .map((word) => Array.from(word)[0]).join("").toUpperCase();

  // Compare integer minor units so a one-fils difference stays exact.
  const difference = Math.round(Number(amount) * 100) - Math.round(Number(budget) * 100);
  const comparison = difference === 0
    ? "Matches your budget"
    : `${formatCurrency(Math.abs(difference) / 100, currency)} ${difference < 0 ? "under" : "over"} budget`;

  return (
    <details className="group rounded-2xl border border-line bg-white hover:border-indigo-200 open:border-indigo-300 open:shadow-card motion-safe:transition">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl p-3 sm:p-4 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br text-sm font-bold ${avatarColors[id % avatarColors.length]}`}>
          {initials}
        </span>
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span className="text-sm leading-snug font-semibold">{providerName}</span>
          <span className="text-base font-bold tracking-tight text-teal tabular-nums">
            {formatCurrency(amount, currency)}
          </span>
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-canvas text-muted group-open:rotate-180 group-open:bg-brand group-open:text-white group-hover:shadow-sm motion-safe:transition">
          <Icon name="chevron" size={17} />
        </span>
      </summary>
      <div className="mx-4 border-t border-line py-4 motion-safe:animate-[rise_220ms_ease-out]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>Quote #{id}</span>
          <time dateTime={createdAt}>{formatDate(createdAt)}</time>
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted">
          <Icon name="quotes" size={16} /> Provider message
        </p>
        <p className="mt-1 text-sm leading-relaxed whitespace-pre-line">
          {message?.trim() || "No message included."}
        </p>
        <p className={`mt-4 w-fit rounded-lg px-3 py-1.5 text-xs font-semibold ${difference > 0 ? "bg-amber-50 text-amber-900" : "bg-mint text-teal"}`}>
          {comparison}
        </p>
      </div>
    </details>
  );
}
