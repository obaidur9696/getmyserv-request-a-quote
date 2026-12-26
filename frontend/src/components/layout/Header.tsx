import Icon from "@/components/ui/Icon";

export default function Header({ onCreate }: { onCreate: () => void }) {
  return (
    <header className="border-b border-white/90 bg-white/60">
      <div className="page-shell flex min-h-20 flex-wrap items-center justify-between gap-2 py-3">
        <div className="flex items-center gap-2 text-lg font-bold tracking-tight sm:text-2xl">
          <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
            <rect width="36" height="36" rx="11" fill="var(--color-brand)" />
            <path d="M8 11h9v9l-5 6H8l3-6H8z" fill="white" />
            <path d="M20 11h9v9l-5 6h-4l3-6h-3z" fill="#82f1db" />
          </svg>
          <span>GetMy<span className="text-brand">Serv</span></span>
        </div>
        <button className="button-primary px-3 text-sm sm:px-5 sm:text-base" onClick={onCreate} aria-haspopup="dialog">
          <Icon name="plus" /> New request
        </button>
      </div>
    </header>
  );
}
