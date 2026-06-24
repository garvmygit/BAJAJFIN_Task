function SummaryCard({ summary, invalidEntries, duplicateEdges }) {
  return (
    <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">Summary</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Graph Insights</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/70 p-4">
          <p className="text-sm text-slate-400">Total Trees</p>
          <p className="mt-3 text-4xl font-bold text-white">{summary.total_trees}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-4">
          <p className="text-sm text-slate-400">Total Cycles</p>
          <p className="mt-3 text-4xl font-bold text-white">{summary.total_cycles}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-4 sm:col-span-2">
          <p className="text-sm text-slate-400">Largest Tree Root</p>
          <p className="mt-3 text-2xl font-semibold text-cyan-300">{summary.largest_tree_root || 'N/A'}</p>
        </div>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/60 p-4">
        <div>
          <p className="text-sm text-slate-400">Invalid Entries</p>
          <div className="mt-2 min-h-[72px] rounded-2xl bg-slate-900 p-3 text-sm text-slate-200">
            {invalidEntries.length ? invalidEntries.join(', ') : <span className="text-slate-500">No invalid entries found.</span>}
          </div>
        </div>
        <div>
          <p className="text-sm text-slate-400">Duplicate Edges</p>
          <div className="mt-2 min-h-[72px] rounded-2xl bg-slate-900 p-3 text-sm text-slate-200">
            {duplicateEdges.length ? duplicateEdges.join(', ') : <span className="text-slate-500">No duplicate edges found.</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;
