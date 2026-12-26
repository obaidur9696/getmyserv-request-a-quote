import Modal from "@/components/ui/Modal";
import LoadError from "@/components/feedback/LoadError";
import { useRequestDetails } from "@/hooks/useRequestDetails";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";
import { Category } from "./RequestCard";
import QuoteCard from "./QuoteCard";

export default function RequestDetails({ id, onClose }: { id: number; onClose: () => void }) {
  const { request, error, isLoading, refetch } = useRequestDetails(id);
  return (
    <Modal title="Request details" onClose={onClose}>
      {isLoading && <p role="status" className="py-10 text-center text-muted">Loading quotes…</p>}
      {error && <LoadError message={error.message} retry={refetch} />}
      {request && (
        <div className="wrap-anywhere">
          <div className="rounded-2xl bg-linear-to-br from-canvas to-brand-soft p-5">
            <Category name={request.category} />
            <h3 className="mt-3 text-xl">{request.title}</h3>
            <p className="mt-2 text-sm text-muted">{request.city} · {formatDate(request.createdAt)}</p>
            <p className="mt-4 text-sm text-muted">Budget</p>
            <p className="text-xl font-bold">{formatCurrency(request.budget, request.currency)}</p>
          </div>
          <h3 className="mt-6 mb-3 flex items-center gap-2 text-lg">
            Provider quotes
            <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold tracking-normal text-brand-dark">
              {request.quoteCount}
            </span>
          </h3>
          {!request.quoteCount && <p className="text-sm text-muted">No quotes yet. Provider offers will appear here.</p>}
          <ul className="space-y-3">
            {request.quotes.map((quote) => (
              <li key={quote.id}>
                <QuoteCard quote={quote} budget={request.budget} currency={request.currency} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Modal>
  );
}
