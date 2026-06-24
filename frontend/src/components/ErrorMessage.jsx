function ErrorMessage({ message }) {
  return (
    <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
      <strong className="block font-semibold">Error</strong>
      <p className="mt-2 text-slate-200">{message}</p>
    </div>
  );
}

export default ErrorMessage;
