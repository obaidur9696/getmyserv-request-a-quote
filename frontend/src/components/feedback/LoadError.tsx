export default function LoadError({ message, retry }: { message: string; retry: () => void }) {
  return (
    <div role="alert" className="my-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-rose-50 p-4 text-sm text-danger">
      {message}
      <button className="font-semibold underline underline-offset-4" onClick={retry}>Try again</button>
    </div>
  );
}
