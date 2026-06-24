import TreeView from './TreeView';

function HierarchyCard({ hierarchy }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-slate-950/20">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">Root Node</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{hierarchy.root}</h2>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${hierarchy.has_cycle ? 'bg-rose-500/15 text-rose-200' : 'bg-emerald-500/15 text-emerald-200'}`}>
          {hierarchy.has_cycle ? 'Cyclic Group' : 'Valid Tree'}
        </span>
      </div>

      {hierarchy.has_cycle ? (
        <div className="rounded-3xl border border-rose-600/20 bg-rose-500/10 p-4 text-sm text-rose-100">
          This component contains a cycle and is represented as a cyclic group.
        </div>
      ) : (
        <TreeView tree={hierarchy.tree} />
      )}
    </div>
  );
}

export default HierarchyCard;
