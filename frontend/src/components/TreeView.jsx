import { useState } from 'react';

function TreeView({ tree }) {
  return (
    <ul className="space-y-2 text-sm text-slate-100">
      {Object.entries(tree).map(([node, children]) => (
        <TreeNode key={node} label={node} childrenData={children} level={0} />
      ))}
    </ul>
  );
}

function TreeNode({ label, childrenData, level }) {
  const [open, setOpen] = useState(true);
  const hasChildren = Object.keys(childrenData).length > 0;

  return (
    <li className="rounded-2xl bg-slate-900/70 p-3 shadow-inner shadow-slate-950/10">
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold text-cyan-300">{label}</span>
        {hasChildren && (
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.12em] text-slate-300 transition hover:bg-slate-700"
          >
            {open ? 'Collapse' : 'Expand'}
          </button>
        )}
      </div>

      {hasChildren && open && (
        <ul className="mt-3 space-y-2 border-l border-slate-700/80 pl-4">
          {Object.entries(childrenData).map(([child, grandChildren]) => (
            <TreeNode key={child} label={child} childrenData={grandChildren} level={level + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default TreeView;
